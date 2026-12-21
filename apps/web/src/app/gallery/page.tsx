import React from "react";
import GalleryClient from "./GalleryClient";
import { createClient } from "@alif/database/server";
import { Metadata } from "next";
import {
  listChannelPlaylists,
  listPlaylistVideos,
} from "@/lib/youtube-channel";

export const metadata: Metadata = {
  title: "Media Gallery | ALIF",
  description:
    "Photos and YouTube playlists from AL IBAANA TV — categorized exactly as on the channel.",
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  let mediaItems: Array<Record<string, unknown>> = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("media_items")
      .select("*")
      .eq("is_public", true)
      .order("created_at", { ascending: false });
    mediaItems = data || [];
  } catch {
    mediaItems = [];
  }

  const hasStoredVideos = mediaItems.some(
    (item) => item.file_type === "video" || item.file_type === "playlist",
  );

  // Live fallback from AL IBAANA TV when DB has no YouTube media yet
  if (!hasStoredVideos) {
    const playlists = await listChannelPlaylists();
    const videoBatches = await Promise.all(
      playlists.map(async (playlist) => ({
        playlist,
        videos: await listPlaylistVideos(playlist.id, 18),
      })),
    );

    const liveItems: Array<Record<string, unknown>> = [];
    for (const { playlist, videos } of videoBatches) {
      liveItems.push({
        id: `hub-${playlist.id}`,
        title: playlist.title,
        description: `YouTube playlist · ${playlist.itemCount} videos`,
        file_url: `https://www.youtube-nocookie.com/embed/videoseries?list=${playlist.id}`,
        file_type: "playlist",
        category: playlist.title,
        created_at: new Date().toISOString(),
        tags: ["youtube", "playlist-hub", `playlist:${playlist.id}`],
      });

      for (const video of videos) {
        liveItems.push({
          id: `${playlist.id}-${video.id}`,
          title: video.title,
          description: video.description?.slice(0, 500) || null,
          file_url: `https://www.youtube.com/watch?v=${video.id}`,
          file_type: "video",
          category: playlist.title,
          created_at: video.publishedAt,
          tags: ["youtube", `yt:${video.id}`, `playlist:${playlist.id}`],
        });
      }
    }

    mediaItems = [...liveItems, ...mediaItems.filter((i) => i.file_type === "image")];
  }

  return <GalleryClient initialMedia={mediaItems as never} />;
}
