const mongoose = require('mongoose');

const connectDB = async () => {
    mongoose.connect("mongodb://localhost:27017/k2_bs").then(() => {
        console.log("connected..");
        
    }).catch((err) => {
        console.log(err);
        
    });
}

module.exports = {connectDB}