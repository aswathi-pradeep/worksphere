const mongoose=require('mongoose')

const userSchema= new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
        },
        email:{
            type:String,
            required:true,
            unique:true,
        },
        password:{
            type:String,
            required:true,
        },
        phone:{
            type:String,
            default: ""
        },

        bio: {
            type: String,
            default: ""
        },
        skills: {
          type: [String],
          default: []
        },

        profilePic: {
           type: String,
           default: "",
        },
        dob: {
          type: Date,
        },
       
        company: String,   
        
        country: String,   

        otp:String,

        isVerified:{
            type:Boolean,
            default:false
    },
    otpExpire:Date,
        role:{
            type:String,
            enum:["client","freelancer","admin"],
            default:"freelancer",
        },
        wallet: {
         type: Number,
         default: 0
        },
        spent: {
          type: Number,
          default: 0
        },
        isBlocked: {
          type: Boolean,
          default: false,
        },

        address: String,
        city: String,
        state: String,
        title: String,
     },
     {timestamps:true}
);
module.exports=mongoose.model("User",userSchema)