const mongoose = require('mongoose');

const db = mongoose.connect(process.env.MONGO_URI).then(console.log("MongoDB is connected.")).catch((e)=>{
    console.log("Failed to connect mongoDB");
})


module.exports = db;