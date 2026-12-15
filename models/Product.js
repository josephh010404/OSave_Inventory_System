const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 0, validate: Number.isInteger },
  price: { type: Number, required: true, min: 0 },
  supplier: { type: String, default: '' }
}, { timestamps: true });
module.exports = mongoose.model('Product', schema);
