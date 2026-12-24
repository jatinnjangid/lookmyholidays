import { useEffect, useState } from "react";
import { Play, Youtube, ExternalLink, X, ChevronDown, ChevronUp } from "lucide-react";

const YOUTUBE_CHANNEL_ID = "UCEzRtKzkDnjqr8vlKqjc_sA";
const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@lookmyholidays";
const YOUTUBE_RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;
const RSS_TO_JSON_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(YOUTUBE_RSS_URL)}`;

export interface YouTubeVideo {
  id: string;
  title: string;
  published: string;
  thumbnail: string;
  url: string;
  description: string;
}

const FALLBACK_VIDEOS: YouTubeVideo[] = [
  {
    id: "iS2wvldsI-c",
    title: "Bangkok or Phuket? Your Christmas Travel Wish for 2027 🎄 #Shorts",
    published: "Dec 24, 2026",
    thumbnail: "https://i.ytimg.com/vi/iS2wvldsI-c/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=iS2wvldsI-c",
    description: "Explore Bangkok and Phuket holiday options with Look My Holidays.",
  },
  {
    id: "bNu2D9CKs2c",
    title: "Thailand Family Holiday 2027 🇹🇭 | Bangkok & Phuket #Shorts",
    published: "Dec 22, 2026",
    thumbnail: "https://i.ytimg.com/vi/bNu2D9CKs2c/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=bNu2D9CKs2c",
    description: "Plan your perfect Thailand family getaway with customized itineraries.",
  },
  {
    id: "XS6JibV6d3I",
    title: "Meet Manvendra Singhal | Look My Holidays Client Stories",
    published: "Dec 19, 2026",
    thumbnail: "https://i.ytimg.com/vi/XS6JibV6d3I/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=XS6JibV6d3I",
    description: "Real stories from happy Look My Holidays travellers.",
  },
  {
    id: "f5XqfsHdc-M",
    title: "Your Winter Escape Starts Here ❄️ | Winter Holiday Ideas 2026-27",
    published: "Dec 11, 2026",
    thumbnail: "https://i.ytimg.com/vi/f5XqfsHdc-M/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=f5XqfsHdc-M",
    description: "Discover our curated winter escapes across India and worldwide.",
  },
  {
    id: "qfamJ2Ap7RU",
    title: "Where the mountains calm your soul 🏔️💚",
    published: "Mar 28, 2026",
    thumbnail: "https://i.ytimg.com/vi/qfamJ2Ap7RU/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=qfamJ2Ap7RU",
    description: "Breathtaking mountain destinations planned with Look My Holidays.",
  },
  {
    id: "6FfARYsOyI8",
    title: "Char Dham, Uttarakhand 🏔️🙏 — Sacred Mountain Journey",
    published: "Mar 28, 2026",
    thumbnail: "https://i.ytimg.com/vi/6FfARYsOyI8/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=6FfARYsOyI8",
    description: "Experience a peaceful Char Dham Yatra with complete travel support.",
  },
];

function extractVideoId(link: string, guid: string): string {
  const fromGuid = guid?.match(/yt:video:([a-zA-Z0-9_-]{11})/)?.[1];
  if (fromGuid) return fromGuid;
  const fromQuery = link?.match(/[?&]v=([a-zA-Z0-9_-]{11})/)?.[1];
  if (fromQuery) return fromQuery;
  const fromShort = link?.match(/shorts\/([a-zA-Z0-9_-]{11})/)?.[1];
  return fromShort || "";
}

function formatDate(raw: string): string {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function decodeHtml(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export function YouTubeFeed() {
  const [videos, setVideos] = useState<YouTubeVideo[]>(FALLBACK_VIDEOS);
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);
  const [isLive, setIsLive] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch(RSS_TO_JSON_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || data.status !== "ok" || !Array.isArray(data.items)) {
          return;
        }
        const parsed: YouTubeVideo[] = data.items
          .map((item: any) => {
            const id = extractVideoId(item.link || "", item.guid || "");
            if (!id) return null;
            return {
              id,
              title: decodeHtml(item.title || "Look My Holidays Video"),
              published: formatDate(item.pubDate || ""),
              thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
              url: item.link || `https://www.youtube.com/watch?v=${id}`,
              description: decodeHtml((item.description || "").replace(/<[^>]*>/g, "")).slice(0, 140),
            };
          })
          .filter(Boolean)
          .slice(0, 9) as YouTubeVideo[];

        if (parsed.length > 0) {
          setVideos(parsed);
          setIsLive(true);
        }
      })
      .catch(() => {
        // Keep real @lookmyholidays fallback videos on network/CORS failure
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="blog" className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14 reveal">
          <div>
            <p className="text-primary font-bold tracking-[0.2em] text-sm mb-3 flex items-center gap-2">
              <Youtube className="w-4 h-4" />
              WATCH &amp; EXPLORE
              {isLive && (
                <span className="text-[10px] font-bold tracking-normal uppercase bg-red-500/10 text-red-600 px-2 py-0.5 rounded-full">
                  Live from YouTube
                </span>
              )}
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold">
              Inspiration for your next adventure
            </h2>
          </div>

          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FF0000] hover:bg-[#cc0000] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all shadow-sm hover:shadow-md"
          >
            <Youtube className="w-4 h-4" />
            Subscribe on YouTube
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {(showAll ? videos : videos.slice(0, 3)).map((v) => (
            <article
              key={v.id}
              onClick={() => setActiveVideo(v)}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-[var(--shadow-elegant)] transition-all border flex flex-col h-full cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={v.thumbnail}
                  alt={v.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#FF0000] text-white grid place-items-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  </div>
                </div>
                <span className="absolute top-3 left-3 bg-black/70 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
                  <Youtube className="w-3 h-3 text-[#FF0000]" />
                  YouTube
                </span>
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground font-semibold mb-3">
                    <span>{v.published}</span>
                    <span className="text-primary">Watch Video</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {v.title}
                  </h3>
                  {v.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                      {v.description}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between gap-3 pt-4 border-t mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#FF0000]/10 text-[#FF0000] font-bold grid place-items-center text-xs">
                      <Youtube className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold">Look My Holidays</p>
                      <p className="text-[10px] text-muted-foreground">@lookmyholidays</p>
                    </div>
                  </div>
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-semibold text-muted-foreground hover:text-primary inline-flex items-center gap-1"
                    aria-label={`Open ${v.title} on YouTube`}
                  >
                    Open
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {videos.length > 3 && (
          <div className="flex justify-end mt-8 pt-2 clear-both">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="group inline-flex items-center gap-1.5 text-[#ff6200] hover:text-[#e65800] font-bold text-sm transition-colors cursor-pointer"
            >
              {showAll ? (
                <>
                  Show Less
                  <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                </>
              ) : (
                <>
                  View More Videos ({videos.length - 3})
                  <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Embedded YouTube Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-background rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl border relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b">
              <h3 className="text-sm font-bold truncate pr-4">{activeVideo.title}</h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="w-8 h-8 rounded-full hover:bg-muted grid place-items-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
