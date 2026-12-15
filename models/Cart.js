const mongoose = require("mongoose");
const itemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  quantity: { type: Number, required: true, min: 1 },
  addedAt: { type: Date, default: Date.now }
});
const schema = new mongoose.Schema({
  userName: { type: String, required: true, trim: true },
  products: [itemSchema]
}, { versionKey: false });
module.exports = mongoose.model("Cart", schema);
