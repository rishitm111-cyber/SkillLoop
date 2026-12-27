
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const { check, validationResult } = require("express-validator");

// LOGIN
exports.getLogin = (req, res, next) => {
    res.json({
        message: "Login route is working"
    });
};

exports.postLogin = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        const normalizedEmail = email?.trim().toLowerCase();

        const validUser = await User.findOne({
            email: normalizedEmail
        });

        if (!validUser) {
            return res.status(422).json({
                message: "not a valid user"
            });
        }

        const match = await bcrypt.compare(
            password,
            validUser.password
        );

        if (!match) {
            return res.status(422).json({
                message: "password is incorrect"
            });
        }

        req.session.user = {
            id: validUser._id,
            email: validUser.email
        };

        await req.session.save();

        return res.status(200).json({
            message: "Login successful",
            user: {
                id: validUser._id,
                name: validUser.name,
                email: validUser.email
            }
        });

    } catch (err) {
        return res.status(500).json({
            message: "Login failed",
            error: err.message
        });
    }
};

// LOGOUT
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

// SIGNUP
exports.postsignUp = [
    check("name")
        .trim()
        .isLength({ min: 2 })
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
        .isLength({ min: 8 })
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
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error("Passwords do not match");
            }
            return true;
        }),

    async (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(422).json({
                errors: errors.array()
            });
        }

        const { email, password, name, bio } = req.body;

        try {
            const normalizedEmail = email.trim().toLowerCase();

            const existingUser = await User.findOne({
                email: normalizedEmail
            });

            if (existingUser) {
                return res.status(422).json({
                    message: "User already exists"
                });
            }

            const hashedPassword = await bcrypt.hash(password, 12);

            const user = await User.create({
                email: normalizedEmail,
                password: hashedPassword,
                name,
                bio
            });

            return res.status(201).json({
                message: "User registered successfully",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                }
            });

        } catch (err) {
            return res.status(500).json({
                message: "Registration failed",
                error: err.message
            });
        }
    }
];
