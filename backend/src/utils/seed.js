// Optional helper: seeds a few demo products for local development.
// Run with: npm run seed  (make sure MONGO_URI is set in .env and a seller user already exists)
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

const run = async () => {
  await connectDB();

  const seller = await User.findOne({ role: "seller" });
  if (!seller) {
    console.log("⚠️  No seller user found. Sign up as a seller in the app first, then re-run this script.");
    process.exit(0);
  }

  const sampleProducts = [
    {
      name: "Aurora Wireless Headphones",
      description: "Immersive sound with active noise cancellation and 40-hour battery life.",
      category: "Electronics",
      brand: "Aurora",
      price: 129.99,
      discountPrice: 99.99,
      stock: 50,
      images: [
        { url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=90", publicId: "" },
        { url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=90", publicId: "" },
        { url: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=90", publicId: "" },
      ],
      tags: ["headphones", "wireless", "audio"],
    },
    {
      name: "Nimbus Running Sneakers",
      description: "Lightweight, breathable running shoes with responsive cushioning.",
      category: "Fashion",
      brand: "Nimbus",
      price: 89.99,
      stock: 80,
      images: [
        { url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=90", publicId: "" },
        { url: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=90", publicId: "" },
        { url: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=1200&q=90", publicId: "" },
      ],
      tags: ["shoes", "running", "sports"],
    },
    {
      name: "Lumen Smart Desk Lamp",
      description: "Adjustable LED desk lamp with app control and wireless charging base.",
      category: "Home",
      brand: "Lumen",
      price: 49.99,
      stock: 120,
      images: [
        { url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=90", publicId: "" },
        { url: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=90", publicId: "" },
        { url: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=90", publicId: "" },
      ],
      tags: ["lamp", "smart-home", "office"],
    },
    {
      name: "ChefPro Induction Cooktop", description: "Precise temperature control and a compact glass cooking surface.", category: "Kitchen", subCategory: "Induction Cooktops", brand: "ChefPro", price: 89.99, stock: 35,
      images: [{ url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["induction", "cooktop", "stove", "kitchen appliance"],
    },
    {
      name: "BlendMax Kitchen Blender", description: "High-speed countertop blender for smoothies, sauces and everyday prep.", category: "Kitchen", subCategory: "Blenders", brand: "BlendMax", price: 59.99, stock: 45,
      images: [{ url: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["blender", "mixer", "kitchen appliance"],
    },
    {
      name: "CrispWave Air Fryer", description: "Digital air fryer with adjustable temperature and family-size basket.", category: "Kitchen", subCategory: "Air Fryers", brand: "CrispWave", price: 109.99, stock: 28,
      images: [{ url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["air fryer", "kitchen appliance"],
    },
    {
      name: "ToastMate 4-Slice Toaster", description: "Four-slot toaster with browning controls and removable crumb tray.", category: "Kitchen", subCategory: "Toasters", brand: "ToastMate", price: 39.99, stock: 40,
      images: [{ url: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["toaster", "kitchen appliance"],
    },
    {
      name: "BrewCraft Coffee Maker", description: "Programmable drip coffee maker for fresh coffee at home.", category: "Kitchen", subCategory: "Coffee Makers", brand: "BrewCraft", price: 74.99, stock: 32,
      images: [{ url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["coffee maker", "espresso", "kitchen appliance"],
    },
    {
      name: "AquaHeat Electric Kettle", description: "Fast-boil stainless steel electric kettle with auto shut-off.", category: "Kitchen", subCategory: "Electric Kettles", brand: "AquaHeat", price: 29.99, stock: 60,
      images: [{ url: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["kettle", "electric kettle", "kitchen appliance"],
    },
    {
      name: "MicroChef Microwave Oven", description: "Compact microwave oven with preset cooking modes.", category: "Kitchen", subCategory: "Microwave Ovens", brand: "MicroChef", price: 139.99, stock: 22,
      images: [{ url: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["microwave", "oven", "kitchen appliance"],
    },
    {
      name: "RiceEase Digital Rice Cooker", description: "Non-stick digital rice cooker with keep-warm function.", category: "Kitchen", subCategory: "Rice Cookers", brand: "RiceEase", price: 49.99, stock: 34,
      images: [{ url: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["rice cooker", "kitchen appliance"],
    },
    {
      name: "FreshPress Slow Juicer", description: "Slow-speed juicer designed for fruit and vegetable juice.", category: "Kitchen", subCategory: "Juicers", brand: "FreshPress", price: 99.99, stock: 18,
      images: [{ url: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["juicer", "kitchen appliance"],
    },
    {
      name: "GrindPro Mixer Grinder", description: "Multi-jar mixer grinder for everyday chopping and grinding.", category: "Kitchen", subCategory: "Mixer Grinders", brand: "GrindPro", price: 69.99, stock: 26,
      images: [{ url: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["mixer grinder", "grinder", "kitchen appliance"],
    },
    {
      name: "FrostLine Double-Door Refrigerator", description: "Energy-conscious double-door refrigerator with adjustable shelves.", category: "Appliances", subCategory: "Refrigerators", brand: "FrostLine", price: 699.99, stock: 12,
      images: [{ url: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["refrigerator", "fridge", "home appliance"],
    },
    {
      name: "WashWell Front-Load Washing Machine", description: "Front-load washing machine with multiple fabric-care cycles.", category: "Appliances", subCategory: "Washing Machines", brand: "WashWell", price: 549.99, stock: 14,
      images: [{ url: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["washing machine", "washer", "home appliance"],
    },
    {
      name: "SparkClean Dishwasher", description: "Quiet dishwasher with flexible racks and efficient wash cycles.", category: "Appliances", subCategory: "Dishwashers", brand: "SparkClean", price: 479.99, stock: 9,
      images: [{ url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["dishwasher", "home appliance"],
    },
    {
      name: "BreezeCool Split Air Conditioner", description: "Inverter split AC with adjustable cooling modes.", category: "Appliances", subCategory: "Air Conditioners", brand: "BreezeCool", price: 599.99, stock: 16,
      images: [{ url: "https://images.unsplash.com/photo-1631545806609-8b6b6b1f4f42?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["air conditioner", "ac", "home appliance"],
    },
    {
      name: "DustAway Cordless Vacuum Cleaner", description: "Cordless vacuum cleaner with multi-surface cleaning attachments.", category: "Appliances", subCategory: "Vacuum Cleaners", brand: "DustAway", price: 189.99, stock: 20,
      images: [{ url: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["vacuum cleaner", "home appliance"],
    },
    {
      name: "AirFlow Smart Ceiling Fan", description: "Quiet ceiling fan with remote speed and timer controls.", category: "Appliances", subCategory: "Ceiling Fans", brand: "AirFlow", price: 119.99, stock: 25,
      images: [{ url: "https://images.unsplash.com/photo-1631545806609-8b6b6b1f4f42?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["ceiling fan", "fan", "home appliance"],
    },
    {
      name: "PureSpring Water Purifier", description: "Multi-stage water purifier for everyday home use.", category: "Appliances", subCategory: "Water Purifiers", brand: "PureSpring", price: 159.99, stock: 19,
      images: [{ url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=90", publicId: "" }], tags: ["water purifier", "water filter", "home appliance"],
    },
  ];

  let seededCount = 0;
  for (const p of sampleProducts) {
    const existing = await Product.findOne({ name: p.name });
    if (existing) {
      Object.assign(existing, p);
      await existing.save();
    } else {
      await Product.create({ ...p, seller: seller._id });
    }
    seededCount += 1;
  }

  console.log(`✅ Upserted ${seededCount} demo products for seller ${seller.name}`);
  await mongoose.disconnect();
  process.exit(0);
};

run();
