const express = require('express');
const { connectDB } = require('./db');
const router = require('./router/empRouter');
const methodOverride = require('method-override');
const app = express()
connectDB()
app.set("view engine","ejs")
app.use(methodOverride("_method"))
app.use(express.json())
app.use(express.urlencoded({extended:true}))







app.use("/",router)
app.listen(4000,()=>{
    console.log("running..");
    
})