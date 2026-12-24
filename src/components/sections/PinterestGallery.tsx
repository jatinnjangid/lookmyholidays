import { useState } from "react";
import { ExternalLink, X } from "lucide-react";

interface PinterestGalleryProps {
  images: string[];
}

function PinterestIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641 0 12.017 0z" />
    </svg>
  );
}

function buildPinUrl(mediaUrl: string, description: string): string {
  const pageUrl =
    typeof window !== "undefined" ? window.location.href : "https://www.lookmyholidays.in/";
  return `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(pageUrl)}&media=${encodeURIComponent(mediaUrl)}&description=${encodeURIComponent(description)}`;
}

export function PinterestGallery({ images }: PinterestGalleryProps) {
  const [activeImage, setActiveImage] = useState<{ src: string; index: number } | null>(null);

  return (
    <section id="gallery" className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-14 reveal">
          <p className="text-primary font-bold tracking-[0.2em] text-sm mb-3">MOMENTS</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-3">
            Postcards from our travellers
          </h2>
          <p className="text-sm text-muted-foreground inline-flex items-center gap-1.5">
            <PinterestIcon className="w-4 h-4 text-[#E60023]" />
            Hover any postcard to save it to your Pinterest board
          </p>
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [&>*]:mb-4">
          {images.map((src, i) => {
            const label = `LookMyHolidays Travel Moment #${i + 1}`;
            return (
              <div
                key={src}
                onClick={() => setActiveImage({ src, index: i })}
                className="group reveal relative overflow-hidden rounded-2xl break-inside-avoid cursor-pointer shadow-sm hover:shadow-xl transition-shadow"
              >
                <img
                  src={src}
                  alt={label}
                  loading="lazy"
                  className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
                <a
                  href={buildPinUrl(src, `${label} — Plan your trip with LookMyHolidays`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Save ${label} to Pinterest`}
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-[#E60023] hover:bg-[#bd081c] text-white text-xs font-bold px-3.5 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105"
                >
                  <PinterestIcon className="w-3.5 h-3.5" />
                  Save
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              aria-label="Close image preview"
              className="absolute -top-12 right-0 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white grid place-items-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeImage.src}
              alt={`LookMyHolidays Travel Moment #${activeImage.index + 1}`}
              className="max-h-[75vh] w-auto rounded-2xl shadow-2xl object-contain"
            />
            <a
              href={buildPinUrl(
                activeImage.src,
                `LookMyHolidays Travel Moment #${activeImage.index + 1} — Plan your trip with LookMyHolidays`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E60023] hover:bg-[#bd081c] text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-lg transition-transform hover:scale-105"
            >
              <PinterestIcon className="w-4 h-4" />
              Save to Pinterest
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
