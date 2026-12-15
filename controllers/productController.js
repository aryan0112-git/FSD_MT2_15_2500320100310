const mongoose = require("mongoose");
const Product = require("../models/Product");
exports.createProduct = async (req, res, next) => {
  try {
    const { productName, category, price, stock, description } = req.body;
    if (!productName || !category || price === undefined || stock === undefined)
      return res.status(400).json({ success:false, message:"productName, category, price and stock are required" });
    if (Number(price) <= 0 || Number(stock) < 0 || !Number.isInteger(Number(stock)))
      return res.status(400).json({ success:false, message:"Price must be greater than zero and stock a non-negative integer" });
    const product = await Product.create({ productName, category, price, stock, description });
    res.status(201).json({ success:true, message:"Product created", data:product });
  } catch (e) { next(e); }
};
exports.getProducts = async (req,res,next) => {
  try { const data = await Product.find().sort({createdAt:-1}); res.status(200).json({success:true,count:data.length,data}); }
  catch(e){next(e);}
};
exports.getProductById = async (req,res,next) => {
  try {
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({success:false,message:"Invalid product ID"});
    const data=await Product.findById(req.params.id);
    if(!data) return res.status(404).json({success:false,message:"Product not found"});
    res.status(200).json({success:true,data});
  } catch(e){next(e);}
};
exports.updateProduct = async (req,res,next) => {
  try {
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({success:false,message:"Invalid product ID"});
    if(req.body.price!==undefined && Number(req.body.price)<=0) return res.status(400).json({success:false,message:"Price must be greater than zero"});
    if(req.body.stock!==undefined && (Number(req.body.stock)<0 || !Number.isInteger(Number(req.body.stock)))) return res.status(400).json({success:false,message:"Stock must be a non-negative integer"});
    const data=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
    if(!data) return res.status(404).json({success:false,message:"Product not found"});
    res.status(200).json({success:true,message:"Product updated",data});
  } catch(e){next(e);}
};
exports.deleteProduct = async (req,res,next) => {
  try {
    if(!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({success:false,message:"Invalid product ID"});
    const data=await Product.findByIdAndDelete(req.params.id);
    if(!data) return res.status(404).json({success:false,message:"Product not found"});
    res.status(200).json({success:true,message:"Product deleted"});
  } catch(e){next(e);}
};
