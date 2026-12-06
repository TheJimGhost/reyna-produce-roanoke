import type { ImageMetadata } from "astro";

import exteriorStorefront from "../assets/shop/exterior-storefront.jpg";
import interiorProducePinatas from "../assets/shop/interior-produce-pinatas.jpg";
import panaderiaBakeryCase from "../assets/shop/panaderia-bakery-case.jpg";
import groceryAisleHats from "../assets/shop/grocery-aisle-hats.jpg";
import freshTomatillosPeppers from "../assets/shop/fresh-tomatillos-peppers.jpg";
import spicesHerbsWall from "../assets/shop/spices-herbs-wall.jpg";
import bulkDriedChiles from "../assets/shop/bulk-dried-chiles.jpg";
import tropicalFruitAisle from "../assets/shop/tropical-fruit-aisle.jpg";
import freshNopales from "../assets/shop/fresh-nopales.jpg";
import roadsideSign from "../assets/shop/roadside-sign.jpg";

export const SHOP_IMAGES = {
  exteriorStorefront,
  interiorProducePinatas,
  panaderiaBakeryCase,
  groceryAisleHats,
  freshTomatillosPeppers,
  spicesHerbsWall,
  bulkDriedChiles,
  tropicalFruitAisle,
  freshNopales,
  roadsideSign,
};

export const BUSINESS = {
  name: "Reyna Produce",
  subtitle: "Frutas y Verduras · Mercado Latino",
  tagline: "Fresh Seasonal Produce & Authentic Latin Groceries",
  category: "Produce & Latin Market",
  phoneDisplay: "(336) 682-7089",
  phoneHref: "tel:+13366827089",
  phoneE164: "+13366827089",
  street: "5324 Williamson Rd",
  city: "Roanoke",
  state: "VA",
  zip: "24012",
  fullAddress: "5324 Williamson Rd, Roanoke, VA 24012",
  plusCode: "82FW+57 Roanoke, Virginia",
  lat: 37.3229,
  lng: -79.9543,
  rating: "4.7",
  reviewCount: 170,
  ratingBreakdown: [
    { stars: 5, count: 128, pct: 75 },
    { stars: 4, count: 35, pct: 21 },
    { stars: 3, count: 4, pct: 2 },
    { stars: 2, count: 0, pct: 0 },
    { stars: 1, count: 3, pct: 2 },
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Reyna+Produce+5324+Williamson+Rd+Roanoke+VA+24012",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=5324+Williamson+Rd,+Roanoke,+VA+24012",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9608%2C37.3192%2C-79.9478%2C37.3266&layer=mapnik&marker=37.3229%2C-79.9543",
};

export interface HoursRow {
  dayIndex: number;
  i18nKey: string;
  label: string;
  hours: string;
  i18nHoursKey?: string;
}

export const HOURS_ROWS: HoursRow[] = [
  { dayIndex: 1, i18nKey: "dayMon", label: "Monday", hours: "12:00 PM – 12:00 AM" },
  { dayIndex: 2, i18nKey: "dayTue", label: "Tuesday", hours: "12:00 – 7:00 AM, 9:00 AM – 9:00 PM" },
  { dayIndex: 3, i18nKey: "dayWed", label: "Wednesday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 4, i18nKey: "dayThu", label: "Thursday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 5, i18nKey: "dayFri", label: "Friday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 6, i18nKey: "daySat", label: "Saturday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 0, i18nKey: "daySun", label: "Sunday", hours: "9:00 AM – 7:00 PM" },
];

export interface MarketAisle {
  id: string;
  category: string;
  deptValue: string;
  tagKey: string;
  tagDefault: string;
  titleKey: string;
  titleDefault: string;
  descKey: string;
  descDefault: string;
  highlightsKey: string;
  highlightsDefault: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const MARKET_AISLES: MarketAisle[] = [
  {
    id: "fresh-produce",
    category: "produce",
    deptValue: "Fresh Produce",
    tagKey: "tagProduce",
    tagDefault: "Daily Harvest",
    titleKey: "aisle1Title",
    titleDefault: "Fresh Seasonal Produce",
    descKey: "aisle1Desc",
    descDefault:
      "Wooden market crates overflowing with in-season fruits and vegetables: tomatillos, Roma tomatoes, sweet potatoes, bananas, cantaloupe, plums, mangoes, pineapples, cucumbers, and farm-fresh eggs.",
    highlightsKey: "aisle1Meta",
    highlightsDefault: "4 Varieties of Tuna (Cactus Fruit) · Whole & Chopped Nopales",
    image: tropicalFruitAisle,
    imageAlt: "Long interior fruit produce aisle at Reyna Produce with wooden crates of apples, plums, mangoes, and pineapples",
  },
  {
    id: "chiles-herbs",
    category: "chiles",
    deptValue: "Chili Peppers & Herbs",
    tagKey: "tagChiles",
    tagDefault: "Bulk & Fresh",
    titleKey: "aisle2Title",
    titleDefault: "Chili Peppers & Herbs",
    descKey: "aisle2Desc",
    descDefault:
      "Fresh poblanos and serranos right beside bulk wooden bins of dried Mexican chiles and a full pegboard wall of authentic dried spices, aromatic herbs, and traditional seasonings.",
    highlightsKey: "aisle2Meta",
    highlightsDefault: "Bulk Dried Chiles · Poblanos & Serranos · Mexican Spice Wall",
    image: bulkDriedChiles,
    imageAlt: "Bulk wooden bins of dried chili peppers beneath shelves of jarred Latin pantry items at Reyna Produce",
  },
  {
    id: "latin-pantry",
    category: "pantry",
    deptValue: "Latin Pantry & Groceries",
    tagKey: "tagPantry",
    tagDefault: "Authentic Staples",
    titleKey: "aisle3Title",
    titleDefault: "Latin Pantry & Groceries",
    descKey: "aisle3Desc",
    descDefault:
      "Everything you need for authentic Mexican home cooking at fair everyday prices: tortillas, refrigerated dairy, jarred salsas, canned Latin staples, cold beverages, tamale pots, piñatas, and straw hats.",
    highlightsKey: "aisle3Meta",
    highlightsDefault: "Tortillas & Crema · Salsas & Beverages · Piñatas & Cookware",
    image: groceryAisleHats,
    imageAlt: "Reyna Produce grocery aisle stocked with canned Latin foods, beverages, woven straw hats, and produce tables",
  },
  {
    id: "bulk-station",
    category: "pantry produce",
    deptValue: "Bulk Beans & Tamarind Station",
    tagKey: "tagBulk",
    tagDefault: "Roanoke Favorite",
    titleKey: "aisle4Title",
    titleDefault: "Self-Serve Bean & Tamarind Station",
    descKey: "aisle4Desc",
    descDefault:
      "Scoop exactly what your kitchen needs from our signature self-serving dried bean and whole tamarind station—praised by Roanoke regulars for freshness, variety, and low prices.",
    highlightsKey: "aisle4Meta",
    highlightsDefault: "Self-Serve Dried Beans · Whole Tamarind Pods · Family Pricing",
    image: spicesHerbsWall,
    imageAlt: "Interior pegboard wall display stocked with packaged Mexican dried spices, herbs, chiles, and seasonings",
  },
  {
    id: "panaderia",
    category: "pantry",
    deptValue: "Panadería & Bakery",
    tagKey: "tagBakery",
    tagDefault: "Pan Dulce & Dairy",
    titleKey: "aisle5Title",
    titleDefault: "Panadería & Fresh Tortillas",
    descKey: "aisle5Desc",
    descDefault:
      "Browse glass bakery cases lined with traditional Mexican pan dulce right next to chilled coolers of fresh tortillas, crema, and everyday family essentials.",
    highlightsKey: "aisle5Meta",
    highlightsDefault: "Glass Panadería Cases · Mexican Pan Dulce · Tortilla Cooler",
    image: panaderiaBakeryCase,
    imageAlt: "Glass Mexican bakery panadería cases filled with pan dulce beside a refrigerated tortilla and dairy cooler",
  },
  {
    id: "taqueria-spotlight",
    category: "taqueria",
    deptValue: "Taco Riendo & Elotes Reyna",
    tagKey: "tagTaqueria",
    tagDefault: "On-Site Food",
    titleKey: "aisle6Title",
    titleDefault: "Taco Riendo & Elotes Reyna",
    descKey: "aisle6Desc",
    descDefault:
      "Grab authentic tacos and sopes right outside at the attached Taco Riendo Taqueria trailer and enjoy sweet treats or elotes from Elotes Reyna at our covered porch booth seating.",
    highlightsKey: "aisle6Meta",
    highlightsDefault: "Tacos & Sopes · Attached Food Trailer · Covered Porch Seating",
    image: exteriorStorefront,
    imageAlt: "Reyna Produce exterior storefront with covered wooden porch, outdoor booth seating, and red Taco Riendo food trailer",
  },
];

export interface GalleryPhoto {
  id: string;
  category: "produce" | "chiles" | "pantry" | "storefront";
  image: ImageMetadata;
  alt: string;
  labelKey: string;
  labelDefault: string;
  caption: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "storefront",
    category: "storefront",
    image: exteriorStorefront,
    alt: "Reyna Produce storefront on Williamson Road with covered wooden porch and red Taco Riendo trailer",
    labelKey: "galCapStorefront",
    labelDefault: "Storefront & Taco Riendo",
    caption: "Reyna Produce at 5324 Williamson Rd with covered porch seating and Taco Riendo Taqueria",
  },
  {
    id: "panaderia",
    category: "pantry",
    image: panaderiaBakeryCase,
    alt: "Glass Mexican bakery cases filled with pan dulce next to refrigerated dairy and tortillas",
    labelKey: "galCapBakery",
    labelDefault: "Panadería & Tortilla Cooler",
    caption: "Traditional pan dulce in glass panadería cases beside chilled tortillas and dairy",
  },
  {
    id: "bulk-chiles",
    category: "chiles",
    image: bulkDriedChiles,
    alt: "Bulk wooden bins of dried chili peppers beneath shelves of Latin pantry items",
    labelKey: "galCapBulkChiles",
    labelDefault: "Bulk Dried Chiles",
    caption: "Bulk wooden display bins of dried Mexican chili peppers for authentic salsas and moles",
  },
  {
    id: "tomatillos-peppers",
    category: "produce",
    image: freshTomatillosPeppers,
    alt: "Wooden bins filled with fresh tomatillos, poblano peppers, serrano peppers, and Roma tomatoes",
    labelKey: "galCapTomatillos",
    labelDefault: "Tomatillos & Fresh Peppers",
    caption: "Fresh tomatillos, poblano peppers, serranos, and Roma tomatoes in wooden produce bins",
  },
  {
    id: "nopales",
    category: "produce",
    image: freshNopales,
    alt: "Fresh green nopales cactus paddles and bagged chopped nopales in refrigerated case",
    labelKey: "galCapNopales",
    labelDefault: "Fresh Nopales",
    caption: "Fresh whole green nopales (cactus paddles) and ready-to-cook chopped nopales",
  },
  {
    id: "spices-wall",
    category: "chiles",
    image: spicesHerbsWall,
    alt: "Wall display of packaged Mexican dried spices, herbs, chiles, and seasonings",
    labelKey: "galCapSpices",
    labelDefault: "Spices & Dried Herbs",
    caption: "Wall-to-wall Mexican dried spices, herbs, whole chiles, and traditional seasonings",
  },
  {
    id: "produce-pinatas",
    category: "produce",
    image: interiorProducePinatas,
    alt: "Wooden produce shelves with onions, sweet potatoes, citrus, drinks, and colorful piñatas overhead",
    labelKey: "galCapPinatas",
    labelDefault: "Produce Aisles & Piñatas",
    caption: "Sweet potatoes, onions, citrus, cold drinks, and festive piñatas overhead",
  },
  {
    id: "fruit-aisle",
    category: "produce",
    image: tropicalFruitAisle,
    alt: "Interior fruit produce aisle with crates of apples, plums, mangoes, and pineapples",
    labelKey: "galCapFruitAisle",
    labelDefault: "Seasonal & Tropical Fruit",
    caption: "Crates of seasonal and tropical fruits including mangoes, pineapples, apples, and plums",
  },
  {
    id: "grocery-aisle",
    category: "pantry",
    image: groceryAisleHats,
    alt: "Latin grocery aisle with canned goods, beverages, straw hats, and produce tables",
    labelKey: "galCapGrocery",
    labelDefault: "Latin Pantry Aisles",
    caption: "Packaged Latin groceries, beverages, woven straw hats, and central produce tables",
  },
  {
    id: "roadside-sign",
    category: "storefront",
    image: roadsideSign,
    alt: "Roadside pole sign reading Reyna Produce Frutas Y Verduras, Elotes Reyna, and Taco Riendo",
    labelKey: "galCapSign",
    labelDefault: "Williamson Rd Roadside Sign",
    caption: "Look for our red-and-black roadside sign for Reyna Produce, Elotes Reyna, and Taco Riendo",
  },
];

export interface ReviewItem {
  author: string;
  rating: number;
  text: string;
  badgeKey: string;
  badgeDefault: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    author: "JCRA",
    rating: 5,
    text: "Charming market with a speciality in produce. This is the only place in Roanoke were you can find 4 different varieties of tuna (edible cactus flower) and so many different fruits and vegetables at outstanding prices. I also specifically love their self-serving bean and tamarind station. Definitely a must, the employees are super nice and there is a charming dessert truck just right outside, will absolutely recommend! 10/10",
    badgeKey: "revBadge1",
    badgeDefault: "4 Varieties of Tuna & Bulk Station",
  },
  {
    author: "Panza Leyenda",
    rating: 5,
    text: "The best!!! I love this place, a friend of mine from work took me here, they have mostly everything I need for my grocery needs at a low price, and serve great tacos and sopés at the Taco Riendo truck which is attached to the building. Family operated business, very friendly service. I get just about everything here but meat.",
    badgeKey: "revBadge2",
    badgeDefault: "Taco Riendo & Everyday Groceries",
  },
  {
    author: "Diane Ribble",
    rating: 5,
    text: "It’s always great! Friendly helpful staff...they will help if you don’t speak Spanish, which I don’t. love to go there for produce and fresh eggs!",
    badgeKey: "revBadge3",
    badgeDefault: "Bilingual Help & Fresh Eggs",
  },
  {
    author: "Dolores Farmer",
    rating: 5,
    text: "Fabulous Mexican grocery with authentic produce and products that are fresh and well-priced. Friendly and helpful staff who welcomed me and answered all my questions.",
    badgeKey: "revBadge4",
    badgeDefault: "Authentic & Well-Priced",
  },
  {
    author: "Mary Dolan",
    rating: 5,
    text: "Great produce and more store. Cantaloupe, tortillas, cucumbers, plums, bananas, sweet potatoes and more. Every item I purchased was excellent. I will be back next week.",
    badgeKey: "revBadge5",
    badgeDefault: "Weekly Produce Shopper",
  },
  {
    author: "Carina Juarez",
    rating: 5,
    text: "I have been a customer for a few years and have always had good experiences. There vegetables and fruits are in season. Prices are low and you can always find what you need for those authentic Mexican dishes. The staff is great and you always get greeted with a positive attitude.",
    badgeKey: "revBadge6",
    badgeDefault: "Longtime Regular",
  },
];

export const VERIFIED_AMENITIES = [
  { key: "amLatino", label: "Latino-Owned Small Business" },
  { key: "amSnap", label: "Accepts SNAP / EBT" },
  { key: "amCards", label: "Credit, Debit & NFC Tap-to-Pay" },
  { key: "amAccess", label: "Wheelchair Accessible Entrance & Parking" },
  { key: "amQuick", label: "Quick In-Store Shopping" },
  { key: "amBilingual", label: "Friendly English & Español Staff" },
];
