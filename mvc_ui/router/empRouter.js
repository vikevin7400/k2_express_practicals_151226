const express = require('express');
const { displayEmp, addForm, addEmp, deleteEmp, editForm, editEmp } = require('../controller/empController');

const router = express.Router()

router.get("/",displayEmp)
router.get("/addForm",addForm)
router.post("/add",addEmp)
router.delete("/delete/:id",deleteEmp)
router.get("/edit/:id",editForm)
router.patch("/edit/:id",editEmp)
module.exports  = router