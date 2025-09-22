import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const user = new Schema({
    firstName:{
        type: String
    },
    lastName:{
        type: String
    },
    email:{
        type: String,
        require: true
    },
    password:{
        type: String,
        require: true
    },
    phoneNumber:{
        type: String
    },
    communicationType:{
        type: String,
        enum:["email","phone"]  
    },
    notificationPreference:{
        type: String,
        enum:["inApp","email","phone","whatsapp"]
    },
    role:{
        type: String,
        enum:["customer","agent","supervisor","admin"],
        default:"customer"
    }
},{
    timestamps:true
});


//for hashing password.
user.pre("save", async function (next) {

    //if the modified field is not password simply don't run the line 46, just return.
    if(!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10)
    next()
})

//for comapring password at the time of login.
user.methods.isPasswordCorrect = async function(password) {
    return await bcrypt.compare(password, this.password);
}


user.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            firstName: this.firstName
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}


user.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

export const User = mongoose.model("user",user);