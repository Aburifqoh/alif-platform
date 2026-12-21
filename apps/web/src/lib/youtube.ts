/** Client-safe YouTube URL helpers (no API key). */

export function extractVideoId(url: string): string | null {
  if (!url) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(url.trim())) return url.trim();
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|shorts\/|v\/|watch\?v=|watch\?.+&v=))([^&?/#]{11})/,
  );
  return match ? match[1] : null;
}

export function extractPlaylistId(url: string): string | null {
  if (!url) return null;
  const fromList = url.match(/[?&]list=([^&]+)/);
  if (fromList) return decodeURIComponent(fromList[1]);
  const fromSeries = url.match(/embed\/videoseries\?list=([^&]+)/);
  return fromSeries ? decodeURIComponent(fromSeries[1]) : null;
}

export function youtubeEmbedUrl(urlOrId: string): string | null {
  const id = extractVideoId(urlOrId);
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}

export function youtubePlaylistEmbedUrl(urlOrId: string): string | null {
  const id = extractPlaylistId(urlOrId) || (/^PL[\w-]+$/i.test(urlOrId) ? urlOrId : null);
  return id ? `https://www.youtube-nocookie.com/embed/videoseries?list=${id}` : null;
}

export function youtubeThumbnail(urlOrId: string): string | null {
  const id = extractVideoId(urlOrId);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}
