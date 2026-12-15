const mongoose = require("mongoose");
const itemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  productName: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 }
}, { _id: false });
const schema = new mongoose.Schema({
  userName: { type: String, required: true, trim: true },
  products: { type: [itemSchema], required: true },
  totalAmount: { type: Number, required: true, min: 0 },
  orderStatus: { type: String, enum: ["Placed", "Shipped", "Delivered"], default: "Placed" },
  orderDate: { type: Date, default: Date.now }
}, { versionKey: false });
module.exports = mongoose.model("Order", schema);
