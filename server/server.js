const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const db = require('./config/db.config');
const cors = require('cors');


app.use(cors());
app.use(express.json())
app.use(express.urlencoded({extended:true}));
app.get("/",(req,res)=>{
    res.send("home page")
})
app.use('/auth', require('./routes/auth'))
app.use('/cart', require('./routes/cart'))
app.use('/checkout', require('./routes/checkOut'))
app.use('/products', require('./routes/product'))
app.use('/profile', require('./routes/profile'))


app.listen(3000,()=>{
    console.log("Server is running...")
})