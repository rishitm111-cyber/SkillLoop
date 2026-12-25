const express=require('express');

const authRouter=express.Router();
const authController=require('../controller/authController');

authRouter.get('/login',authController.getLogin);
authRouter.post('/login',authController.postLogin);
authRouter.post('/signup',authController.postsignUp);
authRouter.post('/logout',authController.postlogout);


module.exports=authRouter;