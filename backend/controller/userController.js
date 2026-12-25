const User=require('../models/user');
const skillController=require('../controller/skillController');
const connectionController=require('../controller/connectionController');
const Skill=require('../models/skill');

exports.getUser= (req, res) => {
const id=req.session.user.id;

 User.findById(id).select("-password").then((user)=>{
     res.json(user);
    }).
    catch((err)=>{
      res.status(500).json({
          message: "Error finding user",
          error: err.message
      });
    })
  }


  exports.updateUser = (req, res) => {
    const user_id = req.session.user.id;

    User.findById(user_id)
        .then((user) => {

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            // Update only the fields sent by frontend
            if (req.body.name !== undefined) {
                user.name = req.body.name;
            }

            if (req.body.bio !== undefined) {
                user.bio = req.body.bio;
            }

            if (req.body.email !== undefined) {
                user.email = req.body.email.trim().toLowerCase();
            }

            return user.save()
                .then(() => {
                    res.status(200).json({
                        message: "User updated successfully",
                        user: user
                    });
                })
                .catch((err) => {

                    // Duplicate email error
                    if (err.code === 11000) {
                        return res.status(409).json({
                            message: "Email already exists"
                        });
                    }

                    res.status(500).json({
                        message: "User not updated",
                        error: err.message
                    });
                });
        })
        .catch((err) => {
            res.status(500).json({
                message: "Error updating user",
                error: err.message
            });
        });
};

exports.deleteUser = (req, res) => {
    const user_id = req.session.user.id;
    
    User.findByIdAndDelete(user_id)
        .then((user) => {
            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }
            req.session.destroy((err) => {
                if (err) {
                    return res.status(500).json({
                        message: "User deleted, but session destruction failed"
                    });
                }
                return res.status(200).json({
                    message: "User deleted successfully"
                });
            });
        })
        .catch((err) => {
            res.status(500).json({
                message: "Error deleting user",
                error: err.message
            });
        });
    
    };
    
// const User = require("../models/user");

exports.getDashboard = async (req, res, next) => {

    const userId = req.session.user.id;

    const user = await User.findById(userId);

    return res.status(200).json({
        user: user
    });
};