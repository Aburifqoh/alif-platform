/**
 * Sync all @ibaanah.fdn.ilorin playlists into media_items, categorized by playlist title.
 * Uses fetch only (no local package deps).
 * Usage: node scripts/sync-youtube-playlists.mjs
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, "../apps/admin/.env.local");
const envText = readFileSync(envPath, "utf8");
const env = Object.fromEntries(
  envText
    .split(/\r?\n/)
    .filter((l) => l && !l.startsWith("#") && l.includes("="))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
);

const KEY = env.YOUTUBE_API_KEY || env.NEXT_PUBLIC_YOUTUBE_API_KEY;
const CHANNEL = env.YOUTUBE_CHANNEL_ID || "UCuxLe6pBQ32z8FiA4SKHgmA";
const SUPABASE_URL = env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const SERVICE = env.SUPABASE_SERVICE_ROLE_KEY;

if (!KEY || !SUPABASE_URL || !SERVICE) {
  console.error("Missing YOUTUBE_API_KEY / Supabase env in apps/admin/.env.local");
  process.exit(1);
}

const sbHeaders = {
  apikey: SERVICE,
  Authorization: `Bearer ${SERVICE}`,
  "Content-Type": "application/json",
  Prefer: "return=minimal",
};

async function yt(path, params) {
  const u = new URL(`https://www.googleapis.com/youtube/v3/${path}`);
  Object.entries({ ...params, key: KEY }).forEach(([k, v]) => u.searchParams.set(k, v));
  const res = await fetch(u);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || res.statusText);
  return data;
}

async function sbGet(path) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { headers: sbHeaders });
  if (!res.ok) throw new Error(`Supabase GET ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

async function sbInsert(table, rows) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: sbHeaders,
    body: JSON.stringify(rows),
  });
  if (!res.ok) throw new Error(`Supabase INSERT ${table}: ${res.status} ${await res.text()}`);
}

async function listPlaylists() {
  const out = [];
  let pageToken = "";
  do {
    const data = await yt("playlists", {
      part: "snippet,contentDetails",
      channelId: CHANNEL,
      maxResults: "50",
      ...(pageToken ? { pageToken } : {}),
    });
    for (const item of data.items || []) {
      out.push({
        id: item.id,
        title: (item.snippet?.title || "Untitled").trim(),
        count: Number(item.contentDetails?.itemCount || 0),
      });
    }
    pageToken = data.nextPageToken || "";
  } while (pageToken);
  return out;
}

async function listVideos(playlistId) {
  const out = [];
  let pageToken = "";
  do {
    const data = await yt("playlistItems", {
      part: "snippet,contentDetails",
      playlistId,
      maxResults: "50",
      ...(pageToken ? { pageToken } : {}),
    });
    for (const item of data.items || []) {
      const id = item.contentDetails?.videoId || item.snippet?.resourceId?.videoId;
      const title = item.snippet?.title || "";
      if (!id || title === "Private video" || title === "Deleted video") continue;
      out.push({
        id,
        title,
        description: (item.snippet?.description || "").slice(0, 2000),
      });
    }
    pageToken = data.nextPageToken || "";
  } while (pageToken);
  return out;
}

async function main() {
  console.log(`Channel ${CHANNEL}`);
  const playlists = (await listPlaylists()).filter((p) => p.count > 0);
  console.log(`Playlists with videos: ${playlists.length}`);

  const existing = await sbGet("media_items?file_type=eq.video&select=file_url,tags,category");
  const existingKeys = new Set();
  for (const row of existing || []) {
    const vid = row.file_url?.match(/[?&]v=([^&]+)/)?.[1];
    const pl = (row.tags || []).find((t) => String(t).startsWith("playlist:"))?.slice(9);
    if (vid && pl) existingKeys.add(`${vid}::${pl}`);
  }
  console.log(`Existing video rows: ${existing.length}`);

  let imported = 0;
  let skipped = 0;

  for (const pl of playlists) {
    console.log(`\n→ ${pl.title} (${pl.count})`);
    const videos = await listVideos(pl.id);
    const fresh = videos.filter((v) => !existingKeys.has(`${v.id}::${pl.id}`));
    skipped += videos.length - fresh.length;
    console.log(`  fetch=${videos.length} new=${fresh.length}`);

    for (let i = 0; i < fresh.length; i += 80) {
      const chunk = fresh.slice(i, i + 80).map((v) => ({
        title: v.title,
        description: v.description || null,
        file_url: `https://www.youtube.com/watch?v=${v.id}`,
        file_type: "video",
        mime_type: "video/youtube",
        is_public: true,
        category: pl.title,
        tags: ["youtube", "playlist-import", `yt:${v.id}`, `playlist:${pl.id}`, `playlist-title:${pl.title}`],
      }));
      await sbInsert("media_items", chunk);
      imported += chunk.length;
      chunk.forEach((c) => {
        const id = c.tags.find((t) => t.startsWith("yt:"))?.slice(3);
        if (id) existingKeys.add(`${id}::${pl.id}`);
      });
      console.log(`  inserted total ${imported}`);
    }

    const hubs = await sbGet(
      `media_items?file_type=eq.playlist&tags=cs.{playlist-hub:${pl.id}}&select=id`,
    );
    if (!hubs?.length) {
      await sbInsert("media_items", [
        {
          title: pl.title,
          description: `YouTube playlist · ${videos.length} videos`,
          file_url: `https://www.youtube-nocookie.com/embed/videoseries?list=${pl.id}`,
          file_type: "playlist",
          mime_type: "video/youtube-playlist",
          is_public: true,
          category: pl.title,
          tags: ["youtube", "playlist-hub", `playlist-hub:${pl.id}`, `playlist:${pl.id}`],
        },
      ]);
      console.log("  hub card created");
    }
  }

  console.log(`\nDone. imported=${imported} skipped=${skipped}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
