import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { packages } from "./index";
import { ArrowLeft, ChevronRight, Search } from "lucide-react";
import { SubpageHeader } from "../components/layout/SubpageHeader";
import { motion } from "framer-motion";

export const Route = createFileRoute("/packages")({
  component: PackagesPage,
});

function PackagesPage() {
  const [selectedTag, setSelectedTag] = useState("All");
  const [query, setQuery] = useState("");

  const tags = useMemo(() => {
    const unique = Array.from(new Set(packages.map((p) => p.tag).filter(Boolean)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    return packages.filter((p) => {
      const matchesTag = selectedTag === "All" || p.tag === selectedTag;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.incl?.some((item) => item.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [selectedTag, query]);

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
                All Packages
              </h1>
              <p className="text-muted-foreground max-w-2xl text-lg">
                Explore {packages.length} curated domestic &amp; international holiday packages.
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destination or tag..."
                className="w-full bg-card border rounded-full pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-6">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  selectedTag === tag
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card text-muted-foreground hover:text-foreground border-border"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-card border rounded-3xl">
            <p className="text-lg font-bold text-foreground mb-2">No packages found</p>
            <p className="text-sm text-muted-foreground mb-4">
              Try a different category or search keyword.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTag("All");
                setQuery("");
              }}
              className="bg-primary text-primary-foreground text-sm font-semibold px-5 py-2 rounded-full cursor-pointer"
            >
              Show All Packages
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filtered.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.06 }}
                className="bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-[var(--shadow-elegant)] transition-shadow border flex flex-col sm:flex-row h-full group"
              >
                <div className="sm:w-2/5 relative overflow-hidden min-h-[240px] sm:min-h-full bg-muted">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {p.tag && (
                    <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      {p.tag}
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3 font-semibold">
                      <span className="bg-muted px-2.5 py-1 rounded-md">{p.nights}</span>
                    </div>
                    <h4 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {p.title}
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {p.incl?.map((inclItem, j) => (
                        <span
                          key={j}
                          className="text-xs bg-accent text-accent-foreground px-2.5 py-1 rounded-full"
                        >
                          {inclItem}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-end justify-between border-t pt-4 mt-auto">
                    <div>
                      <p className="text-xs text-muted-foreground">Starting from</p>
                      <p className="text-2xl font-extrabold text-primary">{p.price}</p>
                    </div>
                    <Link
                      to="/"
                      className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground text-sm font-bold px-5 py-2.5 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 group"
                    >
                      Book Now{" "}
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
