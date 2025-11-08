const express = require('express');
const auth = require('../middleware/AuthMiddleware');
const router = express.Router();


router.get("/",auth,async(req,res)=>{
    const data = req.user;
    res.json(data)
})




module.exports = router;