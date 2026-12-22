"use client";

import React, { useMemo, useState } from "react";
import { Play, X, Image as ImageIcon, Video, Calendar as CalendarIcon, ListVideo } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import {
  youtubeEmbedUrl,
  youtubePlaylistEmbedUrl,
  youtubeThumbnail,
  extractVideoId,
} from "@/lib/youtube";

type MediaItem = {
  id: string;
  title: string;
  description?: string;
  file_url: string;
  file_type: string;
  category?: string | null;
  created_at: string;
  tags?: string[] | null;
};

export default function GalleryClient({ initialMedia }: { initialMedia: MediaItem[] }) {
  const playlistCategories = useMemo(() => {
    const set = new Set<string>();
    initialMedia.forEach((item) => {
      if (item.file_type === "video" || item.file_type === "playlist") {
        if (item.category) set.add(item.category);
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [initialMedia]);

  const CATEGORIES = ["All", "Photos", "Videos", ...playlistCategories];
  const [filter, setFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

  const playlistHub = useMemo(() => {
    if (filter === "All" || filter === "Photos" || filter === "Videos") return null;
    return (
      initialMedia.find(
        (item) => item.file_type === "playlist" && item.category === filter,
      ) || null
    );
  }, [filter, initialMedia]);

  const filteredItems = useMemo(() => {
    let items = initialMedia.filter((item) => {
      if (item.file_type === "playlist") return false; // shown as hub embed, not grid card
      if (filter === "All") return true;
      if (filter === "Photos") return item.file_type === "image";
      if (filter === "Videos") return item.file_type === "video";
      return item.category === filter;
    });

    // In All view, prefer one card per YouTube video id
    if (filter === "All" || filter === "Videos") {
      const seen = new Set<string>();
      items = items.filter((item) => {
        if (item.file_type !== "video") return true;
        const yt = extractVideoId(item.file_url) || item.id;
        if (seen.has(yt)) return false;
        seen.add(yt);
        return true;
      });
    }
    return items;
  }, [filter, initialMedia]);

  const selectedEmbed =
    selectedItem?.file_type === "video"
      ? youtubeEmbedUrl(selectedItem.file_url)
      : selectedItem?.file_type === "playlist"
        ? youtubePlaylistEmbedUrl(selectedItem.file_url)
        : null;

  const hubEmbed = playlistHub ? youtubePlaylistEmbedUrl(playlistHub.file_url) : null;

  return (
    <div className="min-h-screen bg-[#F3F8FC]">
      <PageHero
        eyebrow="Media"
        title="ALIF Gallery"
        description="Lectures, khutbahs, and programmes from Al-Ibaanah Islamic Foundation. Browse by playlist, or open a video to watch it here."
      />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`min-h-11 px-4 py-2 rounded-full text-sm font-medium transition-all touch-manipulation max-w-full ${
                  filter === cat
                    ? "bg-brand-red text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-[#D5E8F4]"
                }`}
                title={cat}
              >
                <span className="line-clamp-1">{cat}</span>
              </button>
            ))}
          </div>

          {hubEmbed ? (
            <div className="mb-10 rounded-3xl overflow-hidden border border-[#D5E8F4] bg-black shadow-sm">
              <div className="flex items-center gap-2 px-4 py-3 bg-white border-b border-[#D5E8F4]">
                <ListVideo className="w-4 h-4 text-[#C4471C]" />
                <p className="text-sm font-semibold text-[#1C1C1C] truncate">{filter}</p>
                <span className="ml-auto text-xs text-gray-500">Watch the full playlist</span>
              </div>
              <div className="relative aspect-video w-full">
                <iframe
                  src={`${hubEmbed}&rel=0`}
                  title={filter}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          ) : null}

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const thumb =
                  item.file_type === "video" ? youtubeThumbnail(item.file_url) : item.file_url;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="group text-left bg-white rounded-2xl overflow-hidden border border-[#D5E8F4] hover:shadow-xl active:scale-[0.99] transition-all touch-manipulation"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                      {item.file_type === "image" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.file_url}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <>
                          {thumb ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={thumb}
                              alt=""
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full bg-[#1C1C1C]" />
                          )}
                          <div className="absolute inset-0 bg-black/35 flex items-center justify-center group-hover:bg-black/45 transition-all">
                            <div className="w-14 h-14 rounded-full bg-brand-red text-white flex items-center justify-center shadow-lg">
                              <Play className="w-6 h-6 ml-1" />
                            </div>
                          </div>
                        </>
                      )}

                      <div className="absolute top-3 left-3 flex gap-2 z-20">
                        <span className="px-2.5 py-1 bg-black/60 backdrop-blur text-white text-xs font-semibold rounded flex items-center gap-1.5">
                          {item.file_type === "video" ? (
                            <Video className="w-3.5 h-3.5" />
                          ) : (
                            <ImageIcon className="w-3.5 h-3.5" />
                          )}
                          {item.file_type === "video" ? "Video" : "Photo"}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 font-heading text-lg mb-2 group-hover:text-brand-red transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      {item.category ? (
                        <p className="text-xs font-semibold text-[#2F6F96] mb-2 line-clamp-1">{item.category}</p>
                      ) : null}
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="w-3.5 h-3.5" />
                          <span>{new Date(item.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#D5E8F4]">
              <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 font-heading">Nothing to show here yet</h3>
              <p className="text-gray-500 mt-2 max-w-md mx-auto text-sm">
                Try another category, or visit the{" "}
                <a
                  href="https://www.youtube.com/@ibaanah.fdn.ilorin"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#C4471C] hover:underline"
                >
                  ALIF YouTube channel
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </section>

      {selectedItem && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-sm flex flex-col">
          <div className="flex justify-between items-center gap-4 p-4 sm:p-6 text-white border-b border-white/10">
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-bold font-heading truncate">{selectedItem.title}</h3>
              <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                <span>{new Date(selectedItem.created_at).toLocaleDateString()}</span>
                {selectedItem.category ? <span className="truncate">{selectedItem.category}</span> : null}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="p-2 min-h-11 min-w-11 bg-white/10 hover:bg-white/20 rounded-full transition-colors touch-manipulation"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
            {selectedItem.file_type === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={selectedItem.file_url}
                alt={selectedItem.title}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />
            ) : selectedEmbed ? (
              <div className="w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl relative">
                <iframe
                  src={`${selectedEmbed}?rel=0`}
                  title={selectedItem.title}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            ) : (
              <p className="text-white/80 text-sm">This video link cannot be embedded.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
