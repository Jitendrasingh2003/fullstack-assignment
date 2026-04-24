require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const sampleProducts = [
  {
    name: 'CakeZone Walnut Brownie',
    productType: 'Foods',
    quantityStock: 200,
    mrp: 2000,
    sellingPrice: 1500,
    brandName: 'CakeZone',
    images: [],
    exchangeEligibility: true,
    isPublished: true
  },
  {
    name: 'CakeZone Choco Fudge Brownie',
    productType: 'Foods',
    quantityStock: 150,
    mrp: 2500,
    sellingPrice: 2000,
    brandName: 'CakeZone',
    images: [],
    exchangeEligibility: true,
    isPublished: false
  },
  {
    name: 'Premium Dark Chocolate Bar',
    productType: 'Foods',
    quantityStock: 500,
    mrp: 350,
    sellingPrice: 299,
    brandName: 'ChocoLux',
    images: [],
    exchangeEligibility: false,
    isPublished: true
  },
  {
    name: 'Organic Granola Mix',
    productType: 'Foods',
    quantityStock: 300,
    mrp: 599,
    sellingPrice: 449,
    brandName: 'NatureBites',
    images: [],
    exchangeEligibility: true,
    isPublished: true
  },
  {
    name: 'Wireless Bluetooth Earbuds',
    productType: 'Electronics',
    quantityStock: 100,
    mrp: 4999,
    sellingPrice: 3499,
    brandName: 'SoundWave',
    images: [],
    exchangeEligibility: true,
    isPublished: false
  },
  {
    name: 'Cotton Casual T-Shirt',
    productType: 'Clothing',
    quantityStock: 400,
    mrp: 999,
    sellingPrice: 699,
    brandName: 'UrbanWear',
    images: [],
    exchangeEligibility: true,
    isPublished: true
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Create sample user
    await User.create({
      email: 'acme@gmail.com',
      isVerified: true
    });
    console.log('Created sample user: acme@gmail.com');

    // Create sample products
    await Product.insertMany(sampleProducts);
    console.log(`Created ${sampleProducts.length} sample products`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
