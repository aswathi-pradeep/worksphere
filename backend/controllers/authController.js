const User = require("../models/User");
const bcrypt = require("bcryptjs");
const transporter=require('../config/mailer')
const jwt = require("jsonwebtoken");
const crypto=require('crypto')
const generateOtp=()=>{
    return Math.floor(100000+Math.random()*900000).toString();
}



exports.signup=async(req,res)=>{
    try{
        const {name,email,password,phone,role}=req.body;
        if(!name ||!email||!password){
            return res.status(400).json({message:"all field are required"})
        }
        const userExist=await User.findOne({email})
            if(userExist){
                 return res.status(400).json({message:"user already exist"})
            }
        const hashedpassword=await bcrypt.hash(password,10)
        
        
        const otp = generateOtp();

        const user = new User({
            name,
            email,
            password: hashedpassword,
            otp, 
            phone,
            role,
            isVerified: false,
         });

await user.save();

        await transporter.sendMail({
            from:process.env.EMAIL,
            to:email,
            subject:"Verify the Email",
            text:`your otp is ${otp}`
        })

        res.status(200).json({message:"signup successfully"})

    }catch(error){
        res.status(500).json({message:"server error",error})
        console.log(error)

    }
}




exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.isVerified = true;
    user.otp = null;

    await user.save();

    res.status(200).json({ message: "Email verified successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};




exports.login=async(req,res)=>{
    try {
        
        const {email,password}=req.body;
        const user=await User.findOne({email})

        if(!user){
             return res.status(400).json({message:"invalid credentials"})
           } 
        
        if (user.isBlocked) {
           return res.status(403).json({ message: "Your account is blocked by admin",});
        }
         
        //   if(!user.isVerified){
        //       return res.status(400).json({message:"please verify your email"})
        //   } 

       if (!user.isVerified) {
  return res.status(400).json({
    message: "Account not verified",
    needVerification: true,
    email: user.email
  });
}
          const passwordMatch=await bcrypt.compare(password,user.password)
          if(!passwordMatch){
            return res.status(400).json({message:"invalid credentials"})
          }
//creating token
          const token=jwt.sign(
            {userId:user._id ,role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
          );

          res.status(200).json({
            message:"user login successfully",
            token,
            role:user.role,
            user: {
              _id: user._id,
               name: user.name,
               email: user.email,
               profilePic: user.profilePic,
            },
        })
    } catch (error) {
      res.status(500).json({message:"server error",error})
      console.log(error)
    }
}




exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const otp = generateOtp();
    const hashedOtp = await bcrypt.hash(otp, 10);

    user.resetOtp = hashedOtp;
    user.resetOtpExpire = Date.now() + 5 * 60 * 1000;

    await user.save();

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Reset Password OTP",
      text: `Your OTP is ${otp} (valid 5 min)`,
    });

    res.json({ message: "OTP sent successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};   




exports.verifyResetOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "User not found" });

    if (!user.resetOtp || !user.resetOtpExpire) {
      return res.status(400).json({ message: "OTP not requested" });
    }

    if (Date.now() > user.resetOtpExpire) {
      return res.status(400).json({ message: "OTP expired" });
    }

    const isValid = await bcrypt.compare(otp, user.resetOtp);

    if (!isValid) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    res.json({ message: "OTP verified" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isValid = await bcrypt.compare(otp, user.resetOtp);

    if (!isValid) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetOtp = null;
    user.resetOtpExpire = null;

    await user.save();

    res.json({ message: "Password reset successful" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};



exports.resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const otp = generateOtp();
    const hashedOtp = await bcrypt.hash(otp, 10);

    user.otp = otp;
    user.otpExpire = Date.now() + 5 * 60 * 1000;

    await user.save();

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Resend OTP",
      text: `Your OTP is ${otp}`
    });

    return res.json({ message: "OTP resent successfully" });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
};