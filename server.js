require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const errorHandler = require("./middleware/errorHandler");
const app = express();
app.use(express.json());
app.get("/", (req, res) => res.status(200).json({ message: "E-Commerce Management API is running" }));
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: "API route not found" }));
app.use(errorHandler);
const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`)))
.catch(error => { console.error("Unable to start server:", error.message); process.exit(1); });
