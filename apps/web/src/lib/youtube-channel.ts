/** Server-only YouTube channel playlist fetch for gallery fallback. */

const YOUTUBE_API_KEY =
  process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY || "";

/** Official ALIF channel: https://www.youtube.com/@ibaanah.fdn.ilorin */
export const DEFAULT_YOUTUBE_CHANNEL_ID =
  process.env.YOUTUBE_CHANNEL_ID || "UCuxLe6pBQ32z8FiA4SKHgmA";

export type ChannelPlaylist = {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  itemCount: number;
};

export async function listChannelPlaylists(
  channelId: string = DEFAULT_YOUTUBE_CHANNEL_ID,
): Promise<ChannelPlaylist[]> {
  if (!YOUTUBE_API_KEY) return [];

  const playlists: ChannelPlaylist[] = [];
  let pageToken = "";

  do {
    const params = new URLSearchParams({
      part: "snippet,contentDetails",
      channelId,
      maxResults: "50",
      key: YOUTUBE_API_KEY,
    });
    if (pageToken) params.set("pageToken", pageToken);

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/playlists?${params.toString()}`,
      { next: { revalidate: 3600 } },
    );
    if (!response.ok) break;

    const data = await response.json();
    for (const item of data.items || []) {
      const itemCount = Number(item.contentDetails?.itemCount || 0);
      if (itemCount <= 0) continue;
      playlists.push({
        id: item.id,
        title: (item.snippet?.title || "Untitled playlist").trim(),
        description: item.snippet?.description || "",
        thumbnailUrl:
          item.snippet?.thumbnails?.high?.url ||
          item.snippet?.thumbnails?.medium?.url ||
          item.snippet?.thumbnails?.default?.url ||
          "",
        itemCount,
      });
    }
    pageToken = data.nextPageToken || "";
  } while (pageToken);

  return playlists.sort((a, b) => a.title.localeCompare(b.title));
}

export async function listPlaylistVideos(playlistId: string, limit = 24) {
  if (!YOUTUBE_API_KEY) return [];

  const params = new URLSearchParams({
    part: "snippet,contentDetails",
    playlistId,
    maxResults: String(Math.min(limit, 50)),
    key: YOUTUBE_API_KEY,
  });

  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/playlistItems?${params.toString()}`,
    { next: { revalidate: 3600 } },
  );
  if (!response.ok) return [];

  const data = await response.json();
  return (data.items || [])
    .map((item: {
      contentDetails?: { videoId?: string };
      snippet?: {
        title?: string;
        description?: string;
        publishedAt?: string;
        resourceId?: { videoId?: string };
        thumbnails?: { high?: { url?: string }; medium?: { url?: string } };
      };
    }) => {
      const id = item.contentDetails?.videoId || item.snippet?.resourceId?.videoId;
      const title = item.snippet?.title || "";
      if (!id || title === "Private video" || title === "Deleted video") return null;
      return {
        id,
        title,
        description: item.snippet?.description || "",
        thumbnailUrl:
          item.snippet?.thumbnails?.high?.url ||
          item.snippet?.thumbnails?.medium?.url ||
          `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        publishedAt: item.snippet?.publishedAt || new Date().toISOString(),
      };
    })
    .filter(Boolean) as {
      id: string;
      title: string;
      description: string;
      thumbnailUrl: string;
      publishedAt: string;
    }[];
}
