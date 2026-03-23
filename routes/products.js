const express = require('express');
const router = express.Router();
const Product = require('../models/Product.js');
const authMiddleware = require('../middlewares/auth.js')

// GET    /api/products       → get all products (protected)
router.get('/', authMiddleware, async(req, res) => {
 try{
    const products = await Product.find();
    res.status(200).json(products)
 }
 catch(err){
    res.status(500).json({message: err.messsage})
 }
});

router.get('/:id', authMiddleware, async(req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if(!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

// POST   /api/products       → add product (protected)
router.post('/', authMiddleware, async(req, res) => {
try{
    const { name, price, quantity, category, description, image } = req.body;
    const newProduct = new Product({  name, price, quantity, category, description, image });
    await newProduct.save();
    res.status(201).json(newProduct);

}
catch(err){
    res.status(500).json({message: err.message})
}
});
  


// PUT    /api/products/:id   → update product (protected)
router.put('/:id', authMiddleware, async(req, res) => {
    try{
  const product = await Product.findById(req.params.id);
    if(!product){
    return res.status(404).json("Product not found")
  }
  product.name = req.body.name;
product.price = req.body.price;
product.quantity = req.body.quantity;
product.category = req.body.category;
product.description = req.body.description;
product.image = req.body.image;
await product.save();
res.status(200).json(product);

    }
    catch(err){
        res.status(500).json({message: err.message})
    }
})
// DELETE /api/products/:id   → delete product (protected)
router.delete('/:id', authMiddleware, async(req, res) => {
    try{
const products = await Product.findById(req.params.id);
if(!products){
    return res.status(404).json("Product not found!")
}
await products.deleteOne(); 
res.status(200).json("Product deleted")
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
})


module.exports = router;