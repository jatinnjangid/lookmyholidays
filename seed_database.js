import { createClient } from "@supabase/supabase-js";
import fs from "fs";

// Parse .env file
const env = {};
if (fs.existsSync("./.env")) {
  const envContent = fs.readFileSync("./.env", "utf-8");
  envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex > 0) {
      const key = trimmed.slice(0, eqIndex).trim();
      const val = trimmed
        .slice(eqIndex + 1)
        .trim()
        .replace(/^['"]|['"]$/g, "");
      env[key] = val;
    }
  });
}

const supabaseUrl =
  process.env.VITE_SUPABASE_URL || env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey =
  process.env.SUPABASE_SECRET_KEY ||
  env.SUPABASE_SECRET_KEY ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  env.SUPABASE_SERVICE_ROLE_KEY ||
  env.VITE_SUPABASE_ANON_KEY ||
  env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "";

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase URL or key in .env / environment variables.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const destinations = [
  {
    name: "Bali",
    country: "Indonesia",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    price: "₹54,999",
  },
  {
    name: "Maldives",
    country: "South Asia",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    price: "₹78,500",
  },
  {
    name: "Dubai",
    country: "UAE",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    price: "₹42,000",
  },
  {
    name: "Switzerland",
    country: "Europe",
    img: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80",
    price: "₹1,24,000",
  },
  {
    name: "Kashmir",
    country: "India",
    img: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=800&q=80",
    price: "₹28,500",
  },
  {
    name: "Thailand",
    country: "South East Asia",
    img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
    price: "₹36,999",
  },
  {
    name: "Singapore",
    country: "South East Asia",
    img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80",
    price: "₹58,000",
  },
  {
    name: "Kerala",
    country: "India",
    img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
    price: "₹22,999",
  },
  {
    name: "Vietnam",
    country: "South East Asia",
    img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
    price: "₹38,500",
  },
  {
    name: "Almaty",
    country: "Kazakhstan",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    price: "₹42,000",
  },
  {
    name: "Nepal",
    country: "Himalayas",
    img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    price: "₹29,999",
  },
  {
    name: "Bhutan",
    country: "Himalayas",
    img: "https://images.unsplash.com/photo-1578556881786-851d4b79cb73?w=800&q=80",
    price: "₹45,500",
  },
  {
    name: "Goa",
    country: "India",
    img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
    price: "₹14,999",
  },
  {
    name: "Himachal Pradesh",
    country: "India",
    img: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?w=800&q=80",
    price: "₹19,999",
  },
  {
    name: "Ladakh",
    country: "India",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    price: "₹39,500",
  },
  {
    name: "Andaman",
    country: "India",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    price: "₹36,999",
  },
  {
    name: "Japan",
    country: "East Asia",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    price: "₹1,45,000",
  },
  {
    name: "Paris",
    country: "Europe",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    price: "₹1,19,000",
  },
  {
    name: "Sri Lanka",
    country: "South Asia",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Ella_Nine_Arch_Bridge_Sri_Lanka.jpg/960px-Ella_Nine_Arch_Bridge_Sri_Lanka.jpg",
    price: "₹34,500",
  },
  {
    name: "Mauritius",
    country: "Indian Ocean",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    price: "₹79,999",
  },
  {
    name: "Greece",
    country: "Europe",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    price: "₹1,28,000",
  },
  {
    name: "Turkey",
    country: "Europe & Asia",
    img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80",
    price: "₹78,000",
  },
  {
    name: "Egypt",
    country: "Africa",
    img: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80",
    price: "₹72,500",
  },
  {
    name: "Australia",
    country: "Oceania",
    img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80",
    price: "₹1,58,000",
  },
];

const packages = [
  {
    title: "Bali Honeymoon Escape",
    nights: "6N / 7D",
    img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=900&q=80",
    price: "₹64,999",
    tag: "Honeymoon",
    incl: ["Pool Villa", "Flights", "Couple Spa", "Breakfast"],
  },
  {
    title: "Royal Rajasthan Heritage",
    nights: "5N / 6D",
    img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=900&q=80",
    price: "₹32,500",
    tag: "Cultural",
    incl: ["Jaipur & Udaipur", "Palace Stay", "Guide", "Meals"],
  },
  {
    title: "Maldives Water Villa",
    nights: "4N / 5D",
    img: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=900&q=80",
    price: "₹89,000",
    tag: "Luxury",
    incl: ["Overwater Villa", "All Meals", "Speedboat Transfers"],
  },
  {
    title: "Dubai City + Desert",
    nights: "5N / 6D",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=80",
    price: "₹48,750",
    tag: "Family",
    incl: ["Burj Khalifa", "Desert Safari", "Dhow Cruise", "Hotels"],
  },
  {
    title: "Swiss Alps Adventure",
    nights: "7N / 8D",
    img: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=900&q=80",
    price: "₹1,34,500",
    tag: "Adventure",
    incl: ["Jungfraujoch", "Glacier 3000", "Swiss Pass", "Hotels"],
  },
  {
    title: "Thailand Beach Combo",
    nights: "6N / 7D",
    img: "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?w=900&q=80",
    price: "₹41,200",
    tag: "Beach",
    incl: ["Phuket", "Krabi", "Island Ferries", "Hotels"],
  },
  {
    title: "Vietnam Explorer Tour",
    nights: "5N / 6D",
    img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=900&q=80",
    price: "₹38,500",
    tag: "Adventure",
    incl: ["Hanoi", "Halong Bay", "Flights", "Hotels"],
  },
  {
    title: "Almaty Scenic Getaway",
    nights: "4N / 5D",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80",
    price: "₹42,000",
    tag: "Scenic",
    incl: ["Charyn Canyon", "Medeu", "Flights", "Meals"],
  },
  {
    title: "Nepal & Everest Panorama",
    nights: "5N / 6D",
    img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900&q=80",
    price: "₹29,999",
    tag: "Trekking",
    incl: ["Kathmandu", "Pokhara", "Temples", "Guide"],
  },
  {
    title: "Bhutan Peaceful Valley Tour",
    nights: "5N / 6D",
    img: "https://images.unsplash.com/photo-1578556881786-851d4b79cb73?w=900&q=80",
    price: "₹45,500",
    tag: "Scenic",
    incl: ["Thimphu", "Paro", "Monasteries", "Guide"],
  },
  {
    title: "Kashmir Paradise Tour",
    nights: "5N / 6D",
    img: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=900&q=80",
    price: "₹28,500",
    tag: "Family",
    incl: ["Srinagar Houseboat", "Gulmarg", "Pahalgam", "Meals"],
  },
  {
    title: "Kerala Backwaters Escape",
    nights: "5N / 6D",
    img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&q=80",
    price: "₹24,999",
    tag: "Honeymoon",
    incl: ["Munnar", "Alleppey Houseboat", "Transfers", "Breakfast"],
  },
  {
    title: "Singapore City & Sentosa",
    nights: "4N / 5D",
    img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900&q=80",
    price: "₹56,500",
    tag: "Family",
    incl: ["Universal Studios", "Gardens by the Bay", "Visa", "Hotels"],
  },
  {
    title: "Goa Beach Holiday",
    nights: "3N / 4D",
    img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=80",
    price: "₹14,999",
    tag: "Beach",
    incl: ["North & South Goa", "Beach Resort", "Airport Transfers"],
  },
  {
    title: "Japan Cultural & Cherry Blossom",
    nights: "7N / 8D",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900&q=80",
    price: "₹1,45,000",
    tag: "Cultural",
    incl: ["Tokyo", "Kyoto", "Mt. Fuji", "Bullet Train Pass"],
  },
  {
    title: "Char Dham Sacred Yatra",
    nights: "9N / 10D",
    img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900&q=80",
    price: "₹34,999",
    tag: "Spiritual",
    incl: ["Kedarnath", "Badrinath", "Transfers", "Hotels & Meals"],
  },
  {
    title: "Himachal & Manali Escape",
    nights: "5N / 6D",
    img: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?w=900&q=80",
    price: "₹19,999",
    tag: "Family",
    incl: ["Shimla", "Manali", "Solang Valley", "Meals"],
  },
  {
    title: "Andaman Island Retreat",
    nights: "5N / 6D",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80",
    price: "₹36,999",
    tag: "Beach",
    incl: ["Havelock", "Radhanagar Beach", "Snorkeling", "Hotels"],
  },
  {
    title: "Ladakh Scenic & Adventure",
    nights: "6N / 7D",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
    price: "₹39,500",
    tag: "Adventure",
    incl: ["Leh", "Pangong Lake", "Nubra Valley", "Transfers"],
  },
  {
    title: "Europe Grand Highlights",
    nights: "9N / 10D",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=80",
    price: "₹1,89,000",
    tag: "Luxury",
    incl: ["Paris", "Switzerland", "Italy", "Flights & Visa"],
  },
  {
    title: "Sri Lanka Cultural & Beach",
    nights: "5N / 6D",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Ella_Nine_Arch_Bridge_Sri_Lanka.jpg/960px-Ella_Nine_Arch_Bridge_Sri_Lanka.jpg",
    price: "₹34,500",
    tag: "Cultural",
    incl: ["Kandy", "Bentota", "Ella", "Hotels & Transfers"],
  },
  {
    title: "Mauritius Island Honeymoon",
    nights: "6N / 7D",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=80",
    price: "₹79,999",
    tag: "Honeymoon",
    incl: ["Beach Resort", "Catamaran Cruise", "Breakfast & Dinner"],
  },
  {
    title: "Santorini & Athens Escape",
    nights: "6N / 7D",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900&q=80",
    price: "₹1,28,000",
    tag: "Honeymoon",
    incl: ["Santorini", "Athens", "Caldera Views", "Breakfast"],
  },
  {
    title: "Istanbul & Cappadocia Tour",
    nights: "6N / 7D",
    img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=900&q=80",
    price: "₹78,000",
    tag: "Cultural",
    incl: ["Istanbul", "Hot Air Balloon", "Bosphorus Cruise", "Hotels"],
  },
  {
    title: "Cairo & Nile Cruise",
    nights: "6N / 7D",
    img: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=900&q=80",
    price: "₹72,500",
    tag: "Cultural",
    incl: ["Pyramids of Giza", "Luxor", "Nile Cruise", "Guide"],
  },
  {
    title: "Sydney & Gold Coast Adventure",
    nights: "7N / 8D",
    img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=900&q=80",
    price: "₹1,58,000",
    tag: "Family",
    incl: ["Sydney Opera House", "Gold Coast", "Theme Parks", "Hotels"],
  },
];

async function seed() {
  console.log("Seeding Supabase Database (idempotent)...");

  // Seed destinations without duplicating existing names
  console.log("Checking destinations table...");
  const { data: existingDests, error: dFetchErr } = await supabase
    .from("destinations")
    .select("name");
  if (dFetchErr) {
    console.error("Error reading destinations table:", dFetchErr);
  } else {
    const existingDestNames = new Set((existingDests || []).map((d) => d.name));
    const missingDests = destinations.filter((d) => !existingDestNames.has(d.name));
    if (missingDests.length === 0) {
      console.log("All destinations already exist. Skipping inserts.");
    } else {
      const { data: dData, error: dError } = await supabase
        .from("destinations")
        .insert(missingDests)
        .select();
      if (dError) {
        console.error(
          "Error seeding destinations (make sure destinations table is created):",
          dError,
        );
      } else {
        console.log("Successfully seeded destinations:", dData.length, "new records.");
      }
    }
  }

  // Seed packages without duplicating existing titles
  console.log("Checking packages table...");
  const { data: existingPacks, error: pFetchErr } = await supabase
    .from("packages")
    .select("title");
  if (pFetchErr) {
    console.error("Error reading packages table:", pFetchErr);
  } else {
    const existingPackTitles = new Set((existingPacks || []).map((p) => p.title));
    const missingPacks = packages.filter((p) => !existingPackTitles.has(p.title));
    if (missingPacks.length === 0) {
      console.log("All packages already exist. Skipping inserts.");
    } else {
      const { data: pData, error: pError } = await supabase
        .from("packages")
        .insert(missingPacks)
        .select();
      if (pError) {
        console.error("Error seeding packages (make sure packages table is created):", pError);
      } else {
        console.log("Successfully seeded packages:", pData.length, "new records.");
      }
    }
  }
}

seed();
