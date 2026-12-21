"use server";

import { createClient } from "@alif/database/server";
import { revalidatePath } from "next/cache";
import {
  DEFAULT_YOUTUBE_CHANNEL_ID,
  extractPlaylistId,
  getPlaylistVideos,
  listChannelPlaylists,
  youtubePlaylistEmbedUrl,
  youtubeWatchUrl,
} from "@/lib/youtube";
import { uploadToR2 } from "@/lib/r2";

type ExistingRow = { file_url: string | null; tags: string[] | null; category: string | null };

function collectExistingKeys(rows: ExistingRow[]) {
  const keys = new Set<string>();
  for (const row of rows) {
    const fromUrl = row.file_url?.match(/[?&]v=([^&]+)/)?.[1];
    const playlistTag = (row.tags || []).find((t) => t.startsWith("playlist:"));
    const playlistId = playlistTag?.slice("playlist:".length);
    if (fromUrl && playlistId) keys.add(`${fromUrl}::${playlistId}`);
    if (fromUrl && row.category) keys.add(`${fromUrl}::cat:${row.category}`);
    for (const tag of row.tags || []) {
      if (tag.startsWith("yt:")) keys.add(tag.slice(3));
    }
  }
  return keys;
}

async function loadExistingVideoRows(supabase: Awaited<ReturnType<typeof createClient>>) {
  const { data } = await supabase
    .from("media_items")
    .select("file_url, tags, category")
    .eq("file_type", "video");
  return (data || []) as ExistingRow[];
}

export async function importYouTubePlaylist(formData: FormData) {
  const url = formData.get("playlistUrl")?.toString();
  const categoryOverride = formData.get("category")?.toString()?.trim();

  if (!url) {
    return { success: false, error: "Playlist URL is required." };
  }

  const playlistId = extractPlaylistId(url);
  if (!playlistId) {
    return { success: false, error: "Invalid YouTube Playlist URL." };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const videos = await getPlaylistVideos(playlistId);
    if (videos.length === 0) {
      return { success: false, error: "No videos found in this playlist." };
    }

    // Prefer YouTube playlist title for category
    let playlistTitle = categoryOverride || "";
    if (!playlistTitle) {
      const channelPlaylists = await listChannelPlaylists(DEFAULT_YOUTUBE_CHANNEL_ID);
      playlistTitle =
        channelPlaylists.find((p) => p.id === playlistId)?.title || "YouTube";
    }

    const existingKeys = collectExistingKeys(await loadExistingVideoRows(supabase));
    const fresh = videos.filter(
      (video) =>
        !existingKeys.has(`${video.id}::${playlistId}`) &&
        !existingKeys.has(`${video.id}::cat:${playlistTitle}`),
    );

    if (fresh.length === 0) {
      return {
        success: true,
        count: 0,
        skipped: videos.length,
        message: `All ${videos.length} videos from “${playlistTitle}” are already in the gallery.`,
      };
    }

    const mediaItems = fresh.map((video) => ({
      title: video.title,
      description: video.description?.slice(0, 2000) || null,
      file_url: youtubeWatchUrl(video.id),
      file_type: "video",
      mime_type: "video/youtube",
      uploaded_by: user.id,
      is_public: true,
      category: playlistTitle,
      tags: [
        "youtube",
        "playlist-import",
        `yt:${video.id}`,
        `playlist:${playlistId}`,
        `playlist-title:${playlistTitle}`,
      ],
    }));

    // Batch insert (Supabase prefers smaller chunks)
    for (let i = 0; i < mediaItems.length; i += 100) {
      const chunk = mediaItems.slice(i, i + 100);
      const { error } = await supabase.from("media_items").insert(chunk);
      if (error) {
        console.error("Database Error:", error);
        return { success: false, error: "Failed to save videos to database." };
      }
    }

    // Ensure a playlist “hub” card exists for embedding the whole list
    const playlistHubTag = `playlist-hub:${playlistId}`;
    const { data: hub } = await supabase
      .from("media_items")
      .select("id")
      .contains("tags", [playlistHubTag])
      .maybeSingle();

    if (!hub) {
      await supabase.from("media_items").insert({
        title: playlistTitle,
        description: `YouTube playlist · ${videos.length} videos`,
        file_url: youtubePlaylistEmbedUrl(playlistId),
        file_type: "playlist",
        mime_type: "video/youtube-playlist",
        uploaded_by: user.id,
        is_public: true,
        category: playlistTitle,
        tags: ["youtube", "playlist-hub", playlistHubTag, `playlist:${playlistId}`],
      });
    }

    revalidatePath("/gallery");
    revalidatePath("/", "layout");
    return {
      success: true,
      count: fresh.length,
      skipped: videos.length - fresh.length,
      message: `Imported ${fresh.length} video(s) into “${playlistTitle}”${
        videos.length - fresh.length ? ` (${videos.length - fresh.length} already present)` : ""
      }.`,
    };
  } catch (err: unknown) {
    console.error("YouTube Import Error:", err);
    const message = err instanceof Error ? err.message : "An unexpected error occurred.";
    return { success: false, error: message };
  }
}

/**
 * Import every playlist on the AL Ibaanah / Al-Waheed YouTube channel,
 * using each playlist title as the gallery category.
 */
export async function importAllChannelPlaylists() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const channelId = DEFAULT_YOUTUBE_CHANNEL_ID;
    const playlists = await listChannelPlaylists(channelId);
    const withVideos = playlists.filter((p) => p.itemCount > 0);

    if (withVideos.length === 0) {
      return { success: false, error: "No playlists with videos found on the channel." };
    }

    let imported = 0;
    let skipped = 0;
    const categories: string[] = [];
    const errors: string[] = [];

    for (const playlist of withVideos) {
      const fd = new FormData();
      fd.set("playlistUrl", `https://www.youtube.com/playlist?list=${playlist.id}`);
      fd.set("category", playlist.title);
      const result = await importYouTubePlaylist(fd);
      if (!result.success) {
        errors.push(`${playlist.title}: ${result.error}`);
        continue;
      }
      imported += result.count || 0;
      skipped += result.skipped || 0;
      categories.push(playlist.title);
    }

    revalidatePath("/gallery");
    return {
      success: errors.length === 0,
      count: imported,
      skipped,
      playlists: categories.length,
      message: `Synced ${categories.length} playlist(s) from AL IBAANA TV → ${imported} new video(s), ${skipped} already present.${
        errors.length ? ` Issues: ${errors.slice(0, 3).join("; ")}` : ""
      }`,
      error: errors.length ? errors.join("; ") : undefined,
    };
  } catch (err: unknown) {
    console.error("Channel playlist sync error:", err);
    const message = err instanceof Error ? err.message : "An unexpected error occurred.";
    return { success: false, error: message };
  }
}

export async function uploadMediaAction(formData: FormData) {
  try {
    const file = formData.get("file") as File;

    if (!file) {
      return { success: false, error: "No file provided." };
    }

    if (!file.type.startsWith("image/")) {
      return {
        success: false,
        error: "Only images upload to the Cloudflare R2 bucket. Videos should use YouTube playlist import.",
      };
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    if (!process.env.CLOUDFLARE_R2_BUCKET_NAME || !process.env.CLOUDFLARE_R2_ACCESS_KEY_ID) {
      return {
        success: false,
        error:
          "Cloudflare R2 is not configured yet. Enable R2 on the ALIF Cloudflare account, create bucket alif-media, then add R2 keys to apps/admin/.env.local.",
      };
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const safeName = file.name.replace(/[^\w.\-]+/g, "_");
    const { url } = await uploadToR2(buffer, `${Date.now()}-${safeName}`, file.type, true);

    if (!url) {
      return { success: false, error: "Failed to upload to Cloudflare R2." };
    }

    const { error } = await supabase.from("media_items").insert({
      title: file.name.replace(/\.[^.]+$/, "") || file.name,
      file_url: url,
      file_type: "image",
      mime_type: file.type,
      file_size: file.size,
      uploaded_by: user.id,
      is_public: true,
      tags: ["r2", "image"],
      category: "Photos",
    });

    if (error) {
      console.error("Database Error:", error);
      return { success: false, error: "Failed to save record to database." };
    }

    revalidatePath("/gallery");
    return { success: true };
  } catch (err: unknown) {
    console.error("Upload Error:", err);
    const message = err instanceof Error ? err.message : "An unexpected error occurred.";
    return { success: false, error: message };
  }
}
