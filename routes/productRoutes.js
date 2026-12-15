const express = require('express');
const Product = require('../models/Product');
const router = express.Router();
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);
const fields = body => Object.fromEntries(['name','category','quantity','price','supplier'].filter(k => Object.hasOwn(body,k)).map(k => [k,body[k]]));
router.post('/', wrap(async (req,res) => {
  const product = await Product.create(fields(req.body));
  res.status(201).json(product);
}));
router.get('/', wrap(async (req,res) => {
  res.json(await Product.find().sort({createdAt:-1}));
}));
router.get('/:id', wrap(async (req,res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({message:'Product not found'});
  res.json(product);
}));
router.put('/:id', wrap(async (req,res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, {$set:fields(req.body)}, {new:true,runValidators:true});
  if (!product) return res.status(404).json({message:'Product not found'});
  res.json(product);
}));
router.delete('/:id', wrap(async (req,res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({message:'Product not found'});
  res.json({message:'Product deleted successfully'});
}));
module.exports = router;
