const mongoose=require('mongoose');

const userSchema=mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    userType:{
        type: String,
        enum: ['guest', 'host'],
        required: true,
    },
    name:{
        type: String,
        required: true,
        trim: true
    },
    bio:{
        type: String,
        default:"",
        trim: true
    },
    skillsOffered: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Skill"
        }
    ],

    skillsWanted: [
        {
          type: mongoose.Schema.Types.ObjectId,
            ref: "Skill"
        }
    ]
});

userSchema.set("toJSON", {
    transform: (doc, ret) => {
        delete ret.password;
        return ret;
    }
});

const User=mongoose.model('User',userSchema);

module.exports=User;


