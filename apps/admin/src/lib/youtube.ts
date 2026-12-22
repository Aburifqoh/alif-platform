const YOUTUBE_API_KEY =
  process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY || "";

/** Official ALIF channel used by Al-Waheed Mosque app: @ibaanah.fdn.ilorin */
export const DEFAULT_YOUTUBE_CHANNEL_ID =
  process.env.YOUTUBE_CHANNEL_ID || "UCuxLe6pBQ32z8FiA4SKHgmA";

/**
 * Extracts the playlist ID from a YouTube playlist URL or raw list id.
 * Same approach as Al-Waheed Mosque app.
 */
export function extractPlaylistId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/^PL[\w-]{10,}$/i.test(trimmed) || /^UU[\w-]{10,}$/i.test(trimmed)) {
    return trimmed;
  }
  const match = trimmed.match(/[?&]list=([^&]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Extracts the video ID from a YouTube video URL.
 */
export function extractVideoId(url: string): string | null {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|shorts\/|v\/|watch\?v=|watch\?.+&v=))([^&?/#]{11})/,
  );
  return match ? match[1] : null;
}

/** Watch page URL (stored in DB / shared). */
export function youtubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

/** Embed URL for iframes (privacy-enhanced host). */
export function youtubeEmbedUrl(videoId: string) {
  return `https://www.youtube-nocookie.com/embed/${videoId}`;
}

/** Embed a whole playlist in the gallery. */
export function youtubePlaylistEmbedUrl(playlistId: string) {
  return `https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}`;
}

export type ChannelPlaylist = {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  itemCount: number;
  publishedAt: string;
};

export type PlaylistVideo = {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  publishedAt: string;
  position: number;
};

function requireKey() {
  if (!YOUTUBE_API_KEY) {
    throw new Error(
      "YOUTUBE_API_KEY is not configured. Add the Al-Waheed / ALIF YouTube Data API key to apps/admin/.env.local",
    );
  }
  return YOUTUBE_API_KEY;
}

/**
 * Lists every playlist on a channel (paginated).
 */
export async function listChannelPlaylists(
  channelId: string = DEFAULT_YOUTUBE_CHANNEL_ID,
): Promise<ChannelPlaylist[]> {
  const key = requireKey();
  const playlists: ChannelPlaylist[] = [];
  let pageToken = "";

  do {
    const params = new URLSearchParams({
      part: "snippet,contentDetails",
      channelId,
      maxResults: "50",
      key,
    });
    if (pageToken) params.set("pageToken", pageToken);

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/playlists?${params.toString()}`,
    );
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(
        `YouTube API Error: ${(error as { error?: { message?: string } }).error?.message || response.statusText}`,
      );
    }

    const data = await response.json();
    for (const item of data.items || []) {
      playlists.push({
        id: item.id,
        title: (item.snippet?.title || "Untitled playlist").trim(),
        description: item.snippet?.description || "",
        thumbnailUrl:
          item.snippet?.thumbnails?.high?.url ||
          item.snippet?.thumbnails?.medium?.url ||
          item.snippet?.thumbnails?.default?.url ||
          "",
        itemCount: Number(item.contentDetails?.itemCount || 0),
        publishedAt: item.snippet?.publishedAt || "",
      });
    }
    pageToken = data.nextPageToken || "";
  } while (pageToken);

  return playlists;
}

/**
 * Fetches all videos in a YouTube playlist (paginated).
 * Uses the same YouTube Data API v3 playlistItems flow as Al-Waheed Mosque.
 */
export async function getPlaylistVideos(playlistId: string): Promise<PlaylistVideo[]> {
  const key = requireKey();
  const videos: PlaylistVideo[] = [];
  let pageToken = "";
  const maxPages = 60; // up to ~3000 items

  for (let page = 0; page < maxPages; page++) {
    const params = new URLSearchParams({
      part: "snippet,contentDetails",
      maxResults: "50",
      playlistId,
      key,
    });
    if (pageToken) params.set("pageToken", pageToken);

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?${params.toString()}`,
    );

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(
        `YouTube API Error: ${(error as { error?: { message?: string } }).error?.message || response.statusText}`,
      );
    }

    const data = await response.json();
    for (const item of data.items || []) {
      const videoId = item.contentDetails?.videoId || item.snippet?.resourceId?.videoId;
      const title = item.snippet?.title || "";
      if (!videoId || title === "Private video" || title === "Deleted video") {
        continue;
      }
      videos.push({
        id: videoId,
        title,
        description: item.snippet.description || "",
        thumbnailUrl:
          item.snippet.thumbnails?.maxres?.url ||
          item.snippet.thumbnails?.high?.url ||
          item.snippet.thumbnails?.medium?.url ||
          item.snippet.thumbnails?.default?.url ||
          `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        publishedAt: item.snippet.publishedAt,
        position: item.snippet.position ?? videos.length,
      });
    }

    pageToken = data.nextPageToken || "";
    if (!pageToken) break;
  }

  return videos;
}

/**
 * Fetches metadata for a single YouTube video.
 */
export async function getVideoMetadata(videoId: string) {
  const key = requireKey();
  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoId}&key=${key}`;
  const response = await fetch(url);

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      `YouTube API Error: ${(error as { error?: { message?: string } }).error?.message || response.statusText}`,
    );
  }

  const data = await response.json();
  if (!data.items || data.items.length === 0) return null;

  const snippet = data.items[0].snippet;
  return {
    id: videoId,
    title: snippet.title,
    description: snippet.description,
    thumbnailUrl:
      snippet.thumbnails?.high?.url ||
      snippet.thumbnails?.default?.url ||
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    publishedAt: snippet.publishedAt,
  };
}
