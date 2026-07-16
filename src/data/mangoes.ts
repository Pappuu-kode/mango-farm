export interface MangoVariety {
  id: string;
  name: string;
  description: string;
  season: string;
  sweetness: number;
  fiber: number;
  bestFor: string[];
  weight: string;
  pricePerKg: number;
  inStock: boolean;
  image: string;
  badge?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  avatar: string;
  verified: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  weight: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  features: string[];
  popular?: boolean;
  badge?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  aspectRatio: string;
}

export const mangoVarieties: MangoVariety[] = [
  {
    id: "rupali",
    name: "Rupali",
    description:
      "The queen of mangoes. Rupali is a premium variety known for its exquisite sweetness, smooth skin, and buttery flesh. Each bite melts in your mouth with an intoxicating aroma.",
    season: "May - June",
    sweetness: 95,
    fiber: 15,
    bestFor: ["Gifting", "Desserts", "Fresh Eating"],
    weight: "300-400g",
    pricePerKg: 350,
    inStock: true,
    image: "/mango-rupali.jpg",
    badge: "Best Seller",
  },
  {
    id: "haribhanga",
    name: "Haribhanga",
    description:
      "Aromatic and rich, Haribhanga is cherished for its deep golden color and intense tropical flavor. This heritage variety from Chittagong is a true gem of organic farming.",
    season: "June - July",
    sweetness: 90,
    fiber: 25,
    bestFor: ["Fresh Eating", "Juicing", "Kids"],
    weight: "250-350g",
    pricePerKg: 300,
    inStock: true,
    image: "/mango-haribhanga.jpg",
  },
  {
    id: "himsagar",
    name: "Himsagar",
    description:
      "Named after the mythical Himalayan river, Himsagar delivers a refreshing, honey-sweet taste with minimal fiber. Perfect for those who love a clean, smooth mango experience.",
    season: "May - June",
    sweetness: 92,
    fiber: 10,
    bestFor: ["Desserts", "Kids", "Fresh Eating"],
    weight: "200-300g",
    pricePerKg: 320,
    inStock: true,
    image: "/mango-himsagar.jpg",
    badge: "Premium",
  },
  {
    id: "langra",
    name: "Langra",
    description:
      "A beloved heirloom variety with a distinctive lemon-yellow skin. Langra offers a unique, sweet-tart flavor profile that mango connoisseurs absolutely adore.",
    season: "July - August",
    sweetness: 85,
    fiber: 20,
    bestFor: ["Fresh Eating", "Juicing", "Cooking"],
    weight: "250-350g",
    pricePerKg: 280,
    inStock: true,
    image: "/mango-langra.jpg",
  },
  {
    id: "amrapali",
    name: "Amrapali",
    description:
      "A dwarf variety named after the legendary courtesan of ancient India. Amrapali packs incredibly intense sweetness in a compact, deep orange fruit with smooth, fiber-free flesh.",
    season: "June - July",
    sweetness: 88,
    fiber: 12,
    bestFor: ["Kids", "Desserts", "Fresh Eating"],
    weight: "150-250g",
    pricePerKg: 340,
    inStock: true,
    image: "/mango-amrapali.jpg",
  },
  {
    id: "fazli",
    name: "Fazli",
    description:
      "The gentle giant of mangoes. Fazli produces impressively large fruits with a mild, pleasant sweetness. Ideal for families and those who prefer a less intense mango flavor.",
    season: "July - August",
    sweetness: 78,
    fiber: 30,
    bestFor: ["Juicing", "Cooking", "Fresh Eating"],
    weight: "400-600g",
    pricePerKg: 200,
    inStock: true,
    image: "/mango-fazli.jpg",
    badge: "Value Pick",
  },
  {
    id: "gopalbhog",
    name: "Gopalbhog",
    description:
      "A small, exquisitely sweet variety that was once reserved for royalty. Gopalbhog means 'food of Krishna' and delivers a divine, saffron-tinged flesh that is unforgettable.",
    season: "May - June",
    sweetness: 93,
    fiber: 18,
    bestFor: ["Desserts", "Gifting", "Fresh Eating"],
    weight: "150-200g",
    pricePerKg: 380,
    inStock: true,
    image: "/mango-gopalbhog.jpg",
    badge: "Rare Find",
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    name: "Fatima Rahman",
    rating: 5,
    date: "2 weeks ago",
    text: "Absolutely the best mangoes I've ever tasted! The Rupali variety was like eating liquid gold. My whole family is hooked. The packaging was beautiful too.",
    avatar: "/reviewer-1.jpg",
    verified: true,
  },
  {
    id: "2",
    name: "Karim Uddin",
    rating: 5,
    date: "1 month ago",
    text: "Ordered 10 KG for our restaurant in Dhaka. The quality was exceptional. Every single mango was perfectly ripe and delicious. We've made this our official supplier.",
    avatar: "/reviewer-2.jpg",
    verified: true,
  },
  {
    id: "3",
    name: "Nusrat Jahan",
    rating: 5,
    date: "3 weeks ago",
    text: "As a health-conscious mom, I was looking for truly organic mangoes for my kids. This farm delivers on every promise. Chemical-free, naturally ripened, and absolutely heavenly.",
    avatar: "/reviewer-3.jpg",
    verified: true,
  },
  {
    id: "4",
    name: "Ahsan Habib",
    rating: 5,
    date: "5 days ago",
    text: "Sent a gift box to my parents in Sylhet. They were moved to tears by the quality. The Himsagar variety was pure perfection. Thank you for keeping traditions alive.",
    avatar: "/reviewer-4.jpg",
    verified: true,
  },
  {
    id: "5",
    name: "Tasnim Ahmed",
    rating: 4,
    date: "1 week ago",
    text: "The Gopalbhog mangoes are extraordinary. So unique and flavorful. Delivery was prompt and the mangoes arrived in perfect condition. Highly recommended!",
    avatar: "/reviewer-5.jpg",
    verified: true,
  },
  {
    id: "6",
    name: "Rafiq Hasan",
    rating: 5,
    date: "2 months ago",
    text: "We ordered bulk mangoes for our hotel buffet. Guests were raving about the quality. The Amrapali and Langra varieties were especially popular. Outstanding service.",
    avatar: "/reviewer-6.jpg",
    verified: true,
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "single",
    name: "Taste Pack",
    weight: "1 KG",
    price: 350,
    features: [
      "1 KG Premium Mangoes",
      "Choose your variety",
      "Eco-friendly packaging",
      "Same-day harvest",
    ],
  },
  {
    id: "family",
    name: "Family Pack",
    weight: "5 KG",
    price: 1500,
    originalPrice: 1750,
    discount: "14% OFF",
    features: [
      "5 KG Mixed Varieties",
      "3-4 different types",
      "Premium gift box",
      "Ripening guide included",
      "Free delivery in Chittagong",
    ],
    popular: true,
    badge: "Most Popular",
  },
  {
    id: "premium",
    name: "Premium Box",
    weight: "10 KG",
    price: 2800,
    originalPrice: 3500,
    discount: "20% OFF",
    features: [
      "10 KG All Premium Varieties",
      "5-7 different types",
      "Luxury wooden crate",
      "Personalized note",
      "Free delivery nationwide",
      "Ripe & ready guarantee",
    ],
    badge: "Best Value",
  },
  {
    id: "wholesale",
    name: "Wholesale",
    weight: "50+ KG",
    price: 0,
    features: [
      "Bulk pricing available",
      "Custom varieties",
      "Restaurant & hotel supply",
      "Corporate gifting",
      "Scheduled deliveries",
      "Dedicated account manager",
    ],
  },
];

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "Are your mangoes truly 100% organic?",
    answer:
      "Absolutely. Our mangoes are grown on our family-owned farm in Chittagong using traditional organic farming methods. We use zero synthetic pesticides, herbicides, or fertilizers. Our farm is certified organic, and we follow strict natural growing practices passed down through three generations.",
  },
  {
    id: "2",
    question: "How do you ensure the mangoes arrive fresh?",
    answer:
      "We harvest mangoes fresh every morning and pack them within hours. Each mango is carefully hand-picked at the perfect stage of maturity, cushioned in eco-friendly packaging, and shipped via temperature-controlled logistics. Most orders arrive within 24-48 hours of harvest.",
  },
  {
    id: "3",
    question: "When are mangoes naturally ripened?",
    answer:
      "Unlike commercial farms that use calcium carbide or ethylene gas, our mangoes ripen naturally on the tree or in our traditional straw-lined ripening rooms. This takes longer but produces mangoes with superior flavor, aroma, and nutritional value.",
  },
  {
    id: "4",
    question: "Do you deliver across Bangladesh?",
    answer:
      "Yes! We deliver nationwide across Bangladesh. Orders within Chittagong city arrive same-day or next-day. Dhaka and major cities receive deliveries within 24-48 hours. Remote areas within 3-5 business days. We offer free delivery for orders above 5 KG.",
  },
  {
    id: "5",
    question: "What payment methods do you accept?",
    answer:
      "We accept Cash on Delivery (COD), bKash, Nagad, Rocket, bank transfers, and all major credit/debit cards. For wholesale orders, we also offer net-15 and net-30 payment terms for verified businesses.",
  },
  {
    id: "6",
    question: "Can I return mangoes if I'm not satisfied?",
    answer:
      "Your satisfaction is our priority. If you receive damaged or unsatisfactory mangoes, contact us within 24 hours of delivery with photos, and we'll either replace your order or provide a full refund. We stand behind the quality of every mango we send.",
  },
  {
    id: "7",
    question: "How should I store mangoes at home?",
    answer:
      "If your mangoes are slightly unripe, leave them at room temperature for 2-3 days. Once ripe, store them in the refrigerator for up to 5 days. For the best flavor, let refrigerated mangoes come to room temperature before eating. Never freeze whole mangoes.",
  },
  {
    id: "8",
    question: "Do you offer corporate gifting?",
    answer:
      "Yes! We create beautiful custom gift boxes for corporate events, weddings, Eid celebrations, and special occasions. Our corporate gifting includes premium packaging, personalized messages, and bulk pricing. Contact us for a custom quote.",
  },
];

export const galleryItems: GalleryItem[] = [
  { id: "1", title: "Golden Hour in the Orchard", category: "Orchard", aspectRatio: "4/3" },
  { id: "2", title: "Morning Harvest", category: "Harvest", aspectRatio: "3/4" },
  { id: "3", title: "Fresh from the Tree", category: "Harvest", aspectRatio: "1/1" },
  { id: "4", title: "Premium Packaging", category: "Packaging", aspectRatio: "4/3" },
  { id: "5", title: "Organic Farm View", category: "Orchard", aspectRatio: "16/9" },
  { id: "6", title: "Quality Inspection", category: "Quality", aspectRatio: "3/4" },
  { id: "7", title: "Wooden Basket Display", category: "Display", aspectRatio: "1/1" },
  { id: "8", title: "Drone View of Farm", category: "Orchard", aspectRatio: "16/9" },
  { id: "9", title: "Hand-Picked Perfection", category: "Harvest", aspectRatio: "4/3" },
  { id: "10", title: "Mango Sorting", category: "Quality", aspectRatio: "3/4" },
  { id: "11", title: "Sunrise at the Farm", category: "Orchard", aspectRatio: "16/9" },
  { id: "12", title: "Gift Box Collection", category: "Packaging", aspectRatio: "1/1" },
];

export const harvestSteps = [
  {
    step: 1,
    title: "Growing",
    description: "Our mango trees thrive in the rich, alluvial soil of Chittagong, nurtured by monsoon rains and tropical sunshine.",
    duration: "January - March",
    icon: "Sprout",
  },
  {
    step: 2,
    title: "Flowering",
    description: "Delicate mango blossoms blanket the orchard, attracting natural pollinators in our pesticide-free environment.",
    duration: "March - April",
    icon: "Flower",
  },
  {
    step: 3,
    title: "Fruiting",
    description: "Tiny mangoes begin to form, carefully monitored by our experienced farmers who know every tree by heart.",
    duration: "April - May",
    icon: "Cherry",
  },
  {
    step: 4,
    title: "Natural Ripening",
    description: "Our mangoes ripen naturally on the tree or in traditional straw-lined rooms — no chemicals, no shortcuts.",
    duration: "May - July",
    icon: "Sun",
  },
  {
    step: 5,
    title: "Hand Harvest",
    description: "Each mango is hand-picked at peak ripeness by our skilled harvesters, ensuring perfect quality in every fruit.",
    duration: "Harvest Season",
    icon: "Hand",
  },
  {
    step: 6,
    title: "Quality Check",
    description: "Every mango passes through a rigorous 5-point quality inspection before being approved for packaging.",
    duration: "Same Day",
    icon: "CheckCircle",
  },
  {
    step: 7,
    title: "Careful Packaging",
    description: "Premium eco-friendly packaging with cushioning ensures your mangoes arrive in perfect condition.",
    duration: "Same Day",
    icon: "Package",
  },
  {
    step: 8,
    title: "Fast Delivery",
    description: "Temperature-controlled logistics deliver your fresh mangoes within 24-48 hours of harvest.",
    duration: "1-3 Days",
    icon: "Truck",
  },
];

export const deliveryZones = [
  { zone: "Chittagong City", time: "Same Day", fee: "Free" },
  { zone: "Chittagong District", time: "Next Day", fee: "Free" },
  { zone: "Dhaka", time: "24-48 Hours", fee: "150 TK" },
  { zone: "Sylhet", time: "48-72 Hours", fee: "200 TK" },
  { zone: "Rajshahi", time: "48-72 Hours", fee: "200 TK" },
  { zone: "Khulna", time: "48-72 Hours", fee: "200 TK" },
  { zone: "Rangpur", time: "72 Hours", fee: "250 TK" },
  { zone: "Barishal", time: "72 Hours", fee: "250 TK" },
  { zone: "Mymensingh", time: "72 Hours", fee: "250 TK" },
  { zone: "All Bangladesh", time: "3-5 Days", fee: "Varies" },
];
