const mongoose = require("mongoose");
require("dotenv").config();
const Product = require("./models/product");

const products = [
  { name: "Bread", price: 20, image: "/bakery.jpg", description: "Freshly baked bread, soft and warm from our bakery." },
  { name: "Cake", price: 1500, image: "/big cake.jpg", description: "Delicious cake made with high-quality ingredients." },
  { name: "Donut", price: 10, image: "/donut.jpg", description: "Sweet and buttery donuts, perfect for breakfast." }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Products seeded successfully");
    process.exit();
  } catch (err) {
    console.error("Seeding failed:", err.message);
    process.exit(1);
  }
};

seed();
