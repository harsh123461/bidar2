import { drizzle } from "drizzle-orm/mysql2";
import {
  users,
  restaurants,
  foodItems,
  products,
  newsArticles,
} from "./drizzle/schema.js";

const db = drizzle(process.env.DATABASE_URL);

// Sample data
const sampleRestaurants = [
  {
    name: "Bidar Biryani House",
    description: "Authentic Bidar biryani and traditional Hyderabadi cuisine",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    rating: "4.8",
    deliveryTime: 30,
    deliveryFee: 4000,
    minOrder: 20000,
    cuisineType: "Biryani, Hyderabadi",
    address: "Gumpa, Bidar",
    latitude: "17.3569",
    longitude: "77.5244",
    isOpen: true,
  },
  {
    name: "South Indian Delights",
    description: "Crispy dosas, idlis, and traditional South Indian breakfast",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    rating: "4.6",
    deliveryTime: 25,
    deliveryFee: 3000,
    minOrder: 15000,
    cuisineType: "South Indian",
    address: "Mailoor, Bidar",
    latitude: "17.3600",
    longitude: "77.5300",
    isOpen: true,
  },
  {
    name: "Shivnagar Spice Kitchen",
    description: "North Indian curries and tandoori specialties",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    rating: "4.5",
    deliveryTime: 35,
    deliveryFee: 4500,
    minOrder: 25000,
    cuisineType: "North Indian",
    address: "Shivnagar, Bidar",
    latitude: "17.3650",
    longitude: "77.5350",
    isOpen: true,
  },
  {
    name: "Naubad Chai & Snacks",
    description: "Quick bites, chai, and traditional snacks",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    rating: "4.3",
    deliveryTime: 20,
    deliveryFee: 2000,
    minOrder: 10000,
    cuisineType: "Snacks, Chai",
    address: "Naubad, Bidar",
    latitude: "17.3700",
    longitude: "77.5400",
    isOpen: true,
  },
  {
    name: "Bidar Vegetarian Palace",
    description: "Pure vegetarian cuisine with regional specialties",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    rating: "4.7",
    deliveryTime: 28,
    deliveryFee: 3500,
    minOrder: 18000,
    cuisineType: "Vegetarian",
    address: "Gumpa, Bidar",
    latitude: "17.3580",
    longitude: "77.5250",
    isOpen: true,
  },
];

const sampleFoodItems = [
  // Bidar Biryani House
  {
    restaurantId: 1,
    name: "Chicken Biryani",
    description: "Fragrant basmati rice with tender chicken pieces",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 25000,
    category: "Biryani",
    isVegetarian: false,
    isAvailable: true,
    preparationTime: 20,
  },
  {
    restaurantId: 1,
    name: "Mutton Biryani",
    description: "Rich and aromatic mutton biryani",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 35000,
    category: "Biryani",
    isVegetarian: false,
    isAvailable: true,
    preparationTime: 25,
  },
  // South Indian Delights
  {
    restaurantId: 2,
    name: "Masala Dosa",
    description: "Crispy dosa with spiced potato filling",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 8000,
    category: "Dosa",
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 10,
  },
  {
    restaurantId: 2,
    name: "Idli Sambar",
    description: "Soft idlis with sambar and chutney",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 6000,
    category: "Idli",
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 8,
  },
  {
    restaurantId: 2,
    name: "Roti with Curry",
    description: "Soft roti with butter chicken or paneer curry",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 12000,
    category: "Roti",
    isVegetarian: false,
    isAvailable: true,
    preparationTime: 15,
  },
  // Shivnagar Spice Kitchen
  {
    restaurantId: 3,
    name: "Tandoori Chicken",
    description: "Marinated chicken cooked in tandoor",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 20000,
    category: "Tandoori",
    isVegetarian: false,
    isAvailable: true,
    preparationTime: 20,
  },
  {
    restaurantId: 3,
    name: "Paneer Tikka",
    description: "Grilled paneer pieces with spices",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 15000,
    category: "Tandoori",
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 15,
  },
  // Naubad Chai & Snacks
  {
    restaurantId: 4,
    name: "Samosa",
    description: "Crispy samosa with tamarind chutney",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 3000,
    category: "Snacks",
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 5,
  },
  {
    restaurantId: 4,
    name: "Chai",
    description: "Hot masala chai",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 1000,
    category: "Beverages",
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 3,
  },
  // Bidar Vegetarian Palace
  {
    restaurantId: 5,
    name: "Vegetable Biryani",
    description: "Aromatic vegetable biryani with seasonal vegetables",
    image: "https://images.unsplash.com/photo-1589985643862-8633ac404b7f?w=400",
    price: 18000,
    category: "Biryani",
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 20,
  },
];

const sampleProducts = [
  // Clothing
  {
    name: "Blue Cotton T-Shirt",
    description: "Comfortable cotton t-shirt in blue",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    price: 30000,
    originalPrice: 45000,
    category: "Clothing",
    subcategory: "T-Shirts",
    stock: 50,
    rating: "4.2",
    reviews: 15,
    isAvailable: true,
  },
  {
    name: "Black Formal Pants",
    description: "Premium black formal pants",
    image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400",
    price: 80000,
    originalPrice: 120000,
    category: "Clothing",
    subcategory: "Pants",
    stock: 30,
    rating: "4.5",
    reviews: 22,
    isAvailable: true,
  },
  {
    name: "White Casual Shirt",
    description: "Light white casual shirt for everyday wear",
    image: "https://images.unsplash.com/photo-1598033129519-c90900bc9de1?w=400",
    price: 35000,
    originalPrice: 50000,
    category: "Clothing",
    subcategory: "Shirts",
    stock: 40,
    rating: "4.3",
    reviews: 18,
    isAvailable: true,
  },
  {
    name: "Navy Blue Jeans",
    description: "Comfortable navy blue denim jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400",
    price: 60000,
    originalPrice: 90000,
    category: "Clothing",
    subcategory: "Pants",
    stock: 35,
    rating: "4.4",
    reviews: 25,
    isAvailable: true,
  },
  // Daily Essentials - Groceries
  {
    name: "Basmati Rice (5kg)",
    description: "Premium quality basmati rice",
    image: "https://images.unsplash.com/photo-1586985289688-cacf913bb194?w=400",
    price: 50000,
    originalPrice: 60000,
    category: "Daily Essentials",
    subcategory: "Groceries",
    stock: 100,
    rating: "4.6",
    reviews: 45,
    isAvailable: true,
  },
  {
    name: "Wheat Flour (2kg)",
    description: "Pure wheat flour for daily cooking",
    image: "https://images.unsplash.com/photo-1586985289688-cacf913bb194?w=400",
    price: 15000,
    originalPrice: 20000,
    category: "Daily Essentials",
    subcategory: "Groceries",
    stock: 80,
    rating: "4.5",
    reviews: 35,
    isAvailable: true,
  },
  {
    name: "Cooking Oil (1L)",
    description: "Pure vegetable cooking oil",
    image: "https://images.unsplash.com/photo-1586985289688-cacf913bb194?w=400",
    price: 18000,
    originalPrice: 25000,
    category: "Daily Essentials",
    subcategory: "Groceries",
    stock: 60,
    rating: "4.4",
    reviews: 28,
    isAvailable: true,
  },
  // Daily Essentials - Household
  {
    name: "Laundry Detergent (500g)",
    description: "Powerful laundry detergent powder",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400",
    price: 8000,
    originalPrice: 12000,
    category: "Daily Essentials",
    subcategory: "Household",
    stock: 120,
    rating: "4.3",
    reviews: 40,
    isAvailable: true,
  },
  {
    name: "Dish Soap (500ml)",
    description: "Effective dish washing liquid",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400",
    price: 5000,
    originalPrice: 8000,
    category: "Daily Essentials",
    subcategory: "Household",
    stock: 150,
    rating: "4.2",
    reviews: 32,
    isAvailable: true,
  },
  {
    name: "Toilet Paper (12 rolls)",
    description: "Soft and strong toilet paper",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400",
    price: 12000,
    originalPrice: 16000,
    category: "Daily Essentials",
    subcategory: "Household",
    stock: 200,
    rating: "4.5",
    reviews: 55,
    isAvailable: true,
  },
];

const sampleNews = [
  {
    title: "Bidar Fort Restoration Project Begins",
    content: "The historic Bidar Fort undergoes major restoration work to preserve its architectural heritage.",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400",
    category: "events",
    author: "Bidar News Team",
    source: "Bidar Local News",
    isPinned: true,
  },
  {
    title: "Job Fair at Bidar Industrial Area",
    content: "Major job fair scheduled for next month with 500+ positions available across various sectors.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    category: "jobs",
    author: "Employment Bureau",
    source: "Bidar Jobs",
    isPinned: true,
  },
  {
    title: "Local Elections Schedule Announced",
    content: "Municipal elections will be held next quarter with new voting centers established.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    category: "politics",
    author: "Election Commission",
    source: "Bidar Politics",
    isPinned: false,
  },
  {
    title: "Weather Alert: Heavy Rainfall Expected",
    content: "Meteorological department warns of heavy rainfall in the coming week. Residents advised to take precautions.",
    image: "https://images.unsplash.com/photo-1534274988757-a28bf1a4c817?w=400",
    category: "emergencies",
    author: "Weather Department",
    source: "Bidar Safety",
    isPinned: true,
  },
  {
    title: "Bidar Tech Summit 2024",
    content: "Annual tech summit bringing together innovators and entrepreneurs from across the region.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    category: "events",
    author: "Tech Community",
    source: "Bidar Events",
    isPinned: false,
  },
  {
    title: "New Hospital Wing Opens",
    content: "State-of-the-art hospital wing inaugurated to provide better healthcare services to residents.",
    image: "https://images.unsplash.com/photo-1576091160550-112173f31c77?w=400",
    category: "general",
    author: "Health Department",
    source: "Bidar News",
    isPinned: false,
  },
];

async function seed() {
  try {
    console.log("Starting database seed...");

    // Insert restaurants
    console.log("Inserting restaurants...");
    for (const restaurant of sampleRestaurants) {
      await db.insert(restaurants).values(restaurant);
    }

    // Insert food items
    console.log("Inserting food items...");
    for (const item of sampleFoodItems) {
      await db.insert(foodItems).values(item);
    }

    // Insert products
    console.log("Inserting products...");
    for (const product of sampleProducts) {
      await db.insert(products).values(product);
    }

    // Insert news articles
    console.log("Inserting news articles...");
    for (const article of sampleNews) {
      await db.insert(newsArticles).values(article);
    }

    console.log("✅ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
