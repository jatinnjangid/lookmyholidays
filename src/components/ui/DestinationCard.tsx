import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CheckCircle2, Heart } from "lucide-react";
import { toast } from "sonner";

interface DestinationCardProps {
  dest: any;
  index: number;
  onSelect?: (name: string) => void;
  isFlipped?: boolean;
  onToggleFlip?: () => void;
}

export function DestinationCard({
  dest,
  index,
  onSelect,
  isFlipped: controlledFlipped,
  onToggleFlip,
}: DestinationCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [internalFlipped, setInternalFlipped] = useState(false);
  const isFlipped = controlledFlipped !== undefined ? controlledFlipped : internalFlipped;

  // Initialize favorite state from localStorage
  const [isFavorite, setIsFavorite] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(`favorite-${dest.name}`) === "true";
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(`favorite-${dest.name}`, String(isFavorite));
    }
  }, [isFavorite, dest.name]);

  // Subtle 3D Tilt Effect on outer wrapper (kept separate from flip rotation!)
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 20 });
  const tiltX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const tiltY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isFlipped) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleCardClick = () => {
    x.set(0);
    y.set(0);
    if (onToggleFlip) {
      onToggleFlip();
    } else {
      setInternalFlipped((prev) => !prev);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      className="relative w-full aspect-[4/5] rounded-2xl cursor-pointer z-10"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 8) * 0.06, duration: 0.45 }}
      style={{ perspective: "1200px" }}
    >
      {/* Heart / Wishlist button — sits cleanly outside the 3D flip */}
      <button
        type="button"
        aria-label={
          isFavorite ? `Remove ${dest.name} from wishlist` : `Save ${dest.name} to wishlist`
        }
        aria-pressed={isFavorite}
        className={`absolute top-4 right-4 z-40 p-2.5 rounded-full bg-black/35 backdrop-blur-md text-white hover:bg-black/50 transition-all cursor-pointer active:scale-90 ${
          isFlipped ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
        }`}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const newState = !isFavorite;
          setIsFavorite(newState);
          if (newState) {
            toast.success(`${dest.name} saved to wishlist!`);
          } else {
            toast.info(`${dest.name} removed from wishlist.`);
          }
        }}
      >
        <motion.div animate={isFavorite ? { scale: [1, 1.35, 1] } : { scale: 1 }}>
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite ? "fill-red-500 text-red-500" : "text-white"
            }`}
          />
        </motion.div>
      </button>

      {/* Outer Tilt Container */}
      <motion.div
        style={{
          rotateX: isFlipped ? 0 : tiltX,
          rotateY: isFlipped ? 0 : tiltY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full relative"
      >
        {/* Inner Flip Container — dedicated solely to rotateY flip */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-full h-full relative"
        >
          {/* Front Face */}
          <div
            className={`absolute inset-0 w-full h-full rounded-2xl overflow-hidden group shadow-lg ${
              isFlipped ? "pointer-events-none" : "pointer-events-auto"
            }`}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 group-hover:animate-[shine_1s_ease-in-out] bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full skew-x-12" />

            <img
              src={dest.img}
              alt={dest.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/80 transition-opacity duration-300 group-hover:opacity-90" />

            <div className="absolute bottom-0 left-0 w-full p-5 text-white">
              <p className="text-sm font-semibold tracking-wider uppercase text-primary mb-1">
                {dest.country}
              </p>
              <h3 className="text-2xl font-bold mb-2 group-hover:-translate-y-1 transition-transform duration-300">
                {dest.name}
              </h3>
              <div className="flex items-center justify-between mt-4 border-t border-white/20 pt-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <div className="text-sm">Starting from</div>
                <div className="text-lg font-bold text-primary">{dest.price}</div>
              </div>
            </div>
          </div>

          {/* Back Face */}
          <div
            className={`absolute inset-0 w-full h-full rounded-2xl bg-card border shadow-xl flex flex-col p-6 items-center justify-center text-center ${
              isFlipped ? "pointer-events-auto" : "pointer-events-none"
            }`}
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary mb-1">
              {dest.country}
            </p>
            <h4 className="text-xl font-extrabold mb-4">{dest.name} Highlights</h4>
            <ul className="text-sm text-muted-foreground space-y-2.5 mb-6 text-left">
              {["Premium Stays", "Guided Tours", "Airport Transfers", "24/7 Support"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="w-full bg-primary text-primary-foreground py-2.5 rounded-full font-semibold hover:bg-primary/90 transition-colors cursor-pointer shadow-sm"
              onClick={(e) => {
                e.stopPropagation();
                if (onSelect) {
                  onSelect(dest.name);
                }
              }}
            >
              View Packages
            </button>
            <p className="text-[11px] text-muted-foreground mt-3">Tap card to flip back</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
