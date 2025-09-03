// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Protein', 'Supplement', 'Medicine', 'Vitamin', 'Others'] },
  subCategory: { type: String, trim: true }, // optional: e.g., Whey, Creatine, Multivitamin
  description: { type: String, required: true },
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  images: [{ type: String }], // URLs from Cloudinary or S3
  stock: { type: Number, required: true },
  brand: { type: String, trim: true },
  tags: [{ type: String }], // for search optimization
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
