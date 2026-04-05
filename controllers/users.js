import User from "../models/UserShema.js";
import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
const genereateToken = (id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn:"7d"
    })
}
export const getUsers = async(req,res)=>{

        const users = await User.find()
        if(users){
            res.json({
                message:"users were collected",
                data:users
            })
        }
}
export  const registerUser = async(req,res)=>{
    const {name,email,password} = req.body;
    try {
        const existingUser = await User.findOne({email})
        const hashed = await bcrypt.hash(password,10)
        if(existingUser){
            res.json({
                message:"a user with this email already exists"
            })
        }
        const user = await User.create({
            name:name,
            email:email,
            password:hashed
        })
        res.json({
            message:"user created successfully",
            data:user,
            token:genereateToken(user._id)
        })
    } catch (error) {
        console.log(error);
        
    }

}
export const LoginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "wrong login credentials"
      });
    }

    const ismatch = await bcrypt.compare(password, user.password);

    if (!ismatch) {
      return res.status(400).json({
        message: "wrong login credentials"
      });
    }

    const token = genereateToken(user._id);

    
    res.cookie("token", token, {
      httpOnly: true,       // 🔥 مايتقراش من JS
      secure: false,        // true فـ production (https)
      sameSite: "lax",      // أو "none" إلا كانو domains مختلفين
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.json({
      message: "login successful",
      user: {
        _id: user._id,
        email: user.email
      }
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};
/////// user by  token
export const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // get user
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();

  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
// Logout user
export const logoutUser = (req, res) => {
  
  res.cookie("token", "", {
    httpOnly: true,
    secure: false, 
    expires: new Date(0),
    sameSite: "lax"
  });

  res.json({ message: "Logout successful" });
};
