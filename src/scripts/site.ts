/* ==========================================================================
   Reyna Produce — Interactive Behavior & EN/ES Bilingual Support
   5324 Williamson Rd, Roanoke, VA 24012 · (336) 682-7089
   ========================================================================== */

type Lang = "en" | "es";

interface I18nDict {
  [key: string]: string | ((timeStr: string) => string);
  statusOpen: (closeStr: string) => string;
  statusClosedToday: (openStr: string) => string;
  statusClosedNext: (openStr: string) => string;
  errName: string;
}

const MARKET_PHONE_E164 = "+13366827089";

// Verified GBP Hours in Roanoke (America/New_York) — supports multiple ranges per day
// 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
const HOURS: Record<number, [number, number][]> = {
  0: [[9 * 60, 19 * 60]], // Sun: 9 AM – 7 PM
  1: [[12 * 60, 24 * 60]], // Mon: 12 PM – 12 AM
  2: [
    [0, 7 * 60], // Tue early: 12 AM – 7 AM
    [9 * 60, 21 * 60], // Tue main: 9 AM – 9 PM
  ],
  3: [[9 * 60, 21 * 60]], // Wed: 9 AM – 9 PM
  4: [[9 * 60, 21 * 60]], // Thu: 9 AM – 9 PM
  5: [[9 * 60, 21 * 60]], // Fri: 9 AM – 9 PM
  6: [[9 * 60, 21 * 60]], // Sat: 9 AM – 9 PM
};

const I18N: Record<Lang, I18nDict> = {
  en: {
    skip: "Skip to main content",
    brandSub: "Frutas y Verduras · Williamson Rd",
    navAisles: "Market Aisles",
    navTaqueria: "Taquería",
    navStory: "Our Market",
    navGallery: "Gallery",
    navReviews: "Reviews",
    navVisit: "Visit",
    askMarket: "Ask the Market",
    heroWelcome: "Bienvenidos · Roanoke’s Family-Operated Latin Produce Market",
    heroTitle: "Fresh Seasonal Produce.<br /><em>Authentic Latin Roots.</em>",
    heroLead:
      "Crisp seasonal fruits and vegetables, 4 varieties of cactus tuna, fresh green nopales, bulk dried chiles, a self-serve bean & tamarind station, pan dulce, and hot tacos right outside at Taco Riendo.",
    exploreAisles: "Explore Market Aisles",
    getDirections: "Get Directions",
    heroTopBadge: "SNAP / EBT · Cards · Tap-to-Pay",
    heroRatingMeta: "170 Verified Google Reviews",
    heroDirectionsLink: "5324 Williamson Rd, Roanoke, VA 24012",
    proof1Key: "Roanoke Favorite",
    proof1Val: "4.7★ Rating · 170 Google Reviews",
    proof2Key: "Specialty Harvest",
    proof2Val: "4 Varieties of Tuna, Nopales & Fresh Eggs",
    proof3Key: "On-Site Taquería",
    proof3Val: "Taco Riendo Tacos & Sopes · Elotes Reyna",
    proof4Key: "Welcoming Shopping",
    proof4Val: "Bilingual Staff · SNAP/EBT & Cards",
    aislesEyebrow: "Inside the Market",
    aislesTitle: "Explore Our Market Aisles",
    aislesIntro:
      "Stocked fresh every day at honest neighborhood prices—whether you are cooking an authentic Mexican family dinner or picking up ripe tropical fruit on Williamson Road.",
    tabAll: "All Aisles",
    tabProduce: "Fresh Produce",
    tabChiles: "Chiles & Herbs",
    tabPantry: "Pantry & Bakery",
    tabTaqueria: "Taquería",
    tagProduce: "Daily Harvest",
    aisle1Title: "Fresh Seasonal Produce",
    aisle1Desc:
      "Wooden market crates overflowing with in-season fruits and vegetables: tomatillos, Roma tomatoes, sweet potatoes, bananas, cantaloupe, plums, mangoes, pineapples, cucumbers, and farm-fresh eggs.",
    aisle1Meta: "4 Varieties of Tuna (Cactus Fruit) · Whole & Chopped Nopales",
    tagChiles: "Bulk & Fresh",
    aisle2Title: "Chili Peppers & Herbs",
    aisle2Desc:
      "Fresh poblanos and serranos right beside bulk wooden bins of dried Mexican chiles and a full pegboard wall of authentic dried spices, aromatic herbs, and traditional seasonings.",
    aisle2Meta: "Bulk Dried Chiles · Poblanos & Serranos · Mexican Spice Wall",
    tagPantry: "Authentic Staples",
    aisle3Title: "Latin Pantry & Groceries",
    aisle3Desc:
      "Everything you need for authentic Mexican home cooking at fair everyday prices: tortillas, refrigerated dairy, jarred salsas, canned Latin staples, cold beverages, tamale pots, piñatas, and straw hats.",
    aisle3Meta: "Tortillas & Crema · Salsas & Beverages · Piñatas & Cookware",
    tagBulk: "Roanoke Favorite",
    aisle4Title: "Self-Serve Bean & Tamarind Station",
    aisle4Desc:
      "Scoop exactly what your kitchen needs from our signature self-serving dried bean and whole tamarind station—praised by Roanoke regulars for freshness, variety, and low prices.",
    aisle4Meta: "Self-Serve Dried Beans · Whole Tamarind Pods · Family Pricing",
    tagBakery: "Pan Dulce & Dairy",
    aisle5Title: "Panadería & Fresh Tortillas",
    aisle5Desc:
      "Browse glass bakery cases lined with traditional Mexican pan dulce right next to chilled coolers of fresh tortillas, crema, and everyday family essentials.",
    aisle5Meta: "Glass Panadería Cases · Mexican Pan Dulce · Tortilla Cooler",
    tagTaqueria: "On-Site Food",
    aisle6Title: "Taco Riendo & Elotes Reyna",
    aisle6Desc:
      "Grab authentic tacos and sopes right outside at the attached Taco Riendo Taqueria trailer and enjoy sweet treats or elotes from Elotes Reyna at our covered porch booth seating.",
    aisle6Meta: "Tacos & Sopes · Attached Food Trailer · Covered Porch Seating",
    askAisleBtn: "Check Today’s Availability →",
    calloutTitle: "Looking for a specific seasonal fruit, chile, or bulk ingredient?",
    calloutSub:
      "Call our friendly bilingual staff at (336) 682-7089 or send a quick text inquiry before stopping by 5324 Williamson Rd.",
    taqEyebrow: "In-Store & Patio Spotlight",
    taqTitle: "Shop Fresh Inside. Eat Hot Outside at Taco Riendo & Elotes Reyna.",
    taqLead:
      "A trip to Reyna Produce is a full Roanoke food experience. Step out onto our covered wooden porch right alongside the market to order freshly made tacos and sopes from the attached Taco Riendo Taqueria trailer, or grab a sweet treat and street-style corn from Elotes Reyna.",
    taqPill1: "Attached Taco Riendo Trailer",
    taqPill2: "Authentic Tacos & Sopes",
    taqPill3: "Elotes Reyna & Desserts",
    taqPill4: "Covered Porch Booth Seating",
    taqCard1Title: "Taco Riendo Taqueria",
    taqCard1Desc:
      "Co-located right at Reyna Produce (Floor 1 & attached red food trailer), loved by regulars for generous tacos and crisp, hot sopes.",
    taqCard2Title: "Pan Dulce & Elotes",
    taqCard2Desc:
      "Pair your market run with fresh Mexican pan dulce from our glass bakery cases inside and elotes or desserts right outside.",
    taqCta: "Directions to 5324 Williamson Rd",
    storyEyebrow: "Family-Operated Hospitality",
    storyTitle: "Clean Aisles, Fair Prices & Friendly Bilingual Help",
    storyLead1:
      "Led with respect by Don Clemente and his warm, welcoming team, Reyna Produce has earned the trust of Roanoke families for years. Shoppers consistently highlight our clean wooden produce bins, low everyday prices, and hard-to-find specialties like four varieties of cactus tuna.",
    storyLead2:
      "First time cooking with nopales or dried Mexican chiles? Don’t speak Spanish? Our staff is always happy to greet you with a smile, explain ingredients in English or Español, and help you pick the ripest produce.",
    storyQuote:
      "“Fresh produce, clean place, I really recommend this place, Don Clemente is a very respectful person and so are all of his employees.”",
    storyQuoteAuthor: "— Alma Rosas · Verified Google Review",
    amLatino: "Latino-Owned Small Business",
    amSnap: "Accepts SNAP / EBT",
    amCards: "Credit, Debit & NFC Tap-to-Pay",
    amAccess: "Wheelchair Accessible Entrance & Parking",
    amQuick: "Quick In-Store Shopping (No Delivery)",
    amBilingual: "Friendly English & Español Staff",
    galEyebrow: "Real Market Photos",
    galTitle: "Walk Through Reyna Produce",
    galAll: "All Photos",
    galProduce: "Fresh Produce",
    galChiles: "Chiles & Spices",
    galPantry: "Pantry & Bakery",
    galStorefront: "Storefront",
    galCapStorefront: "Storefront & Taco Riendo",
    galCapTomatillos: "Tomatillos & Fresh Peppers",
    galCapBulkChiles: "Bulk Dried Chiles",
    galCapBakery: "Panadería & Tortilla Cooler",
    galCapNopales: "Fresh Nopales",
    galCapSpices: "Spices & Dried Herbs",
    galCapPinatas: "Produce Aisles & Piñatas",
    galCapFruitAisle: "Seasonal & Tropical Fruit",
    galCapGrocery: "Latin Pantry Aisles",
    galCapSign: "Williamson Rd Roadside Sign",
    revEyebrow: "Verified Google Reviews",
    revTitle: "Loved by 170+ Roanoke Shoppers",
    revCountMeta: "Based on 170 Google Reviews",
    readAllReviews: "Read All Reviews on Google Maps →",
    revBadge1: "4 Varieties of Tuna & Bulk Station",
    revBadge2: "Taco Riendo & Everyday Groceries",
    revBadge3: "Bilingual Help & Fresh Eggs",
    revBadge4: "Authentic & Well-Priced",
    revBadge5: "Weekly Produce Shopper",
    revBadge6: "Longtime Regular",
    revVerified: "Google Review",
    visitEyebrow: "Location & Hours",
    visitTitle: "Visit Us on Williamson Road",
    visitIntro:
      "Convenient in-store shopping with accessible on-site parking right off Williamson Road in Roanoke. Open 7 days a week.",
    addressHeading: "Market Address",
    parkingNote:
      "Free wheelchair-accessible parking lot · Onsite shopping (no delivery) · Plus Code 82FW+57",
    phoneHeading: "Call the Market",
    paymentNote: "SNAP/EBT, Credit & Debit Cards, NFC Mobile Payments accepted.",
    hoursHeading: "Hours of Operation",
    dayMon: "Monday",
    dayTue: "Tuesday",
    dayWed: "Wednesday",
    dayThu: "Thursday",
    dayFri: "Friday",
    daySat: "Saturday",
    daySun: "Sunday",
    mapCardTitle: "Look for the Red Reyna Produce, Elotes Reyna & Taco Riendo Sign",
    mapCardSub:
      "Easy pull-in parking directly off Williamson Rd with covered porch seating right out front.",
    footerDesc:
      "Family-operated produce market and authentic Latin grocery in Roanoke, VA. Fresh seasonal fruits and vegetables, bulk dried chiles, self-serve beans & tamarind, pan dulce, and attached Taco Riendo Taqueria.",
    footerQuickLinks: "Market Guide",
    footerContact: "Visit & Contact",
    stickyCall: "Call",
    stickyMap: "Directions",
    stickyAsk: "Ask Market",
    modalEyebrow: "Reyna Produce · 5324 Williamson Rd",
    modalTitle: "Ask About Today’s Produce",
    modalSub:
      "Looking for fresh nopales, cactus tuna, bulk dried chiles, or tortillas? Send a quick pre-filled text or call us directly at (336) 682-7089.",
    lblDept: "Market Department",
    lblItem: "What are you looking for?",
    lblName: "Your Name",
    prepareInquiry: "Prepare Market Message",
    confirmTitle: "Message Ready to Send",
    confirmSub:
      "Tap below to send your pre-filled text to Reyna Produce, or call our team directly.",
    sendSms: "Text (336) 682-7089",
    callDirect: "Call (336) 682-7089",
    editInquiry: "Edit Message",
    errName: "Please enter your name before sending your message.",
    statusOpen: (closeStr) => `Open Now · Closes ${closeStr}`,
    statusClosedToday: (openStr) => `Closed · Opens Today at ${openStr}`,
    statusClosedNext: (openStr) => `Closed · Opens Tomorrow at ${openStr}`,
  },
  es: {
    skip: "Saltar al contenido principal",
    brandSub: "Frutas y Verduras · Williamson Rd",
    navAisles: "Pasillos",
    navTaqueria: "Taquería",
    navStory: "Nuestro Mercado",
    navGallery: "Galería",
    navReviews: "Reseñas",
    navVisit: "Visítanos",
    askMarket: "Consultar Mercado",
    heroWelcome: "Bienvenidos · Mercado Latino Familiar en Roanoke",
    heroTitle: "Frutas y Verduras Frescas.<br /><em>Sabor Latino Auténtico.</em>",
    heroLead:
      "Frutas y verduras de temporada, 4 variedades de tuna, nopales frescos, chiles secos a granel, estación de frijoles y tamarindo, pan dulce y tacos recién hechos afuera en Taco Riendo.",
    exploreAisles: "Explorar Pasillos",
    getDirections: "Cómo Llegar",
    heroTopBadge: "Aceptamos SNAP / EBT · Tarjetas · Pago Móvil",
    heroRatingMeta: "170 Reseñas Verificadas en Google",
    heroDirectionsLink: "5324 Williamson Rd, Roanoke, VA 24012",
    proof1Key: "Favorito en Roanoke",
    proof1Val: "4.7★ Calificación · 170 Reseñas en Google",
    proof2Key: "Cosecha Especial",
    proof2Val: "4 Variedades de Tuna, Nopales y Huevos Frescos",
    proof3Key: "Taquería en Sitio",
    proof3Val: "Tacos y Sopes en Taco Riendo · Elotes Reyna",
    proof4Key: "Atención Amable",
    proof4Val: "Personal Bilingüe · SNAP/EBT y Tarjetas",
    aislesEyebrow: "Dentro del Mercado",
    aislesTitle: "Explora Nuestros Pasillos",
    aislesIntro:
      "Surtido fresco todos los días a precios justos de vecindario, ya sea para preparar auténtica comida mexicana en casa o llevar fruta madura de temporada en Williamson Road.",
    tabAll: "Todos",
    tabProduce: "Frutas y Verduras",
    tabChiles: "Chiles y Especias",
    tabPantry: "Abarrotes y Panadería",
    tabTaqueria: "Taquería",
    tagProduce: "Cosecha Diaria",
    aisle1Title: "Frutas y Verduras Frescas",
    aisle1Desc:
      "Cajas de madera llenas de frutas y verduras de temporada: tomatillos, jitomate Roma, camotes, plátanos, melón, ciruelas, mangos, piñas, pepinos y huevos frescos.",
    aisle1Meta: "4 Variedades de Tuna · Nopales Enteros y Picados",
    tagChiles: "A Granel y Frescos",
    aisle2Title: "Chiles, Hierbas y Especias",
    aisle2Desc:
      "Chiles poblanos y serranos frescos junto a depósitos de madera con chiles secos a granel y una pared completa de especias, hierbas aromáticas y condimentos mexicanos.",
    aisle2Meta: "Chiles Secos a Granel · Poblanos y Serranos · Pared de Especias",
    tagPantry: "Abarrotes Auténticos",
    aisle3Title: "Despensa y Abarrotes Latinos",
    aisle3Desc:
      "Todo lo necesario para cocinar platillos mexicanos auténticos a precios accesibles: tortillas, lácteos, salsas, enlatados, bebidas, ollas tamaleras, piñatas y sombreros.",
    aisle3Meta: "Tortillas y Crema · Salsas y Bebidas · Piñatas y Ollas",
    tagBulk: "Favorito Local",
    aisle4Title: "Estación de Frijoles y Tamarindo",
    aisle4Desc:
      "Sírvete exactamente la cantidad que necesitas en nuestra estación de frijoles secos y tamarindo entero, reconocida por clientes de Roanoke por su frescura y buen precio.",
    aisle4Meta: "Frijoles Secos a Granel · Tamarindo Entero · Precios Familiares",
    tagBakery: "Pan Dulce y Lácteos",
    aisle5Title: "Panadería y Tortillas Frescas",
    aisle5Desc:
      "Vitrinas llenas de pan dulce mexicano tradicional junto a refrigeradores de tortillas frescas, crema, quesos y básicos para el hogar.",
    aisle5Meta: "Vitrinas de Panadería · Pan Dulce Mexicano · Refrigerador de Tortillas",
    tagTaqueria: "Comida en Sitio",
    aisle6Title: "Taco Riendo y Elotes Reyna",
    aisle6Desc:
      "Disfruta tacos y sopes auténticos afuera en el remolque adjunto de Taco Riendo Taqueria y antojitos de Elotes Reyna en nuestras mesas bajo el porche techado.",
    aisle6Meta: "Tacos y Sopes · Remolque Adjunto · Mesas Techadas",
    askAisleBtn: "Consultar Disponibilidad Hoy →",
    calloutTitle: "¿Buscas alguna fruta de temporada, chile seco o ingrediente especial?",
    calloutSub:
      "Llama a nuestro equipo bilingüe al (336) 682-7089 o envía un mensaje rápido antes de pasar por 5324 Williamson Rd.",
    taqEyebrow: "Destacado en Sitio",
    taqTitle: "Compra Fresco Adentro. Come Caliente Afuera en Taco Riendo y Elotes Reyna.",
    taqLead:
      "Visitar Reyna Produce es toda una experiencia culinaria en Roanoke. Sal al porche techado junto al mercado para pedir tacos y sopes recién hechos en el remolque rojo de Taco Riendo Taqueria, o un elote y postre en Elotes Reyna.",
    taqPill1: "Remolque Taco Riendo Adjunto",
    taqPill2: "Tacos y Sopes Auténticos",
    taqPill3: "Elotes Reyna y Postres",
    taqPill4: "Mesas en Porche Techado",
    taqCard1Title: "Taco Riendo Taqueria",
    taqCard1Desc:
      "Ubicado junto a Reyna Produce (Piso 1 y remolque rojo adjunto), recomendado por clientes por sus deliciosos tacos y sopes.",
    taqCard2Title: "Pan Dulce y Elotes",
    taqCard2Desc:
      "Acompaña tus compras con pan dulce fresco de nuestras vitrinas adentro y elotes o antojitos afuera.",
    taqCta: "Cómo Llegar a 5324 Williamson Rd",
    storyEyebrow: "Hospitalidad Familiar",
    storyTitle: "Pasillos Limpios, Precios Justos y Atención Bilingüe",
    storyLead1:
      "Atendido con respeto por Don Clemente y su amable equipo, Reyna Produce se ha ganado la confianza de las familias de Roanoke durante años. Los clientes destacan la limpieza del local, los precios bajos y especialidades difíciles de encontrar como 4 variedades de tuna.",
    storyLead2:
      "¿Es tu primera vez cocinando con nopales o chiles secos? Nuestro personal siempre te recibe con una sonrisa y te ayuda con gusto en Español o Inglés a elegir los mejores ingredientes.",
    storyQuote:
      "“Fresh produce, clean place, I really recommend this place, Don Clemente is a very respectful person and so are all of his employees.”",
    storyQuoteAuthor: "— Alma Rosas · Reseña Verificada en Google",
    amLatino: "Negocio Pequeño de Propiedad Latina",
    amSnap: "Aceptamos SNAP / EBT",
    amCards: "Tarjetas de Crédito, Débito y Pago NFC",
    amAccess: "Entrada y Estacionamiento Accesibles",
    amQuick: "Compras Rápidas en Tienda (Sin Envío)",
    amBilingual: "Personal Amable en Español e Inglés",
    galEyebrow: "Fotos Reales del Mercado",
    galTitle: "Recorre Reyna Produce",
    galAll: "Todas",
    galProduce: "Frutas y Verduras",
    galChiles: "Chiles y Especias",
    galPantry: "Abarrotes y Panadería",
    galStorefront: "Fachada",
    galCapStorefront: "Fachada y Taco Riendo",
    galCapTomatillos: "Tomatillos y Chiles Frescos",
    galCapBulkChiles: "Chiles Secos a Granel",
    galCapBakery: "Panadería y Tortillas",
    galCapNopales: "Nopales Frescos",
    galCapSpices: "Especias y Hierbas Secas",
    galCapPinatas: "Verduras y Piñatas",
    galCapFruitAisle: "Fruta Fresca y Tropical",
    galCapGrocery: "Pasillos de Abarrotes",
    galCapSign: "Letrero en Williamson Rd",
    revEyebrow: "Reseñas Verificadas en Google",
    revTitle: "Recomendado por Más de 170 Clientes",
    revCountMeta: "Basado en 170 Reseñas en Google",
    readAllReviews: "Ver Todas las Reseñas en Google Maps →",
    revBadge1: "4 Variedades de Tuna y Granel",
    revBadge2: "Taco Riendo y Abarrotes",
    revBadge3: "Atención Bilingüe y Huevos Frescos",
    revBadge4: "Auténtico y Buen Precio",
    revBadge5: "Cliente Semanal",
    revBadge6: "Cliente Frecuente",
    revVerified: "Reseña de Google",
    visitEyebrow: "Ubicación y Horario",
    visitTitle: "Visítanos en Williamson Road",
    visitIntro:
      "Compras cómodas en tienda con estacionamiento accesible directamente sobre Williamson Road en Roanoke. Abierto los 7 días.",
    addressHeading: "Dirección del Mercado",
    parkingNote:
      "Estacionamiento accesible gratis · Compras en tienda (sin envío) · Plus Code 82FW+57",
    phoneHeading: "Llama al Mercado",
    paymentNote: "Aceptamos SNAP/EBT, tarjetas de crédito/débito y pagos móviles NFC.",
    hoursHeading: "Horario de Atención",
    dayMon: "Lunes",
    dayTue: "Martes",
    dayWed: "Miércoles",
    dayThu: "Jueves",
    dayFri: "Viernes",
    daySat: "Sábado",
    daySun: "Domingo",
    mapCardTitle: "Busca el Letrero Rojo de Reyna Produce, Elotes Reyna y Taco Riendo",
    mapCardSub:
      "Estacionamiento cómodo frente a Williamson Rd con mesas techadas en la entrada.",
    footerDesc:
      "Mercado familiar de frutas, verduras y abarrotes latinos en Roanoke, VA. Frutas de temporada, chiles secos a granel, estación de frijoles y tamarindo, pan dulce y Taco Riendo Taqueria.",
    footerQuickLinks: "Guía del Mercado",
    footerContact: "Visítanos y Contacto",
    stickyCall: "Llamar",
    stickyMap: "Mapa",
    stickyAsk: "Consultar",
    modalEyebrow: "Reyna Produce · 5324 Williamson Rd",
    modalTitle: "Consulta Productos de Hoy",
    modalSub:
      "¿Buscas nopales frescos, tunas, chiles secos o tortillas? Prepara un mensaje de texto o llámanos directo al (336) 682-7089.",
    lblDept: "Departamento",
    lblItem: "¿Qué producto buscas?",
    lblName: "Tu Nombre",
    prepareInquiry: "Preparar Mensaje",
    confirmTitle: "Mensaje Listo para Enviar",
    confirmSub:
      "Toca abajo para enviar tu texto a Reyna Produce o llama directamente a la tienda.",
    sendSms: "Enviar Texto al (336) 682-7089",
    callDirect: "Llamar al (336) 682-7089",
    editInquiry: "Editar Mensaje",
    errName: "Por favor escribe tu nombre antes de continuar.",
    statusOpen: (closeStr) => `Abierto Ahora · Cierra ${closeStr}`,
    statusClosedToday: (openStr) => `Cerrado · Abre Hoy a las ${openStr}`,
    statusClosedNext: (openStr) => `Cerrado · Abre Mañana a las ${openStr}`,
  },
};

export function initSite(): void {
  let currentLang: Lang = "en";

  function formatMinutes(totalMins: number): string {
    const normalized = totalMins % (24 * 60);
    const h24 = Math.floor(normalized / 60);
    const m = normalized % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getRoanokeClock(): { day: number; mins: number } {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map: Record<string, string> = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      const dayLookup: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };
      const day = dayLookup[map.weekday] ?? now.getDay();
      const hour = Number(map.hour) % 24;
      const minute = Number(map.minute);
      return { day, mins: hour * 60 + minute };
    } catch {
      const now = new Date();
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const todaySlots = HOURS[day] ?? [[9 * 60, 21 * 60]];
    const tomorrowSlots = HOURS[(day + 1) % 7] ?? [[9 * 60, 21 * 60]];
    const dict = I18N[currentLang];

    let isOpen = false;
    let label = "";

    const activeSlot = todaySlots.find(([openM, closeM]) => mins >= openM && mins < closeM);
    if (activeSlot) {
      isOpen = true;
      label = dict.statusOpen(formatMinutes(activeSlot[1]));
    } else {
      const nextToday = todaySlots.find(([openM]) => mins < openM);
      if (nextToday) {
        isOpen = false;
        label = dict.statusClosedToday(formatMinutes(nextToday[0]));
      } else {
        isOpen = false;
        label = dict.statusClosedNext(formatMinutes(tomorrowSlots[0][0]));
      }
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  function applyLanguage(lang: Lang): void {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateOpenStatus();
  }

  document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.lang === "es" ? "es" : "en";
      applyLanguage(target);
    });
  });

  // Sticky Header
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 28);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Market Aisle Filtering
  const aisleTabs = document.querySelectorAll<HTMLButtonElement>("[data-aisle-filter]");
  const aisleCards = document.querySelectorAll<HTMLElement>("#aisles-grid .aisle-card");

  aisleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.aisleFilter ?? "all";
      aisleTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      aisleCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filtering & Lightbox
  const galleryGrid = document.getElementById("gallery-grid");
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryGrid?.classList.toggle("is-filtered", filter !== "all");
      galleryFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    lbCaption.textContent = item.dataset.caption || "";
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Market Inquiry Modal
  const modal = document.getElementById("market-modal");
  const inquiryForm = document.getElementById("market-inquiry-form") as HTMLFormElement | null;
  const formView = document.getElementById("inquiry-form-view");
  const confirmView = document.getElementById("inquiry-confirm-view");
  const confirmSummary = document.getElementById("inquiry-confirm-summary");
  const smsLaunchBtn = document.getElementById("inquiry-sms-btn") as HTMLAnchorElement | null;
  const resetBtn = document.getElementById("inquiry-reset-btn");
  const errEl = document.getElementById("inquiry-error");
  const deptSelect = document.getElementById("inq-dept") as HTMLSelectElement | null;

  function openMarketModal(preselectedDept?: string): void {
    if (!modal) return;
    if (preselectedDept && deptSelect) {
      deptSelect.value = preselectedDept;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeMarketModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-inquiry").forEach((btn) => {
    btn.addEventListener("click", () => {
      setDrawerOpen(false);
      openMarketModal(btn.dataset.dept);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeMarketModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  inquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(inquiryForm);
    const dept = String(data.get("dept") || "Fresh Produce");
    const item = String(data.get("item") || "").trim();
    const name = String(data.get("name") || "").trim();

    if (!name) {
      if (errEl) errEl.textContent = I18N[currentLang].errName;
      document.getElementById("inq-name")?.focus();
      return;
    }

    if (errEl) errEl.textContent = "";

    const itemPhrase =
      item || (currentLang === "es" ? "disponibilidad de hoy" : "today's availability");

    const smsBody =
      currentLang === "es"
        ? `Hola Reyna Produce! Soy ${name}. Quisiera consultar sobre ${dept}: ${itemPhrase}. ¡Gracias!`
        : `Hi Reyna Produce! This is ${name}. I'd like to check on ${dept}: ${itemPhrase}. Thank you!`;

    if (smsLaunchBtn) {
      smsLaunchBtn.href = `sms:${MARKET_PHONE_E164}?body=${encodeURIComponent(smsBody)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        [currentLang === "es" ? "Nombre" : "Name", name],
        [currentLang === "es" ? "Departamento" : "Department", dept],
        [currentLang === "es" ? "Consulta" : "Item / Question", itemPhrase],
      ];
      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeMarketModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Copyright Year & Live Open Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
