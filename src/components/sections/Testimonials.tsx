import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink, Quote, Star } from "lucide-react";

interface Testimonial {
  name: string;
  trip: string;
  location: string;
  text: string;
  rating: number;
  initials: string;
  color: string;
}

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Look+My+Holidays+JTM+Mall+Jagatpura+Jaipur";

const testimonials: Testimonial[] = [
  {
    name: "Hari Mohan Sharma",
    trip: "Udaipur & Kumbhalgarh",
    location: "Google Review",
    text: "Look My Holidays provided a seamless and highly enjoyable travel experience for our group of 14 people during our trip to Udaipur and Kumbhalgarh. Every aspect of the tour, from transportation to accommodation and sightseeing, was well-planned and executed.",
    rating: 5,
    initials: "HM",
    color: "bg-orange-500",
  },
  {
    name: "Deepika Sharma",
    trip: "Jodhpur & Jaisalmer",
    location: "Google Review",
    text: "My family and I recently took a trip to Jodhpur and Jaisalmer with Look My Holidays, and it was an incredible experience. The entire tour was exceptionally well-organized, ensuring a smooth and hassle-free journey from start to finish.",
    rating: 5,
    initials: "DS",
    color: "bg-sky-500",
  },
  {
    name: "Preeti Vyas",
    trip: "Jaisalmer Desert Trip",
    location: "Google Review",
    text: "We booked our Jaisalmer trip through Look My Holiday, and it was a wonderful experience. The desert safari and cultural evening were highlights of the tour. The accommodations were comfortable, and the hospitality was excellent throughout.",
    rating: 5,
    initials: "PV",
    color: "bg-emerald-500",
  },
  {
    name: "Ajay Agrawal",
    trip: "Kedarnath Yatra",
    location: "Google Review",
    text: "My trip to Kedarnath Temple with Look My Holiday was a truly divine and well-managed experience. The entire journey was organized smoothly, from transportation to accommodation, making the spiritual yatra stress-free and comfortable.",
    rating: 5,
    initials: "AA",
    color: "bg-violet-500",
  },
  {
    name: "Manjusha C",
    trip: "Jaipur BNI INC Trip",
    location: "Google Review",
    text: "Thank you for arranging the vehicles and coordinating everything so smoothly throughout the Jaipur BNI INC trip. The service was well-organized, punctual, professionally managed and hassle-free, which made our travel experience comfortable.",
    rating: 5,
    initials: "MC",
    color: "bg-pink-500",
  },
  {
    name: "Naresh Bansal",
    trip: "Udaipur Tour",
    location: "Google Review",
    text: "Recently had the pleasure of experiencing the Aur Aaj Trip of Udaipur organized by Look My Holidays, and it was a trip to remember! The itinerary was well-curated, taking us through the iconic sights of Udaipur.",
    rating: 5,
    initials: "NB",
    color: "bg-amber-500",
  },
];

function GoogleBadgeIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

export function Testimonials() {
  // Split into two distinct, non-overlapping rows so no client appears on both rows
  const topSet = [testimonials[0], testimonials[1], testimonials[2]];
  const bottomSet = [testimonials[3], testimonials[4], testimonials[5]];

  // Duplicate each set enough times for a seamless 50% loop on wide screens
  const rowOne = [...topSet, ...topSet, ...topSet, ...topSet];
  const rowTwo = [...bottomSet, ...bottomSet, ...bottomSet, ...bottomSet];

  return (
    <section className="py-24 bg-muted/30 overflow-hidden">
      <style>{`
        @keyframes lmh-marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes lmh-marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .lmh-marquee-track-left {
          animation: lmh-marquee-left 45s linear infinite;
        }
        .lmh-marquee-track-right {
          animation: lmh-marquee-right 48s linear infinite;
        }
        .lmh-marquee-container:hover .lmh-marquee-track-left,
        .lmh-marquee-container:hover .lmh-marquee-track-right {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 text-center mb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <p className="text-primary font-bold tracking-[0.2em] text-sm mb-3">TESTIMONIALS</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-5">
            What Our Travellers Say
          </h2>

          {/* Google Rating Summary Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-card border shadow-sm rounded-full px-5 py-2.5">
            <div className="flex items-center gap-2">
              <GoogleBadgeIcon />
              <span className="font-extrabold text-foreground text-base">4.8</span>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
            <span className="hidden sm:inline text-border">|</span>
            <span className="text-xs font-medium text-muted-foreground">
              Verified Google Reviews
            </span>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline ml-1"
            >
              Read all &amp; review
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Auto-scrolling Dual Marquee with soft edge fade */}
      <div className="lmh-marquee-container relative flex flex-col gap-6 w-full max-w-[100vw] overflow-hidden py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-muted/90 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-muted/90 to-transparent z-10" />

        {/* Row 1 (Scrolls Left) */}
        <div className="lmh-marquee-track-left flex gap-6 w-max will-change-transform">
          {rowOne.map((t, i) => (
            <TestimonialCard key={`row1-${i}`} {...t} />
          ))}
        </div>

        {/* Row 2 (Scrolls Right) */}
        <div className="lmh-marquee-track-right flex gap-6 w-max will-change-transform">
          {rowTwo.map((t, i) => (
            <TestimonialCard key={`row2-${i}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ name, trip, location, text, rating, initials, color }: Testimonial) {
  return (
    <div className="group relative w-[330px] md:w-[420px] p-6 rounded-3xl bg-card border shadow-sm hover:shadow-[var(--shadow-elegant)] transition-all duration-300 flex flex-col justify-between">
      <Quote className="pointer-events-none absolute bottom-16 right-6 w-10 h-10 text-primary/10 group-hover:text-primary/20 transition-colors" />

      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full truncate max-w-[170px]">
            {trip}
          </span>
        </div>

        <p className="text-sm md:text-[15px] text-foreground/80 leading-relaxed mb-6">
          &ldquo;{text}&rdquo;
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 pt-4 border-t mt-auto">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-11 h-11 rounded-full ${color} text-white font-bold text-sm grid place-items-center shrink-0 ring-2 ring-primary/15`}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-sm text-foreground truncate">{name}</h4>
            <p className="text-xs text-muted-foreground inline-flex items-center gap-1">
              <BadgeCheck className="w-3.5 h-3.5 text-sky-500" />
              {location}
            </p>
          </div>
        </div>
        <GoogleBadgeIcon />
      </div>
    </div>
  );
}
