const express = require('express');
const { fetchProducts } = require('../utils/fetchProducts');
const router = express.Router();


router.get('/', async (req,res)=>{
    try {

        const product = await fetchProducts();
        res.json(product); 
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'Failed to fetch Product'});
    }
})


module.exports = router;