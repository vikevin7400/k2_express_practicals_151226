const empModel = require("../model/empModel")


const displayEmp = async (req,resp) => {
    try {
       const result =  await empModel.find();
        resp.render("home",{result})
    } catch (error) {
        console.log(error);
           
    }
}


const addForm = async (req,resp) => {
    resp.render("add")
}


const addEmp = async (req,resp) => {
    try {
        const {name,sal,dept} = req.body
        await empModel.create({name,sal,dept})
        resp.redirect("/")
    } catch (error) {
        console.log(error);
        
    }
}

const deleteEmp = async (req,resp) => {
    try {
        await empModel.findByIdAndDelete(req.params.id)
        resp.redirect("/")
    } catch (error) {
        console.log(error);
        
    }
}

const editForm = async (req,resp) => {
   try {
     const result =await empModel.findById(req.params.id)
     resp.render("edit",{result})
   } catch (error) {
    
   }
    
}

const editEmp = async (req,resp) => {
    try {
         await empModel.findByIdAndUpdate(req.params.id,req.body)
        resp.redirect("/")
        
    } catch (error) {
        console.log(error);
        
    }
}


module.exports = {addEmp,addForm,displayEmp,deleteEmp,editForm,editEmp}