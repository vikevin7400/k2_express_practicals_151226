const { default: mongoose } = require("mongoose");

const empSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    sal:{
        type:Number,
        min:12900,
        required:true
    },
    dept:{
        type:String,
        enum:["it","sale","hr"],
        required:true
    }

}, {timstamps:true})

const empModel = mongoose.model("emp",empSchema)

module.exports = empModel