
const mongoose = require('mongoose');
require('dotenv').config();



const skillSchema=new mongoose.Schema({
    name:{type:String ,required:true,trim: true,unique: true},
    description: {
        type: String,
        default: ""
    
      }
});

const Skill=mongoose.model("Skill",skillSchema);

module.exports=Skill;
