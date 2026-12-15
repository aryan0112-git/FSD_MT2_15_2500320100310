const mongoose = require("mongoose");
const Product = require("../models/Product");
const Order = require("../models/Order");
exports.placeOrder = async (req,res,next) => {
  try {
    const {userName,products}=req.body;
    if(!userName || !Array.isArray(products) || products.length===0) return res.status(400).json({success:false,message:"Provide userName and a non-empty products array"});
    const quantities=new Map();
    for(const item of products){
      const qty=Number(item.quantity);
      if(!mongoose.isValidObjectId(item.productId)||!Number.isInteger(qty)||qty<=0) return res.status(400).json({success:false,message:"Each item needs a valid productId and quantity greater than zero"});
      quantities.set(item.productId,(quantities.get(item.productId)||0)+qty);
    }
    const orderProducts=[]; let totalAmount=0;
    for(const [productId,quantity] of quantities){
      const product=await Product.findById(productId);
      if(!product) return res.status(404).json({success:false,message:`Product not found: ${productId}`});
      if(product.stock<quantity) return res.status(400).json({success:false,message:`Insufficient stock for ${product.productName}`});
      orderProducts.push({product:product._id,productName:product.productName,price:product.price,quantity});
      totalAmount+=product.price*quantity;
    }
    const reduced=[];
    for(const item of orderProducts){
      const updated=await Product.findOneAndUpdate({_id:item.product,stock:{$gte:item.quantity}},{$inc:{stock:-item.quantity}},{new:true});
      if(!updated){
        for(const old of reduced) await Product.findByIdAndUpdate(old.product,{$inc:{stock:old.quantity}});
        return res.status(400).json({success:false,message:"Stock changed during checkout. Please try again."});
      }
      reduced.push(item);
    }
    const data=await Order.create({userName,products:orderProducts,totalAmount,orderStatus:"Placed"});
    res.status(201).json({success:true,message:"Order placed successfully",data});
  } catch(e){next(e);}
};
exports.getOrders = async (req,res,next) => {
  try {const data=await Order.find().populate("products.product").sort({orderDate:-1});res.status(200).json({success:true,count:data.length,data});}
  catch(e){next(e);}
};
exports.getOrderById = async (req,res,next) => {
  try {
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({success:false,message:"Invalid order ID"});
    const data=await Order.findById(req.params.id).populate("products.product");
    if(!data) return res.status(404).json({success:false,message:"Order not found"});
    res.status(200).json({success:true,data});
  } catch(e){next(e);}
};
exports.updateOrderStatus = async (req,res,next) => {
  try {
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({success:false,message:"Invalid order ID"});
    const {orderStatus}=req.body;
    if(!["Placed","Shipped","Delivered"].includes(orderStatus)) return res.status(400).json({success:false,message:"Status must be Placed, Shipped or Delivered"});
    const data=await Order.findByIdAndUpdate(req.params.id,{orderStatus},{new:true,runValidators:true});
    if(!data) return res.status(404).json({success:false,message:"Order not found"});
    res.status(200).json({success:true,message:"Order status updated",data});
  } catch(e){next(e);}
};
