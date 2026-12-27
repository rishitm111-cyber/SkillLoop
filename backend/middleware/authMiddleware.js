 exports.isLoggedIn = (req, res, next) => {

    console.log("PROFILE SESSION ID:", req.sessionID);
    console.log("PROFILE SESSION USER:", req.session.user);
    if(req.session.user){

        next();
    }
    else{
      return res.status(401).json({
            message: "Please login first"
        }); 
    }
};
exports.isHost = (req, res, next) => {
    const host=req.session.user.userType;
     if(host==="host"){
        next();
     }
     else{
        return res.status(403).json({
            message:"Not a host"
        })
     }
    };
    
   
