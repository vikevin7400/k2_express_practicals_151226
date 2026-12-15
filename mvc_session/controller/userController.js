const session = require("express-session");
const usersModel = require("../model/userModel")
const bcryptjs = require('bcryptjs');


const regForm = async (req,resp) => {
    resp.render("register")
}

const register = async (req,resp) => {
    try {
        const {name,email,password} = req.body
        const hashPassword =await bcryptjs.hash(password,10)
        await usersModel.create({name,name,password:hashPassword})
        resp.redirect("/login")
    } catch (error) {
        console.log(error);
        
    }

        
}
const logForm = async (req,resp) => {
    resp.render("login")
}

const login = async (req,resp) => {
    try {
        const {name,password} = req.body
        const user = await usersModel.findOne({name})
        if (user && (await bcryptjs.compare(password, user.password))) {
            req.session.name = req.body.name
            resp.redirect("/dashboard") 
        } else {
            resp.redirect("/login")     
        }
    } catch (error) {
        console.log(error);
        
    }
}

const dashboard = async (req,resp) => {
    try {
        if (req.session.name) {
            resp.render("dashboard",{name:req.session.name})

            
        } else {
            resp.redirect("/login")
            
        }
    } catch (error) {
        console.log(error);
        
    }
}
const logout = async (req,resp) => {
    req.session.destroy(()=>{
        resp.redirect("/login")
    })
}

module.exports = {regForm,register,logForm,login,logout,dashboard}