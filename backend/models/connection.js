
const mongoose=require("mongoose");

const connectionSchema=mongoose.Schema({
    sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    },
    receiver:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    },
    status:{
        type:String,
        enum:["Accepted","Pending","Rejected"],
        default: "Pending",
        required:true
    },
    meetingLink: {
        type: String,
        default: ""
    }
});


const Connection=mongoose.model("connection",connectionSchema);

module.exports=Connection;