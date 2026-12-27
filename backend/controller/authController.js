const User=require('../models/user');
const bcrypt=require('bcryptjs');
const { check,validationResult  } = require("express-validator");

exports.getLogin=(req,res,next)=>{
console.log("login");
}


exports.postLogin = async (req, res, next) => {

    const { email, password } = req.body;

    try {

        const validUser = await User.findOne({ email });

        if (!validUser) {
            return res.status(422).json({
                message: "not a valid user"
            });
        }

        const match = await bcrypt.compare(password, validUser.password);

        if (!match) {
            return res.status(422).json({
                message: "password is incorrect"
            });
        }

        req.session.user = {
            id: validUser._id,
            userType: validUser.userType,
            email: validUser.email
        };

        await req.session.save();
        console.log("LOGIN SESSION ID:", req.sessionID);
console.log("LOGIN SESSION USER:", req.session.user);
        return res.status(200).json({
            message: "Login successful",
            user: {
                id: validUser._id,
                name: validUser.name,
                email: validUser.email,
                userType: validUser.userType
            }
        });

    } catch (err) {

        res.status(500).json({
            message: "Login failed",
            error: err.message
        });

    }
};

exports.postlogout = (req, res, next) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }
        res.json({
            message: "Logged out successfully"
        });
       
    });
};


exports.postsignUp = [
    check("name")
    .trim()
    .isLength({min:2})
    .withMessage("First Name should be at least 2 chars long")
    .matches(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)
    .withMessage("Name must contain only English letters and spaces"),

   check("bio")
    .trim(),

check("email")
.isEmail()
.withMessage("please enter valid email")
.normalizeEmail(),


check("password")
.isLength({min: 8})
.withMessage("Password should be atleast 8 characters long")
.matches(/[A-Z]/)
.withMessage("Password should contain atleast one uppercase letter")
.matches(/[a-z]/)
.withMessage("Password should contain atleast one lowercase letter")
.matches(/[0-9]/)
.withMessage("Password should contain atleast one number")
.matches(/[!@&]/)
.withMessage("Password should contain atleast one special character")
.trim(),


check("confirmPassword")
.trim()
.custom((value, {req}) => {
  if (value !== req.body.password) {
    throw new Error("Passwords do not match");
  }
  return true;
}),



check("userType")
.notEmpty()
.withMessage("Please select a user type")
.isIn(['guest', 'host'])
.withMessage("Invalid user type"),

async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({
            errors: errors.array()
        });
    }

    console.log("BODY:", req.body);
    const {  email, password,userType,name,bio } = req.body;

    try {

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(422).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            
            email,
            password: hashedPassword,
            userType,
            name,
            bio
        });

        res.status(201).json({
            message: "User registered successfully",
            user
        });

    } catch (err) {

        res.status(500).json({
            message: "Registration failed",
            error: err.message
        });

    }
}
];