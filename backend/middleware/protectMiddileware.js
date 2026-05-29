// const jwt=require('jsonwebtoken')
// const User=require('../models/User')

// const protect=async(req,res,next)=>{
//     let token;

//     if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
//         try {
//             token=req.headers.authorization.split(" ")[1];

//             const decoded=jwt.verify(token,process.env.JWT_SECRET);

//             req.user = await User.findById(decoded.userId).select("-password");            next()
//         } catch (error) {
//              return res.status(401).json({ message: "Not authorized, token failed" });
//     }
//   }

//   if (!token) {
//     return res.status(401).json({ message: "No token, authorization denied" });
//   }
       
// }
    
// module.exports = { protect };





const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await User.findById(decoded.userId).select("-password");

      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      // 🚨 BLOCK CHECK ADDED HERE
      if (user.isBlocked) {
        return res.status(403).json({
          message: "Your account is blocked by admin",
        });
      }

      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({ message: "Token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }
};

module.exports = { protect };