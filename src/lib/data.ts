import type {
  ApiEndpoint,
  BlogPost,
  Category,
  FaqItem,
  NotificationItem,
  Order,
  Product,
  ProductReview
} from "./types";

export const siteConfig = {
  name: "products in pocket",
  tagline: "Smart shopping for groceries, home, fashion, books, and electronics.",
  phone: "7013532433",
  email: "orders@productsinpocket.in",
  address: "Market Road, Vijayawada, Andhra Pradesh, India",
  currency: "INR"
};

export const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "te", label: "Telugu" }
];

export const categories: Category[] = [
  {
    id: "electronics",
    name: "Electronics",
    description: "Mobiles, headphones, smart wearables, and accessories.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",
    accent: "bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-100"
  },
  {
    id: "fashion",
    name: "Fashion",
    description: "Everyday apparel, footwear, bags, and lifestyle essentials.",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=85",
    accent: "bg-rose-100 text-rose-900 dark:bg-rose-900/40 dark:text-rose-100"
  },
  {
    id: "books",
    name: "Books",
    description: "Learning, business, fiction, kids, and personal growth books.",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=85",
    accent: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100"
  },
  {
    id: "groceries",
    name: "Groceries",
    description: "Fresh produce, staples, dairy, snacks, and beverages.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85",
    accent: "bg-leaf-100 text-leaf-800 dark:bg-leaf-900 dark:text-leaf-100"
  },
  {
    id: "home-appliances",
    name: "Home Appliances",
    description: "Kitchen, cleaning, laundry, and daily home convenience products.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",
    accent: "bg-violet-100 text-violet-900 dark:bg-violet-900/40 dark:text-violet-100"
  }
];

const img = (url: string) => url;

export const products: Product[] = [
  {
    id: "p1",
    name: "Android 5G Smartphone",
    slug: "android-5g-smartphone",
    category: "electronics",
    brand: "Pocket Tech",
    unit: "1 piece",
    price: 12999,
    mrp: 15999,
    rating: 4.5,
    reviews: 284,
    stock: 18,
    badge: "Trending",
    tags: ["mobile", "5g", "android", "electronics"],
    image: img("https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Modern Android smartphone product photo",
    source: "Unsplash",
    description: "A reliable 5G Android phone with long battery life, crisp display, and smooth everyday performance.",
    specifications: {
      Display: "6.5 inch AMOLED",
      Storage: "128 GB",
      Battery: "6000 mAh",
      Warranty: "1 year"
    },
    createdAt: "2026-06-10",
    sales: 420
  },
  {
    id: "p2",
    name: "Wireless Bluetooth Headphones",
    slug: "wireless-bluetooth-headphones",
    category: "electronics",
    brand: "Pocket Audio",
    unit: "1 piece",
    price: 1499,
    mrp: 2990,
    rating: 4.4,
    reviews: 521,
    stock: 42,
    badge: "Best seller",
    tags: ["headphones", "bluetooth", "audio"],
    image: img("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Wireless headphones on a clean background",
    source: "Unsplash",
    description: "Comfortable wireless headphones for calls, music, study, workouts, and daily travel.",
    specifications: {
      Playback: "30 hours",
      Connectivity: "Bluetooth 5.3",
      Charging: "USB-C fast charge",
      Warranty: "1 year"
    },
    createdAt: "2026-05-30",
    sales: 880
  },
  {
    id: "p3",
    name: "Slim Work Laptop",
    slug: "slim-work-laptop",
    category: "electronics",
    brand: "Pocket Tech",
    unit: "1 piece",
    price: 42990,
    mrp: 52990,
    rating: 4.6,
    reviews: 178,
    stock: 9,
    tags: ["laptop", "work", "student"],
    image: img("https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Slim laptop on a desk",
    source: "Unsplash",
    description: "Slim laptop for work, online classes, browsing, spreadsheets, and everyday productivity.",
    specifications: {
      Processor: "Intel Core i5 class",
      Memory: "16 GB RAM",
      Storage: "512 GB SSD",
      Display: "15.6 inch FHD"
    },
    createdAt: "2026-04-22",
    sales: 152
  },
  {
    id: "p4",
    name: "Fitness Smart Watch",
    slug: "fitness-smart-watch",
    category: "electronics",
    brand: "Pocket Fit",
    unit: "1 piece",
    price: 2499,
    mrp: 4999,
    rating: 4.3,
    reviews: 318,
    stock: 33,
    tags: ["watch", "fitness", "wearable"],
    image: img("https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Smart watch product photo",
    source: "Unsplash",
    description: "Smart watch with fitness tracking, notifications, heart-rate monitoring, and daily health insights.",
    specifications: {
      Display: "1.8 inch touch",
      Battery: "7 days",
      Sensors: "Heart rate, SpO2",
      Compatibility: "Android and iOS"
    },
    createdAt: "2026-06-01",
    sales: 365
  },
  {
    id: "p5",
    name: "Cotton Casual Shirt",
    slug: "cotton-casual-shirt",
    category: "fashion",
    brand: "Pocket Wear",
    unit: "1 piece",
    price: 899,
    mrp: 1499,
    rating: 4.2,
    reviews: 206,
    stock: 52,
    badge: "New arrival",
    tags: ["shirt", "cotton", "men", "fashion"],
    image: img("https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Casual cotton shirt on a hanger",
    source: "Unsplash",
    description: "Breathable cotton shirt for office casuals, outings, and comfortable everyday wear.",
    specifications: {
      Fabric: "100% cotton",
      Fit: "Regular fit",
      Wash: "Machine wash",
      Sizes: "S to XXL"
    },
    createdAt: "2026-06-12",
    sales: 244
  },
  {
    id: "p6",
    name: "Women Printed Kurti",
    slug: "women-printed-kurti",
    category: "fashion",
    brand: "Pocket Ethnic",
    unit: "1 piece",
    price: 1199,
    mrp: 1999,
    rating: 4.4,
    reviews: 192,
    stock: 39,
    tags: ["kurti", "women", "ethnic"],
    image: img("https://images.pexels.com/photos/19556879/pexels-photo-19556879.jpeg?auto=compress&cs=tinysrgb&w=900"),
    images: [
      img("https://images.pexels.com/photos/19556879/pexels-photo-19556879.jpeg?auto=compress&cs=tinysrgb&w=900"),
      img("https://images.pexels.com/photos/28512776/pexels-photo-28512776.jpeg?auto=compress&cs=tinysrgb&w=900")
    ],
    alt: "Printed ethnic kurti fabric and outfit",
    source: "Pexels",
    description: "Comfortable printed kurti for daily wear, office styling, and family occasions.",
    specifications: {
      Fabric: "Rayon blend",
      Fit: "Straight fit",
      Sleeve: "Three-quarter",
      Care: "Gentle wash"
    },
    createdAt: "2026-05-20",
    sales: 315
  },
  {
    id: "p7",
    name: "Sports Running Shoes",
    slug: "sports-running-shoes",
    category: "fashion",
    brand: "Pocket Sport",
    unit: "1 pair",
    price: 2299,
    mrp: 3999,
    rating: 4.5,
    reviews: 341,
    stock: 44,
    badge: "Hot deal",
    tags: ["shoes", "sports", "running"],
    image: img("https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Pair of running shoes product photo",
    source: "Unsplash",
    description: "Lightweight running shoes with cushioned support for walking, workouts, and casual wear.",
    specifications: {
      Upper: "Mesh",
      Sole: "EVA",
      Closure: "Lace-up",
      Use: "Running and walking"
    },
    createdAt: "2026-05-18",
    sales: 602
  },
  {
    id: "p8",
    name: "Everyday Backpack",
    slug: "everyday-backpack",
    category: "fashion",
    brand: "Pocket Travel",
    unit: "1 piece",
    price: 1599,
    mrp: 2499,
    rating: 4.3,
    reviews: 154,
    stock: 27,
    tags: ["bag", "backpack", "travel"],
    image: img("https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Everyday backpack product photo",
    source: "Unsplash",
    description: "Durable backpack with laptop space and organized pockets for school, work, and travel.",
    specifications: {
      Capacity: "28 L",
      Material: "Polyester",
      Laptop: "Up to 15.6 inch",
      Compartments: "3"
    },
    createdAt: "2026-05-02",
    sales: 218
  },
  {
    id: "p9",
    name: "Daily Habits Paperback",
    slug: "daily-habits-paperback",
    category: "books",
    brand: "Pocket Reads",
    unit: "1 book",
    price: 399,
    mrp: 599,
    rating: 4.8,
    reviews: 739,
    stock: 67,
    badge: "Best seller",
    tags: ["book", "self help", "habits"],
    image: img("https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Paperback book on a table",
    source: "Unsplash",
    description: "A practical book for building better habits, routines, and long-term personal systems.",
    specifications: {
      Format: "Paperback",
      Pages: "320",
      Language: "English",
      Genre: "Self improvement"
    },
    createdAt: "2026-04-15",
    sales: 1040
  },
  {
    id: "p10",
    name: "Kids Story Book Set",
    slug: "kids-story-book-set",
    category: "books",
    brand: "Pocket Reads",
    unit: "5 books",
    price: 699,
    mrp: 999,
    rating: 4.7,
    reviews: 216,
    stock: 35,
    tags: ["books", "kids", "story"],
    image: img("https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Children story books stacked together",
    source: "Unsplash",
    description: "Colorful story books for children with simple reading levels and engaging illustrations.",
    specifications: {
      Age: "4 to 8 years",
      Format: "Paperback set",
      Language: "English",
      Books: "5"
    },
    createdAt: "2026-06-03",
    sales: 305
  },
  {
    id: "p11",
    name: "Business Notebook Planner",
    slug: "business-notebook-planner",
    category: "books",
    brand: "Pocket Stationery",
    unit: "1 planner",
    price: 249,
    mrp: 349,
    rating: 4.4,
    reviews: 91,
    stock: 84,
    tags: ["notebook", "planner", "stationery"],
    image: img("https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Notebook planner with pen",
    source: "Unsplash",
    description: "Daily planner notebook for tasks, notes, meetings, goals, and personal organization.",
    specifications: {
      Size: "A5",
      Pages: "192",
      Binding: "Hard bound",
      Paper: "80 GSM"
    },
    createdAt: "2026-05-25",
    sales: 176
  },
  {
    id: "p12",
    name: "Premium Basmati Rice",
    slug: "premium-basmati-rice",
    category: "groceries",
    brand: "Pocket Staples",
    unit: "5 kg",
    price: 625,
    mrp: 710,
    rating: 4.8,
    reviews: 412,
    stock: 58,
    badge: "Staple",
    tags: ["rice", "basmati", "grocery", "staple"],
    image: img("https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Basmati rice grains for Indian grocery",
    source: "Unsplash",
    description: "Long-grain basmati rice for biryani, pulao, fried rice, and everyday family meals.",
    specifications: {
      Variety: "Basmati",
      Pack: "5 kg",
      ShelfLife: "12 months",
      Origin: "India"
    },
    createdAt: "2026-05-14",
    sales: 922
  },
  {
    id: "p13",
    name: "Fresh Tomato",
    slug: "fresh-tomato",
    category: "groceries",
    brand: "Pocket Fresh",
    unit: "1 kg",
    price: 42,
    mrp: 55,
    rating: 4.7,
    reviews: 268,
    stock: 90,
    badge: "Fresh",
    tags: ["tomato", "vegetable", "fresh"],
    image: img("https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1561136594-7f68413baa99?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Fresh red tomatoes",
    source: "Unsplash",
    description: "Firm, ripe tomatoes selected for curries, salads, chutneys, soups, and rasam.",
    specifications: {
      Grade: "Fresh mandi selection",
      Pack: "1 kg",
      Storage: "Cool dry place",
      Type: "Vegetable"
    },
    createdAt: "2026-06-18",
    sales: 812
  },
  {
    id: "p14",
    name: "Fresh Toned Milk",
    slug: "fresh-toned-milk",
    category: "groceries",
    brand: "Pocket Dairy",
    unit: "1 L",
    price: 68,
    mrp: 72,
    rating: 4.9,
    reviews: 506,
    stock: 72,
    tags: ["milk", "dairy", "grocery"],
    image: img("https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Fresh milk poured into a glass",
    source: "Unsplash",
    description: "Daily toned milk for tea, coffee, breakfast cereal, desserts, and cooking.",
    specifications: {
      Type: "Toned milk",
      Pack: "1 L",
      Storage: "Refrigerated",
      Fat: "Approx. 3%"
    },
    createdAt: "2026-06-18",
    sales: 1100
  },
  {
    id: "p15",
    name: "Toor Dal Premium",
    slug: "toor-dal-premium",
    category: "groceries",
    brand: "Whole Wheat",
    unit: "1 kg",
    price: 168,
    mrp: 195,
    rating: 4.8,
    reviews: 331,
    stock: 46,
    tags: ["dal", "pulse", "protein"],
    image: img("https://images.pexels.com/photos/34940646/pexels-photo-34940646.jpeg?auto=compress&cs=tinysrgb&w=900"),
    images: [
      img("https://images.pexels.com/photos/34940646/pexels-photo-34940646.jpeg?auto=compress&cs=tinysrgb&w=900"),
      img("https://images.pexels.com/photos/17200447/pexels-photo-17200447.jpeg?auto=compress&cs=tinysrgb&w=900")
    ],
    alt: "Raw yellow split toor dal lentils",
    source: "Pexels",
    description: "Protein-rich dal for sambar, dal fry, pappu, khichdi, and everyday Indian cooking.",
    specifications: {
      Pack: "1 kg",
      Type: "Split pigeon pea",
      Protein: "High",
      ShelfLife: "9 months"
    },
    createdAt: "2026-06-06",
    sales: 690
  },
  {
    id: "p16",
    name: "Kitchen Mixer Grinder",
    slug: "kitchen-mixer-grinder",
    category: "home-appliances",
    brand: "Pocket Home",
    unit: "1 set",
    price: 3299,
    mrp: 4499,
    rating: 4.5,
    reviews: 244,
    stock: 15,
    badge: "Kitchen pick",
    tags: ["mixer", "grinder", "kitchen"],
    image: img("https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Kitchen appliance mixer grinder setup",
    source: "Unsplash",
    description: "Powerful mixer grinder for chutney, masala, batter, smoothies, and everyday kitchen prep.",
    specifications: {
      Power: "750 W",
      Jars: "3 stainless steel",
      Warranty: "2 years",
      Speed: "3 speed settings"
    },
    createdAt: "2026-05-28",
    sales: 205
  },
  {
    id: "p17",
    name: "Electric Kettle",
    slug: "electric-kettle",
    category: "home-appliances",
    brand: "Pocket Home",
    unit: "1 piece",
    price: 1499,
    mrp: 2195,
    rating: 4.6,
    reviews: 198,
    stock: 26,
    tags: ["kettle", "kitchen", "appliance"],
    image: img("https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Electric kettle for kitchen counter",
    source: "Unsplash",
    description: "Fast-boiling electric kettle for tea, coffee, noodles, baby food, and hot water needs.",
    specifications: {
      Capacity: "1.5 L",
      Material: "Stainless steel",
      AutoCutoff: "Yes",
      Power: "1500 W"
    },
    createdAt: "2026-04-30",
    sales: 288
  },
  {
    id: "p18",
    name: "Compact Vacuum Cleaner",
    slug: "compact-vacuum-cleaner",
    category: "home-appliances",
    brand: "Pocket Home",
    unit: "1 piece",
    price: 5990,
    mrp: 7990,
    rating: 4.4,
    reviews: 132,
    stock: 12,
    tags: ["vacuum", "cleaning", "home"],
    image: img("https://images.pexels.com/photos/4107287/pexels-photo-4107287.jpeg?auto=compress&cs=tinysrgb&w=900"),
    images: [
      img("https://images.pexels.com/photos/4107287/pexels-photo-4107287.jpeg?auto=compress&cs=tinysrgb&w=900"),
      img("https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=900")
    ],
    alt: "Vacuum cleaner being used at home",
    source: "Pexels",
    description: "Compact vacuum cleaner for dust, sofas, carpets, curtains, and daily home cleaning.",
    specifications: {
      Power: "1400 W",
      DustCapacity: "1.5 L",
      Attachments: "Multi-surface nozzles",
      Warranty: "1 year"
    },
    createdAt: "2026-05-16",
    sales: 124
  },
  {
    id: "p19",
    name: "Fresh Red Onion",
    slug: "fresh-red-onion",
    category: "groceries",
    brand: "Pocket Fresh",
    unit: "1 kg",
    price: 38,
    mrp: 48,
    rating: 4.7,
    reviews: 196,
    stock: 120,
    badge: "Fresh",
    tags: ["onion", "vegetable", "fresh", "grocery"],
    image: img("https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Fresh red onions for Indian cooking",
    source: "Unsplash",
    description: "Fresh red onions for curries, salads, chutneys, pakodi, biryani, and daily cooking.",
    specifications: {
      Grade: "Fresh mandi selection",
      Pack: "1 kg",
      Storage: "Cool dry place",
      Type: "Vegetable"
    },
    createdAt: "2026-06-19",
    sales: 780
  },
  {
    id: "p20",
    name: "Farm Fresh Potato",
    slug: "farm-fresh-potato",
    category: "groceries",
    brand: "Pocket Fresh",
    unit: "1 kg",
    price: 34,
    mrp: 42,
    rating: 4.6,
    reviews: 174,
    stock: 135,
    tags: ["potato", "vegetable", "fresh"],
    image: img("https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1590165482129-1b8b27698780?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Fresh potatoes in a market basket",
    source: "Unsplash",
    description: "All-purpose potatoes for curries, fries, snacks, sabzi, aloo paratha, and family meals.",
    specifications: {
      Grade: "Medium size",
      Pack: "1 kg",
      Storage: "Cool dry place",
      Type: "Vegetable"
    },
    createdAt: "2026-06-19",
    sales: 840
  },
  {
    id: "p21",
    name: "Robusta Banana",
    slug: "robusta-banana",
    category: "groceries",
    brand: "Pocket Fresh",
    unit: "1 dozen",
    price: 72,
    mrp: 86,
    rating: 4.8,
    reviews: 221,
    stock: 88,
    badge: "Fruit",
    tags: ["banana", "fruit", "fresh"],
    image: img("https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Fresh yellow bananas",
    source: "Unsplash",
    description: "Naturally sweet bananas for breakfast, lunch boxes, smoothies, snacks, and prasad.",
    specifications: {
      Variety: "Robusta",
      Pack: "12 pieces",
      Ripeness: "Ready to eat",
      Type: "Fruit"
    },
    createdAt: "2026-06-19",
    sales: 915
  },
  {
    id: "p22",
    name: "Whole Wheat Atta",
    slug: "whole-wheat-atta",
    category: "groceries",
    brand: "Whole Wheat",
    unit: "5 kg",
    price: 279,
    mrp: 325,
    rating: 4.8,
    reviews: 386,
    stock: 62,
    badge: "Staple",
    tags: ["atta", "wheat", "flour", "staple"],
    image: img("/products/whole-wheat-atta-5kg.png"),
    images: [
      img("/products/whole-wheat-atta-5kg.png"),
      img("https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Whole Wheat Atta 5 kg product pack",
    source: "Local",
    description: "Pure whole wheat atta pack for soft chapatis, rotis, parathas, pooris, and everyday cooking.",
    specifications: {
      Pack: "5 kg",
      Grain: "Whole wheat",
      ShelfLife: "3 months",
      Use: "Roti and chapati"
    },
    createdAt: "2026-06-19",
    sales: 1020
  },
  {
    id: "p23",
    name: "Refined Cooking Oil",
    slug: "refined-cooking-oil",
    category: "groceries",
    brand: "Pocket Pantry",
    unit: "1 L",
    price: 145,
    mrp: 168,
    rating: 4.6,
    reviews: 273,
    stock: 54,
    tags: ["oil", "cooking", "grocery"],
    image: img("https://images.pexels.com/photos/33783/olive-oil-salad-dressing-cooking-olive.jpg?auto=compress&cs=tinysrgb&w=900"),
    images: [
      img("https://images.pexels.com/photos/33783/olive-oil-salad-dressing-cooking-olive.jpg?auto=compress&cs=tinysrgb&w=900"),
      img("https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Cooking oil bottle for daily kitchen use",
    source: "Pexels",
    description: "Refined cooking oil for frying, tempering, curries, snacks, and daily family cooking.",
    specifications: {
      Pack: "1 L",
      Type: "Refined oil",
      ShelfLife: "6 months",
      Use: "Cooking and frying"
    },
    createdAt: "2026-06-19",
    sales: 660
  },
  {
    id: "p24",
    name: "Strong Assam Tea",
    slug: "strong-assam-tea",
    category: "groceries",
    brand: "Strong Assam",
    unit: "500 g",
    price: 245,
    mrp: 275,
    rating: 4.7,
    reviews: 342,
    stock: 49,
    tags: ["tea", "chai", "beverage"],
    image: img("/products/strong-assam-tea-500g.png"),
    images: [
      img("/products/strong-assam-tea-500g.png"),
      img("https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Strong Assam Tea 500 g product box",
    source: "Local",
    description: "Rich and aromatic Assam tea pack for Indian chai, morning refreshment, and family tea time.",
    specifications: {
      Pack: "500 g",
      Type: "Tea leaves",
      ShelfLife: "12 months",
      Use: "Milk tea"
    },
    createdAt: "2026-06-19",
    sales: 575
  },
  {
    id: "p25",
    name: "Masala Instant Noodles",
    slug: "masala-instant-noodles",
    category: "groceries",
    brand: "Masala",
    unit: "1 pack",
    price: 14,
    mrp: 16,
    rating: 4.6,
    reviews: 418,
    stock: 92,
    badge: "Kids pick",
    tags: ["noodles", "snack", "instant"],
    image: img("/products/masala-instant-noodles.png"),
    images: [
      img("/products/masala-instant-noodles.png"),
      img("https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Masala Instant Noodles product pack",
    source: "Local",
    description: "Single masala instant noodles pack, ready quickly for evening snacks and late-night cravings.",
    specifications: {
      Pack: "1 single pack",
      CookingTime: "2 minutes",
      Flavor: "Masala",
      Type: "Instant snack"
    },
    createdAt: "2026-06-19",
    sales: 940
  },
  {
    id: "p26",
    name: "Family Biscuit Pack",
    slug: "family-biscuit-pack",
    category: "groceries",
    brand: "Pocket Snacks",
    unit: "800 g",
    price: 92,
    mrp: 110,
    rating: 4.7,
    reviews: 297,
    stock: 76,
    tags: ["biscuits", "snacks", "tea time"],
    image: img("https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1590080874088-eec64895b423?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Tea biscuits and cookies on a plate",
    source: "Unsplash",
    description: "Family biscuit pack for tea time, school snacks, travel, and quick household treats.",
    specifications: {
      Pack: "800 g",
      Type: "Glucose biscuit",
      ShelfLife: "6 months",
      Use: "Tea snack"
    },
    createdAt: "2026-06-19",
    sales: 515
  },
  {
    id: "p27",
    name: "Fresh Curd",
    slug: "fresh-curd",
    category: "groceries",
    brand: "Fresh",
    unit: "500 g",
    price: 44,
    mrp: 50,
    rating: 4.8,
    reviews: 188,
    stock: 64,
    tags: ["curd", "dairy", "yogurt"],
    image: img("/products/fresh-curd-500g.png"),
    images: [
      img("/products/fresh-curd-500g.png"),
      img("https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Fresh Curd 500 g product pouch",
    source: "Local",
    description: "Thick and creamy fresh curd made from toned milk for rice, raita, lassi, and everyday meals.",
    specifications: {
      Pack: "500 g",
      Storage: "Refrigerated",
      Type: "Dairy",
      ShelfLife: "3 days"
    },
    createdAt: "2026-06-19",
    sales: 610
  },
  {
    id: "p28",
    name: "Brown Bread",
    slug: "brown-bread",
    category: "groceries",
    brand: "Brown Bread",
    unit: "400 g",
    price: 48,
    mrp: 55,
    rating: 4.5,
    reviews: 133,
    stock: 41,
    tags: ["bread", "breakfast", "bakery"],
    image: img("/products/brown-bread-400g.png"),
    images: [
      img("/products/brown-bread-400g.png"),
      img("https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Brown Bread sliced loaf product pack",
    source: "Local",
    description: "Soft whole wheat brown bread pack for sandwiches, toast, breakfast, snacks, and lunch boxes.",
    specifications: {
      Pack: "400 g",
      Type: "Brown bread",
      ShelfLife: "5 days",
      Storage: "Cool dry place"
    },
    createdAt: "2026-06-19",
    sales: 365
  },
  {
    id: "p29",
    name: "Portable Power Bank 20000 mAh",
    slug: "portable-power-bank-20000-mah",
    category: "electronics",
    brand: "Pocket Tech",
    unit: "1 piece",
    price: 1799,
    mrp: 2499,
    rating: 4.5,
    reviews: 284,
    stock: 30,
    badge: "Travel pick",
    tags: ["power bank", "charger", "mobile"],
    image: img("https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Portable power bank charging a phone",
    source: "Unsplash",
    description: "High-capacity power bank for mobiles, earbuds, travel, office backup, and daily charging.",
    specifications: {
      Capacity: "20000 mAh",
      Ports: "USB-A and USB-C",
      FastCharge: "18 W",
      Warranty: "6 months"
    },
    createdAt: "2026-06-19",
    sales: 340
  },
  {
    id: "p30",
    name: "TWS Bluetooth Earbuds",
    slug: "tws-bluetooth-earbuds",
    category: "electronics",
    brand: "Pocket Audio",
    unit: "1 pair",
    price: 1999,
    mrp: 3499,
    rating: 4.4,
    reviews: 301,
    stock: 38,
    tags: ["earbuds", "bluetooth", "audio"],
    image: img("https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "True wireless earbuds in charging case",
    source: "Unsplash",
    description: "Compact TWS earbuds with clear calls, music playback, charging case, and comfortable fit.",
    specifications: {
      Playback: "28 hours with case",
      Connectivity: "Bluetooth 5.3",
      Charging: "USB-C",
      Warranty: "1 year"
    },
    createdAt: "2026-06-19",
    sales: 465
  },
  {
    id: "p31",
    name: "Wireless Office Mouse",
    slug: "wireless-office-mouse",
    category: "electronics",
    brand: "Pocket Work",
    unit: "1 piece",
    price: 749,
    mrp: 1199,
    rating: 4.5,
    reviews: 214,
    stock: 56,
    tags: ["mouse", "computer", "work"],
    image: img("https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Wireless computer mouse on a desk",
    source: "Unsplash",
    description: "Responsive wireless mouse for office work, study, browsing, presentations, and laptop use.",
    specifications: {
      Connectivity: "2.4 GHz wireless",
      Battery: "Up to 12 months",
      DPI: "1000",
      Warranty: "1 year"
    },
    createdAt: "2026-06-19",
    sales: 260
  },
  {
    id: "p32",
    name: "Portable Bluetooth Speaker",
    slug: "portable-bluetooth-speaker",
    category: "electronics",
    brand: "Pocket Audio",
    unit: "1 piece",
    price: 2999,
    mrp: 4499,
    rating: 4.6,
    reviews: 236,
    stock: 22,
    tags: ["speaker", "bluetooth", "music"],
    image: img("https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Portable bluetooth speaker",
    source: "Unsplash",
    description: "Portable Bluetooth speaker for home music, travel, workouts, parties, and outdoor use.",
    specifications: {
      Playback: "12 hours",
      WaterResistance: "Splash resistant",
      Connectivity: "Bluetooth",
      Warranty: "1 year"
    },
    createdAt: "2026-06-19",
    sales: 198
  },
  {
    id: "p33",
    name: "Men Denim Jeans",
    slug: "men-denim-jeans",
    category: "fashion",
    brand: "Pocket Denim",
    unit: "1 piece",
    price: 1799,
    mrp: 2999,
    rating: 4.4,
    reviews: 266,
    stock: 34,
    tags: ["jeans", "denim", "men"],
    image: img("https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Blue denim jeans product photo",
    source: "Unsplash",
    description: "Comfortable denim jeans for everyday casual wear, travel, college, and weekend styling.",
    specifications: {
      Fabric: "Cotton denim",
      Fit: "Slim fit",
      Wash: "Machine wash",
      Sizes: "30 to 38"
    },
    createdAt: "2026-06-19",
    sales: 304
  },
  {
    id: "p34",
    name: "Plain Cotton T-Shirt",
    slug: "plain-cotton-t-shirt",
    category: "fashion",
    brand: "Pocket Wear",
    unit: "1 piece",
    price: 499,
    mrp: 899,
    rating: 4.3,
    reviews: 230,
    stock: 58,
    badge: "Value",
    tags: ["t-shirt", "cotton", "men", "fashion"],
    image: img("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Plain cotton t-shirt on a hanger",
    source: "Unsplash",
    description: "Soft cotton t-shirt for daily wear, layering, workouts, travel, and relaxed casual looks.",
    specifications: {
      Fabric: "Cotton",
      Fit: "Regular fit",
      Sleeve: "Half sleeve",
      Sizes: "S to XXL"
    },
    createdAt: "2026-06-19",
    sales: 410
  },
  {
    id: "p35",
    name: "Silk Blend Saree",
    slug: "silk-blend-saree",
    category: "fashion",
    brand: "Pocket Ethnic",
    unit: "1 saree",
    price: 1499,
    mrp: 2499,
    rating: 4.5,
    reviews: 178,
    stock: 24,
    tags: ["saree", "women", "ethnic"],
    image: img("https://images.pexels.com/photos/10317106/pexels-photo-10317106.jpeg?auto=compress&cs=tinysrgb&w=900"),
    images: [
      img("https://images.pexels.com/photos/10317106/pexels-photo-10317106.jpeg?auto=compress&cs=tinysrgb&w=900"),
      img("https://images.pexels.com/photos/35108811/pexels-photo-35108811.jpeg?auto=compress&cs=tinysrgb&w=900")
    ],
    alt: "Traditional silk blend saree",
    source: "Pexels",
    description: "Elegant silk blend saree for festivals, weddings, family functions, and traditional styling.",
    specifications: {
      Fabric: "Silk blend",
      Length: "6.3 m with blouse",
      Care: "Dry clean preferred",
      Occasion: "Festive"
    },
    createdAt: "2026-06-19",
    sales: 156
  },
  {
    id: "p36",
    name: "Leather Wallet",
    slug: "leather-wallet",
    category: "fashion",
    brand: "Pocket Leather",
    unit: "1 piece",
    price: 799,
    mrp: 1499,
    rating: 4.4,
    reviews: 149,
    stock: 31,
    tags: ["wallet", "men", "accessory"],
    image: img("https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Brown leather wallet product photo",
    source: "Unsplash",
    description: "Compact leather wallet with card slots, cash space, coin pocket, and everyday durability.",
    specifications: {
      Material: "Genuine leather",
      Slots: "8 card slots",
      Closure: "Bi-fold",
      Warranty: "6 months"
    },
    createdAt: "2026-06-19",
    sales: 186
  },
  {
    id: "p37",
    name: "School Exam Guide Set",
    slug: "school-exam-guide-set",
    category: "books",
    brand: "Pocket Reads",
    unit: "3 books",
    price: 599,
    mrp: 780,
    rating: 4.6,
    reviews: 125,
    stock: 42,
    tags: ["books", "school", "exam"],
    image: img("https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "School books and study guide set",
    source: "Unsplash",
    description: "Exam guide set with practice questions, revision notes, solved examples, and quick study help.",
    specifications: {
      Format: "Paperback set",
      Books: "3",
      Language: "English",
      Use: "School revision"
    },
    createdAt: "2026-06-19",
    sales: 230
  },
  {
    id: "p38",
    name: "Home Cooking Recipe Book",
    slug: "home-cooking-recipe-book",
    category: "books",
    brand: "Pocket Reads",
    unit: "1 book",
    price: 349,
    mrp: 499,
    rating: 4.5,
    reviews: 97,
    stock: 39,
    tags: ["cookbook", "recipes", "food"],
    image: img("https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Cookbook and recipe reading setup",
    source: "Unsplash",
    description: "Easy home cooking recipe book with Indian meals, snacks, sweets, breakfast, and lunch ideas.",
    specifications: {
      Format: "Paperback",
      Pages: "224",
      Language: "English",
      Genre: "Cooking"
    },
    createdAt: "2026-06-19",
    sales: 142
  },
  {
    id: "p39",
    name: "Kids Colouring Book Kit",
    slug: "kids-colouring-book-kit",
    category: "books",
    brand: "Pocket Stationery",
    unit: "1 kit",
    price: 199,
    mrp: 299,
    rating: 4.6,
    reviews: 112,
    stock: 53,
    tags: ["colouring", "kids", "stationery"],
    image: img("https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=85"),
    images: [
      img("https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=85"),
      img("https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85")
    ],
    alt: "Colour pencils and kids colouring book kit",
    source: "Unsplash",
    description: "Colouring kit for children with activity sheets, colour pencils, creativity practice, and fun learning.",
    specifications: {
      Age: "3 to 8 years",
      Includes: "Book and pencils",
      Pages: "48",
      Type: "Activity kit"
    },
    createdAt: "2026-06-19",
    sales: 205
  },
  {
    id: "p40",
    name: "Electric Rice Cooker",
    slug: "electric-rice-cooker",
    category: "home-appliances",
    brand: "Pocket Home",
    unit: "1 piece",
    price: 2299,
    mrp: 3199,
    rating: 4.5,
    reviews: 144,
    stock: 18,
    badge: "Kitchen pick",
    tags: ["rice cooker", "kitchen", "appliance"],
    image: img("https://images.pexels.com/photos/31479830/pexels-photo-31479830.jpeg?auto=compress&cs=tinysrgb&w=900"),
    images: [
      img("https://images.pexels.com/photos/31479830/pexels-photo-31479830.jpeg?auto=compress&cs=tinysrgb&w=900"),
      img("https://images.pexels.com/photos/11770362/pexels-photo-11770362.jpeg?auto=compress&cs=tinysrgb&w=900")
    ],
    alt: "Electric rice cooker on kitchen counter",
    source: "Pexels",
    description: "Electric rice cooker for steamed rice, pulao, porridge, idli steaming, and daily meal prep.",
    specifications: {
      Capacity: "1.8 L",
      Power: "700 W",
      KeepWarm: "Yes",
      Warranty: "1 year"
    },
    createdAt: "2026-06-19",
    sales: 164
  },
  {
    id: "p41",
    name: "Digital Air Fryer",
    slug: "digital-air-fryer",
    category: "home-appliances",
    brand: "Pocket Home",
    unit: "1 piece",
    price: 7999,
    mrp: 10999,
    rating: 4.6,
    reviews: 176,
    stock: 11,
    tags: ["air fryer", "kitchen", "appliance"],
    image: img("https://images.pexels.com/photos/29461935/pexels-photo-29461935.jpeg?auto=compress&cs=tinysrgb&w=900"),
    images: [
      img("https://images.pexels.com/photos/29461935/pexels-photo-29461935.jpeg?auto=compress&cs=tinysrgb&w=900"),
      img("https://images.pexels.com/photos/35285814/pexels-photo-35285814.jpeg?auto=compress&cs=tinysrgb&w=900")
    ],
    alt: "Modern air fryer on kitchen counter",
    source: "Pexels",
    description: "Air fryer for crispy snacks with less oil, reheating, baking, grilling, and easy cleanup.",
    specifications: {
      Capacity: "4.1 L",
      Power: "1400 W",
      Controls: "Temperature and timer",
      Warranty: "2 years"
    },
    createdAt: "2026-06-19",
    sales: 108
  },
  {
    id: "p42",
    name: "Steam Iron",
    slug: "steam-iron",
    category: "home-appliances",
    brand: "Pocket Home",
    unit: "1 piece",
    price: 1199,
    mrp: 1699,
    rating: 4.4,
    reviews: 119,
    stock: 28,
    tags: ["iron", "laundry", "home"],
    image: img("https://images.pexels.com/photos/2751840/pexels-photo-2751840.jpeg?auto=compress&cs=tinysrgb&w=900"),
    images: [
      img("https://images.pexels.com/photos/2751840/pexels-photo-2751840.jpeg?auto=compress&cs=tinysrgb&w=900"),
      img("https://images.pexels.com/photos/9462671/pexels-photo-9462671.jpeg?auto=compress&cs=tinysrgb&w=900")
    ],
    alt: "Steam iron being used on clothes",
    source: "Pexels",
    description: "Steam iron for crisp shirts, uniforms, sarees, cotton wear, and daily laundry care.",
    specifications: {
      Power: "1200 W",
      Soleplate: "Non-stick",
      Steam: "Variable steam",
      Warranty: "1 year"
    },
    createdAt: "2026-06-19",
    sales: 188
  },
  {
    id: "p43",
    name: "Stainless Steel Pressure Cooker",
    slug: "stainless-steel-pressure-cooker",
    category: "home-appliances",
    brand: "Pocket Home",
    unit: "1 piece",
    price: 2199,
    mrp: 2899,
    rating: 4.7,
    reviews: 248,
    stock: 20,
    tags: ["pressure cooker", "kitchen", "appliance"],
    image: img("https://images.pexels.com/photos/35041643/pexels-photo-35041643.jpeg?auto=compress&cs=tinysrgb&w=900"),
    images: [
      img("https://images.pexels.com/photos/35041643/pexels-photo-35041643.jpeg?auto=compress&cs=tinysrgb&w=900"),
      img("https://images.pexels.com/photos/28054208/pexels-photo-28054208.jpeg?auto=compress&cs=tinysrgb&w=900")
    ],
    alt: "Stainless steel pressure cooker with meal prep",
    source: "Pexels",
    description: "Durable pressure cooker for dal, rice, vegetables, curries, biryani prep, and daily cooking.",
    specifications: {
      Capacity: "5 L",
      Material: "Stainless steel",
      Base: "Induction and gas",
      Warranty: "5 years"
    },
    createdAt: "2026-06-19",
    sales: 214
  }
];

export const services = [
  {
    title: "Same-day Local Delivery",
    description: "Fast delivery slots for nearby homes with careful packing and live order updates."
  },
  {
    title: "Secure Checkout",
    description: "UPI, cards, net banking, and cash on delivery UI ready for payment gateway integration."
  },
  {
    title: "Order Tracking",
    description: "Customers can view order status, cancel orders, and download invoice-ready summaries."
  },
  {
    title: "Smart Recommendations",
    description: "AI-ready product suggestions based on category, rating, sales, and shopping history."
  }
];

export const features = [
  "JWT-ready authentication screens and API responses",
  "Advanced search with suggestions and recent searches",
  "Cart, wishlist, checkout, order tracking, and reviews",
  "Admin dashboard with products, users, roles, orders, and reports",
  "Dark mode, language selector, chatbot, notifications, and PWA shell",
  "SEO metadata, accessible controls, and mobile-first layouts"
];

export const testimonials = [
  {
    name: "Priya R.",
    role: "Regular customer",
    quote: "The new product pages, cart, and order tracking make it feel like a proper online store."
  },
  {
    name: "Suresh K.",
    role: "Family shopper",
    quote: "I can order groceries, check offers, and save products to wishlist without confusion."
  },
  {
    name: "Anitha M.",
    role: "Working parent",
    quote: "Search suggestions and checkout options make quick mobile shopping much easier."
  }
];

export const faqs: FaqItem[] = [
  {
    question: "Is this connected to real payments and delivery?",
    answer:
      "The UI and APIs are prepared for payments and delivery integration. Connect Razorpay/Stripe, a database, and a delivery provider for production."
  },
  {
    question: "Are authentication and OTP real?",
    answer:
      "The app includes JWT-ready API contracts and OTP screens. Production should add bcrypt password hashing, SMS/email OTP providers, and secure server-side token storage."
  },
  {
    question: "Can admins manage products and orders?",
    answer:
      "Yes. The admin panel includes product, user, role, order, and reporting sections with API routes ready to connect to PostgreSQL or MySQL."
  },
  {
    question: "Does the website support mobile and dark mode?",
    answer:
      "Yes. The UI is mobile-first, includes dark mode, and ships a PWA manifest plus service worker shell."
  }
];

export const sampleReviews: ProductReview[] = [
  {
    id: "r1",
    productSlug: "android-5g-smartphone",
    user: "Rahul P.",
    rating: 5,
    title: "Great battery life",
    comment: "Display is bright, battery lasts long, and performance is smooth for daily work.",
    helpful: 28,
    date: "2026-06-12"
  },
  {
    id: "r2",
    productSlug: "premium-basmati-rice",
    user: "Lakshmi N.",
    rating: 5,
    title: "Good quality rice",
    comment: "Long grains, good aroma, and perfect for biryani. Packing was clean.",
    helpful: 44,
    image:
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=500&q=80",
    date: "2026-06-10"
  },
  {
    id: "r3",
    productSlug: "sports-running-shoes",
    user: "Naveen S.",
    rating: 4,
    title: "Comfortable for walking",
    comment: "Good cushioning and lightweight. Works well for morning walks.",
    helpful: 17,
    date: "2026-06-08"
  }
];

export const sampleOrders: Order[] = [
  {
    id: "ORD-10084",
    date: "2026-06-18",
    status: "Shipped",
    amount: 1435,
    items: [
      { productId: "p12", quantity: 1 },
      { productId: "p13", quantity: 2 },
      { productId: "p14", quantity: 2 }
    ],
    tracking: [
      { label: "Pending", date: "2026-06-18 09:15", complete: true },
      { label: "Confirmed", date: "2026-06-18 09:30", complete: true },
      { label: "Shipped", date: "2026-06-18 16:10", complete: true },
      { label: "Delivered", complete: false },
      { label: "Cancelled", complete: false }
    ]
  },
  {
    id: "ORD-10061",
    date: "2026-06-14",
    status: "Delivered",
    amount: 3798,
    items: [
      { productId: "p2", quantity: 1 },
      { productId: "p7", quantity: 1 }
    ],
    tracking: [
      { label: "Pending", date: "2026-06-14 10:00", complete: true },
      { label: "Confirmed", date: "2026-06-14 10:08", complete: true },
      { label: "Shipped", date: "2026-06-14 14:20", complete: true },
      { label: "Delivered", date: "2026-06-14 19:35", complete: true },
      { label: "Cancelled", complete: false }
    ]
  }
];

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    type: "order",
    title: "Order shipped",
    message: "ORD-10084 has left the store and will arrive by 7:30 PM.",
    date: "2026-06-18 16:10",
    unread: true
  },
  {
    id: "n2",
    type: "offer",
    title: "Weekend grocery offer",
    message: "Use KIRANA10 for 10% off groceries above Rs. 999.",
    date: "2026-06-18 11:00",
    unread: true
  },
  {
    id: "n3",
    type: "product",
    title: "New arrivals",
    message: "Smart watches, shoes, and kids books were added today.",
    date: "2026-06-17 18:45",
    unread: false
  },
  {
    id: "n4",
    type: "email",
    title: "Registration success email",
    message: "Welcome email and account setup tips were sent to your inbox.",
    date: "2026-06-16 08:20",
    unread: false
  }
];

export const users = [
  { id: "u1", name: "Priya R.", email: "priya@example.com", role: "Customer", status: "Active" },
  { id: "u2", name: "Suresh K.", email: "suresh@example.com", role: "Customer", status: "Active" },
  { id: "u3", name: "Store Admin", email: "admin@productsinpocket.in", role: "Admin", status: "Active" }
];

export const apiEndpoints: ApiEndpoint[] = [
  { method: "POST", path: "/api/auth/register", description: "Create user account and return OTP challenge.", body: "{ fullName, email, phone, password, acceptedTerms }" },
  { method: "POST", path: "/api/auth/login", description: "Email or username login. Returns mock JWT, refresh token, and user role.", body: "{ identifier, password, rememberMe }" },
  { method: "POST", path: "/api/auth/otp", description: "Verify registration or password-reset OTP.", body: "{ email, otp, purpose }" },
  { method: "POST", path: "/api/auth/forgot-password", description: "Send password reset OTP/email notification.", body: "{ email }" },
  { method: "GET", path: "/api/products", description: "List products with search, category, brand, price, rating, and sort filters." },
  { method: "POST", path: "/api/products", description: "Admin add product endpoint placeholder.", body: "{ name, category, brand, price, stock }" },
  { method: "GET", path: "/api/products/[slug]", description: "Fetch a single product with reviews, recommendations, and specs." },
  { method: "GET", path: "/api/search?q=rice", description: "Advanced search with product, category, suggestion, and recent-search style results." },
  { method: "POST", path: "/api/cart", description: "Calculate subtotal, coupon discount, taxes, delivery, and final amount.", body: "{ items, coupon }" },
  { method: "POST", path: "/api/orders", description: "Create checkout order with shipping and payment method.", body: "{ items, shipping, paymentMethod }" },
  { method: "GET", path: "/api/orders", description: "List current user orders." },
  { method: "PATCH", path: "/api/orders/[id]", description: "Cancel order or update order status." },
  { method: "GET", path: "/api/notifications", description: "Return user notifications for order updates, offers, products, and emails." },
  { method: "POST", path: "/api/reviews", description: "Submit rating, written review, and optional image URL.", body: "{ productSlug, rating, title, comment, image }" },
  { method: "GET", path: "/api/recommendations", description: "AI-ready recommendation endpoint based on category, sales, and rating." },
  { method: "POST", path: "/api/chatbot", description: "Support chatbot response for product, order, and refund questions.", body: "{ message }" },
  { method: "GET", path: "/api/admin/reports", description: "Admin metrics for users, orders, revenue, inventory, and reports." }
];

export const blogPosts: BlogPost[] = [
  {
    slug: "weekly-grocery-planning",
    title: "How to plan a weekly grocery basket without overspending",
    excerpt: "A simple Indian household checklist for fresh produce, staples, snacks, and cleaning essentials.",
    date: "2026-06-14",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=80",
    category: "Planning",
    content: [
      "Start with staples that do not change much: rice, atta, dal, oil, sugar, and salt. Keeping these topped up prevents emergency purchases at higher prices.",
      "Add fresh vegetables based on your meal plan for the next five to seven days. Choose durable produce like onions, potatoes, carrots, and tomatoes first.",
      "Finish the basket with breakfast, snacks, dairy, and household supplies. A saved monthly list makes repeat ordering faster."
    ]
  },
  {
    slug: "fresh-produce-storage",
    title: "Keep fruits and vegetables fresh for longer",
    excerpt: "Quick storage habits for tomatoes, onions, leafy greens, bananas, and apples.",
    date: "2026-06-10",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=1100&q=80",
    category: "Freshness",
    content: [
      "Separate ethylene-producing fruits like bananas and apples from leafy vegetables. This slows down ripening and helps greens stay crisp.",
      "Keep onions and potatoes in a cool, dry, ventilated basket.",
      "Wash leafy greens only before use. If they arrive damp, wrap them loosely in a clean towel before refrigeration."
    ]
  },
  {
    slug: "smart-staple-buying",
    title: "Smart ways to buy rice, atta, dal, and oil",
    excerpt: "How to balance bulk value, freshness, and storage space for monthly ration orders.",
    date: "2026-06-02",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1100&q=80",
    category: "Staples",
    content: [
      "Bulk buying works best for products your family consumes predictably.",
      "For pulses, rotate varieties so meals stay interesting.",
      "Check MRP, pack date, and unit price."
    ]
  }
];

export const pricingPlans = [
  {
    name: "Pickup",
    price: "Free",
    description: "Order online and collect from products in pocket.",
    features: ["Ready in 45 minutes", "No delivery fee", "Best for nearby customers"]
  },
  {
    name: "Local Delivery",
    price: "Rs. 29",
    description: "Same-day delivery for local pincodes.",
    features: ["Free over Rs. 999", "Packed by category", "Delivery slot selection"],
    highlighted: true
  },
  {
    name: "Plus Support",
    price: "Rs. 99/mo",
    description: "Priority support for repeat baskets and offer alerts.",
    features: ["Saved baskets", "Priority support", "Product price alerts"]
  }
];

export const adminStats = [
  { label: "Total Users", value: "8,420" },
  { label: "Total Orders", value: "18,906" },
  { label: "Total Revenue", value: "Rs. 42.8L" },
  { label: "Low Stock", value: "12" }
];

export const paymentMethods = ["UPI", "Credit Card", "Debit Card", "Net Banking", "Cash on Delivery"];
