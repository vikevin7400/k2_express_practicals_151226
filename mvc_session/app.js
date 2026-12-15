const express = require('express');
const { connectDB } = require('./db');
const router = require('./router/userRouter');
const session = require('express-session');


connectDB()

const app = express()
app.set("view engine","ejs")
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(session({
    secret:"test",
    resave:false,
    saveUninitialized:false
}))




app.use("/",router)

app.listen(4000,()=>{
    console.log("running...");
    
})