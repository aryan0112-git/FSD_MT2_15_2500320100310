const mongoose = require("mongoose");
const Product = require("../models/Product");
const Cart = require("../models/Cart");
exports.addToCart = async (req,res,next) => {
  try {
    const {userName,productId,quantity}=req.body, qty=Number(quantity);
    if(!userName || !productId || !Number.isInteger(qty) || qty<=0) return res.status(400).json({success:false,message:"Provide userName, productId and quantity greater than zero"});
    if(!mongoose.isValidObjectId(productId)) return res.status(400).json({success:false,message:"Invalid product ID"});
    const product=await Product.findById(productId);
    if(!product) return res.status(404).json({success:false,message:"Product does not exist"});
    if(qty>product.stock) return res.status(400).json({success:false,message:"Requested quantity exceeds available stock"});
    let cart=await Cart.findOne({userName:userName.trim()});
    if(!cart) cart=new Cart({userName:userName.trim(),products:[]});
    const existing=cart.products.find(x=>x.product.toString()===productId);
    if(existing){ if(existing.quantity+qty>product.stock) return res.status(400).json({success:false,message:"Cart quantity exceeds available stock"}); existing.quantity+=qty; }
    else cart.products.push({product:productId,quantity:qty});
    await cart.save(); await cart.populate("products.product");
    res.status(201).json({success:true,message:"Product added to cart",data:cart});
  } catch(e){next(e);}
};
exports.getCart = async (req,res,next) => {
  try {
    const data=await Cart.findOne({userName:req.params.userName}).populate("products.product");
    if(!data) return res.status(404).json({success:false,message:"Cart not found for this user"});
    res.status(200).json({success:true,data});
  } catch(e){next(e);}
};
exports.updateCartItem = async (req,res,next) => {
  try {
    const qty=Number(req.body.quantity);
    if(!Number.isInteger(qty)||qty<=0) return res.status(400).json({success:false,message:"Quantity must be greater than zero"});
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({success:false,message:"Invalid cart item ID"});
    const cart=await Cart.findOne({"products._id":req.params.id});
    if(!cart) return res.status(404).json({success:false,message:"Cart item not found"});
    const item=cart.products.id(req.params.id), product=await Product.findById(item.product);
    if(!product) return res.status(404).json({success:false,message:"Product no longer exists"});
    if(qty>product.stock) return res.status(400).json({success:false,message:"Quantity exceeds available stock"});
    item.quantity=qty; await cart.save(); await cart.populate("products.product");
    res.status(200).json({success:true,message:"Cart quantity updated",data:cart});
  } catch(e){next(e);}
};
exports.removeCartItem = async (req,res,next) => {
  try {
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({success:false,message:"Invalid cart item ID"});
    const cart=await Cart.findOne({"products._id":req.params.id});
    if(!cart) return res.status(404).json({success:false,message:"Cart item not found"});
    cart.products.pull({_id:req.params.id}); await cart.save();
    res.status(200).json({success:true,message:"Item removed from cart",data:cart});
  } catch(e){next(e);}
};
