import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { destinations } from "./index";
import { DestinationCard } from "../components/ui/DestinationCard";
import { SubpageHeader } from "../components/layout/SubpageHeader";
import { ArrowLeft, Search, SlidersHorizontal, X } from "lucide-react";

export const Route = createFileRoute("/destinations")({
  component: DestinationsPage,
});

function parsePrice(price: string): number {
  return Number((price || "").replace(/[^\d]/g, "")) || 0;
}

const FILTER_TABS = [
  "All",
  "India",
  "International",
  "Europe",
  "Under ₹40,000",
  "Luxury",
] as const;

type FilterTab = (typeof FILTER_TABS)[number];
type SortOption = "recommended" | "price-asc" | "price-desc" | "name-asc";

function matchesFilter(dest: (typeof destinations)[number], tab: FilterTab): boolean {
  const country = (dest.country || "").toLowerCase();
  const price = parsePrice(dest.price);
  switch (tab) {
    case "India":
      return country === "india";
    case "International":
      return country !== "india";
    case "Europe":
      return country.includes("europe");
    case "Under ₹40,000":
      return price > 0 && price <= 40000;
    case "Luxury":
      return price >= 75000;
    default:
      return true;
  }
}

function DestinationsPage() {
  const navigate = useNavigate();
  const [flippedName, setFlippedName] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return destinations.slice(0, 6);
    return destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = destinations.filter((d) => {
      const matchesTab = matchesFilter(d, activeTab);
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }
    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [query, activeTab, sortBy]);

  return (
    <div className="min-h-screen bg-muted/30 pt-28 pb-24 px-4">
      <SubpageHeader />
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-3">
                All Destinations
              </h1>
              <p className="text-muted-foreground max-w-2xl text-lg">
                Tap any destination card to flip for highlights and explore packages.
              </p>
            </div>

            {/* Search with Live Suggestions */}
            <div className="relative w-full sm:w-80 z-30">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => window.setTimeout(() => setShowSuggestions(false), 160)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="Search destination or region..."
                aria-label="Search destinations"
                className="w-full bg-card border rounded-full pl-10 pr-9 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary shadow-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-card border rounded-2xl shadow-xl overflow-hidden z-40">
                  <p className="px-4 pt-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {query.trim() ? "Suggestions" : "Popular Destinations"}
                  </p>
                  <ul>
                    {suggestions.map((s) => (
                      <li key={s.name}>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setQuery(s.name);
                            setActiveTab("All");
                            setShowSuggestions(false);
                          }}
                          className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-muted/70 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={s.img}
                              alt=""
                              className="w-8 h-8 rounded-lg object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground truncate">
                                {s.name}
                              </p>
                              <p className="text-[11px] text-muted-foreground truncate">
                                {s.country}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-primary shrink-0">
                            {s.price}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Filter Pills & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab);
                    setFlippedName(null);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    activeTab === tab
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-card text-muted-foreground hover:text-foreground border-border"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-muted-foreground">
                Showing {filtered.length} of {destinations.length}
              </span>
              <label className="inline-flex items-center gap-1.5 bg-card border rounded-full px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort destinations"
                  className="bg-transparent outline-none cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A–Z</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-card border rounded-3xl">
            <p className="text-lg font-bold text-foreground mb-2">No destinations found</p>
            <p className="text-sm text-muted-foreground mb-5">
              Try another keyword or clear your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTab("All");
                setSortBy("recommended");
              }}
              className="bg-primary text-primary-foreground text-sm font-semibold px-5 py-2 rounded-full cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((d, i) => (
              <div key={d.name}>
                <DestinationCard
                  dest={d}
                  index={i}
                  isFlipped={flippedName === d.name}
                  onToggleFlip={() =>
                    setFlippedName((prev) => (prev === d.name ? null : d.name))
                  }
                  onSelect={() => navigate({ to: "/packages" })}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
