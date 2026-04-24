const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  productType: {
    type: String,
    required: [true, 'Product type is required'],
    enum: ['Foods', 'Electronics', 'Clothing', 'Beauty', 'Home & Garden', 'Sports', 'Books', 'Other']
  },
  quantityStock: {
    type: Number,
    required: [true, 'Quantity stock is required'],
    min: [0, 'Stock cannot be negative']
  },
  mrp: {
    type: Number,
    required: [true, 'MRP is required'],
    min: [0, 'MRP cannot be negative']
  },
  sellingPrice: {
    type: Number,
    required: [true, 'Selling price is required'],
    min: [0, 'Selling price cannot be negative']
  },
  brandName: {
    type: String,
    required: [true, 'Brand name is required'],
    trim: true
  },
  images: [{
    type: String
  }],
  exchangeEligibility: {
    type: Boolean,
    default: false
  },
  isPublished: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
