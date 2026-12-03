const destinations = [
  {
    id: "fushimi-inari",
    name: "Fushimi Inari Shrine (Kyoto)",
    region: "Kansai",
    category: "Culture",
    tags: ["Shrine", "Torii Gates", "Hiking", "Kyoto"],
    estimatedCost: 1500,
    rating: 5,
    image: "images/fushimi-inari.webp",
    imageAlt: "Vermilion torii gates winding through Fushimi Inari forest",
    description:
      "Walk beneath thousands of iconic vermilion torii gates winding up " +
      "sacred Mount Inari in southern Kyoto.",
    travelTip:
      "Arrive before 8:00 AM for peaceful photos and stop at the Yotsutsuji " +
      "viewpoint for panoramic views over Kyoto."
  },
  {
    id: "mount-fuji",
    name: "Mount Fuji & Kawaguchiko (Yamanashi)",
    region: "Chubu",
    category: "Nature",
    tags: ["Mountain", "Lake", "Scenic", "Day Trip"],
    estimatedCost: 4000,
    rating: 5,
    image: "images/mount-fuji.webp",
    imageAlt: "Snow-capped Mount Fuji reflected in Lake Kawaguchiko",
    description:
      "Enjoy breathtaking reflections of Japan's tallest peak from the " +
      "lakeside trails, ropeway, and cafés around Lake Kawaguchiko.",
    travelTip:
      "Check the morning cloud forecast before boarding the highway bus " +
      "from Shinjuku—visibility is clearest before noon."
  },
  {
    id: "dotonbori",
    name: "Dotonbori Street Food (Osaka)",
    region: "Kansai",
    category: "Food",
    tags: ["Takoyaki", "Neon", "Nightlife", "Osaka"],
    estimatedCost: 3000,
    rating: 4,
    image: "images/dotonbori.webp",
    imageAlt: "Glowing neon signs and food stalls along Dotonbori Canal",
    description:
      "Sample freshly grilled takoyaki, savory okonomiyaki, and crispy " +
      "kushikatsu along Osaka's dazzling canal district.",
    travelTip:
      "Carry small Yen bills and coins for quick street-food stalls, and " +
      "visit after sunset to see the canal reflections."
  },
  {
    id: "shibuya-sky",
    name: "Shibuya Crossing & Sky (Tokyo)",
    region: "Kanto",
    category: "City",
    tags: ["Skyline", "Shopping", "Modern", "Tokyo"],
    estimatedCost: 2500,
    rating: 4,
    image: "images/shibuya.webp",
    imageAlt: "Elevated dusk view of Shibuya Crossing and Tokyo skyscrapers",
    description:
      "Experience the world's busiest pedestrian scramble and take in " +
      "360-degree twilight views from the open-air Shibuya Sky deck.",
    travelTip:
      "Reserve sunset observation deck tickets online at least two weeks " +
      "in advance because evening slots sell out quickly."
  },
  {
    id: "sensoji-asakusa",
    name: "Senso-ji Temple & Asakusa (Tokyo)",
    region: "Kanto",
    category: "Culture",
    tags: ["Temple", "History", "Snacks", "Tokyo"],
    estimatedCost: 1200,
    rating: 5,
    image: "images/sensoji.webp",
    imageAlt: "Giant red Kaminarimon lantern and five-story pagoda in Asakusa",
    description:
      "Pass under the giant red Kaminarimon lantern and browse traditional " +
      "craft and snack stalls along Nakamise Street.",
    travelTip:
      "Temple grounds stay illuminated after dusk with very few crowds, " +
      "making it ideal for a calm evening stroll."
  },
  {
    id: "arashiyama-bamboo",
    name: "Arashiyama Bamboo Grove (Kyoto)",
    region: "Kansai",
    category: "Nature",
    tags: ["Bamboo", "Forest", "River", "Kyoto"],
    estimatedCost: 1800,
    rating: 5,
    image: "images/arashiyama.webp",
    imageAlt: "Towering green bamboo stalks lining the Arashiyama walking path",
    description:
      "Stroll through towering green bamboo stalks, visit nearby Tenryu-ji " +
      "zen garden, and cross scenic Togetsukyo Bridge.",
    travelTip:
      "Take the JR Sagano Line early in the morning and combine the grove " +
      "with a walk along the Katsura River."
  },
  {
    id: "sapporo-ramen",
    name: "Sapporo Miso Ramen & Odori Park (Hokkaido)",
    region: "Hokkaido",
    category: "Food",
    tags: ["Ramen", "Miso", "Park", "Sapporo"],
    estimatedCost: 2200,
    rating: 4,
    image: "images/sapporo-ramen.webp",
    imageAlt: "Steaming bowl of Sapporo miso ramen topped with corn and butter",
    description:
      "Warm up with rich Hokkaido miso ramen topped with sweet corn and " +
      "local butter after strolling through central Odori Park.",
    travelTip:
      "Visit Ramen Yokocho in Susukino slightly before 6:00 PM to avoid " +
      "long counter lines during dinner rush."
  },
  {
    id: "shirakawago",
    name: "Shirakawa-go Historic Village (Gifu)",
    region: "Chubu",
    category: "Culture",
    tags: ["UNESCO", "Village", "Alps", "Architecture"],
    estimatedCost: 3500,
    rating: 5,
    image: "images/shirakawago.webp",
    imageAlt: "Traditional thatched-roof farmhouses in Shirakawa-go valley",
    description:
      "Explore UNESCO-listed thatched-roof gassho-zukuri farmhouses " +
      "nestled inside a peaceful mountain valley in the Japanese Alps.",
    travelTip:
      "Walk up to the Shiroyama Observatory for the classic postcard view " +
      "of the entire thatched-roof village."
  },
  {
    id: "otaru-canal",
    name: "Otaru Canal & Glassworks (Hokkaido)",
    region: "Hokkaido",
    category: "City",
    tags: ["Canal", "Seafood", "Twilight", "Hokkaido"],
    estimatedCost: 2800,
    rating: 4,
    image: "images/otaru-canal.webp",
    imageAlt: "Historic stone warehouses and glowing lamps along Otaru Canal",
    description:
      "Wander past restored stone warehouses, hand-blown glass studios, " +
      "and gas-lit canal bridges just 35 minutes from Sapporo.",
    travelTip:
      "Take a late-afternoon JR rapid train so you can explore Sakaimachi " +
      "Street shops and stay for the twilight canal illumination."
  }
];

const STORAGE_KEY = "japantrip_itinerary_v1";

const DEFAULT_ITINERARY = [
  {
    stopId: "sample-1",
    destId: "fushimi-inari",
    name: "Fushimi Inari Shrine (Kyoto)",
    day: 1,
    category: "Culture",
    cost: 1500,
    image: "images/fushimi-inari.webp"
  },
  {
    stopId: "sample-2",
    destId: "mount-fuji",
    name: "Mount Fuji & Kawaguchiko (Yamanashi)",
    day: 2,
    category: "Nature",
    cost: 4000,
    image: "images/mount-fuji.webp"
  },
  {
    stopId: "sample-3",
    destId: "dotonbori",
    name: "Dotonbori Street Food (Osaka)",
    day: 3,
    category: "Food",
    cost: 3000,
    image: "images/dotonbori.webp"
  }
];

function formatYen(amount) {
  return "¥" + Number(amount).toLocaleString("en-US");
}

function getSavedItinerary() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_ITINERARY.map((item) => ({ ...item }));
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (err) {
    // Fallback to default itinerary if storage is unavailable
  }
  return DEFAULT_ITINERARY.map((item) => ({ ...item }));
}

function saveItinerary(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

function initNavMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("primary-nav");

  if (!menuBtn || !nav) {
    return;
  }

  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.classList.toggle("change", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}
