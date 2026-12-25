const express=require("express");
const userController=require("../controller/userController");
const authMiddleware=require('../middleware/authMiddleware');

const userRouter = express.Router();

userRouter.get("/profile",authMiddleware.isLoggedIn,userController.getUser);

userRouter.put("/update/user",authMiddleware.isLoggedIn,userController.updateUser);

userRouter.delete("/delete/user",authMiddleware.isLoggedIn,userController.deleteUser);

module.exports=userRouter;