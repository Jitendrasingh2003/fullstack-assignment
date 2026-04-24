const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '..', 'uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) return cb(null, true);
    cb(new Error('Only image files are allowed'));
  }
});

// GET /api/products - Get all products
router.get('/', async (req, res) => {
  try {
    const { search, type, page = 1, limit = 20 } = req.query;
    
    let query = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brandName: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (type) {
      query.productType = type;
    }

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Product.countDocuments(query);

    res.json({
      products,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/products/:id - Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/products - Create product
router.post('/', upload.array('images', 5), [
  body('name').notEmpty().withMessage('Product name is required'),
  body('productType').notEmpty().withMessage('Product type is required'),
  body('quantityStock').isNumeric().withMessage('Quantity stock must be a number'),
  body('mrp').isNumeric().withMessage('MRP must be a number'),
  body('sellingPrice').isNumeric().withMessage('Selling price must be a number'),
  body('brandName').notEmpty().withMessage('Brand name is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, productType, quantityStock, mrp, sellingPrice, brandName, exchangeEligibility } = req.body;
    
    const images = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    const product = new Product({
      name,
      productType,
      quantityStock: parseInt(quantityStock),
      mrp: parseFloat(mrp),
      sellingPrice: parseFloat(sellingPrice),
      brandName,
      images,
      exchangeEligibility: exchangeEligibility === 'true' || exchangeEligibility === 'Yes'
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/products/:id - Update product
router.put('/:id', upload.array('images', 5), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { name, productType, quantityStock, mrp, sellingPrice, brandName, exchangeEligibility, existingImages } = req.body;

    // Handle existing images
    let images = [];
    if (existingImages) {
      images = Array.isArray(existingImages) ? existingImages : JSON.parse(existingImages || '[]');
    }

    // Add new uploaded images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => `/uploads/${file.filename}`);
      images = [...images, ...newImages];
    }

    product.name = name || product.name;
    product.productType = productType || product.productType;
    product.quantityStock = quantityStock ? parseInt(quantityStock) : product.quantityStock;
    product.mrp = mrp ? parseFloat(mrp) : product.mrp;
    product.sellingPrice = sellingPrice ? parseFloat(sellingPrice) : product.sellingPrice;
    product.brandName = brandName || product.brandName;
    product.images = images.length > 0 ? images : product.images;
    product.exchangeEligibility = exchangeEligibility !== undefined 
      ? (exchangeEligibility === 'true' || exchangeEligibility === 'Yes') 
      : product.exchangeEligibility;

    await product.save();
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/products/:id - Delete product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Delete associated images
    product.images.forEach(img => {
      const filePath = path.join(__dirname, '..', img);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/products/:id/publish - Toggle publish status
router.patch('/:id/publish', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    product.isPublished = !product.isPublished;
    await product.save();
    
    res.json({ 
      message: product.isPublished ? 'Product published' : 'Product unpublished',
      product
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
