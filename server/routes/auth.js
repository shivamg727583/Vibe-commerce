const express = require('express');
const userModel = require('../models/user.model');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


router.post("/register",async (req,res)=>{
    try {
         const {name, email, password} = req.body;
   
        if(!name ||!email || !password){
            return res.status(400).json({message:'Missing fields'});
        }


         const existing = await userModel.find({email});
         if(!existing){
            return res.status(400).json({message:"User is already registered"});
         }
        const hashed = await bcrypt.hash(password,10);
         const user = await userModel.create({
            name,email, 
            password:hashed
         })

         return res.status(200).json({message:'Register successfully'});

    } catch (error) {
        console.log(error)
        res.status(400).json({message:'Failed to register'});
    }
})


router.post("/login",async(req,res)=>{
    const {email,password} = req.body;
    try {

        if(!email||!password){
            return res.status(400).json({message:"Missing field"});
        }

        const user = await userModel.findOne({email});
        if(!user){
            return res.status(400).json({message:'Email or Password is wrong'});
        }
        
      const isMatch = await bcrypt.compare(password, user.password);
      
      if(!isMatch){
        return res.status(400).json({message:'Email or Password is wrong'});
      }

      const token = jwt.sign({userId:user._id,email:user.email}, process.env.JWT_SECRET, {expiresIn:'7d'});

      res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
        
    } catch (error) {
        console.error(error);
     res.status(500).json({ message: 'Server error' });
    }

})






module.exports = router;