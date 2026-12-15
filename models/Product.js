const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  productName: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0.01 },
  stock: { type: Number, required: true, min: 0, validate: Number.isInteger },
  description: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
}, { versionKey: false });
module.exports = mongoose.model("Product", schema);
