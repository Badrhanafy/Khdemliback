import express from 'express';
import cors from "cors";

import dotenv from 'dotenv'
import mongoose from 'mongoose';
import userRouter from "./router/users.js"
import cookieParser from 'cookie-parser';
import { protect } from './protect.js';
import ProfileRouter from "./router/profile.js"
import Profile from './models/ProfileShema.js';
///// upload imports
import fs from 'fs';
import path from 'path';
dotenv.config();
const app = express();
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json())
app.use(cookieParser());
const PORT = process.env.PORT;
const MONGOURL = process.env.mongodb_url;
app.use("/api/users",userRouter)
app.use("/api/profile",protect,ProfileRouter)
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
mongoose.connect(MONGOURL).then(()=>{
    console.log(`Connected to MongoDB`   );
    app.listen(PORT,()=>{
    console.log(`the app is running on port ${PORT}`);
})
}).catch((err)=>{
     console.log(err);
     
})
app.get("/api/users/me", protect, async (req, res) => {
  try {
    const user = req.user;

    const profile = await Profile.findOne({ userId: user._id });

    res.json({
      user,
      profile 
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


const uploadDir = path.join(process.cwd(), 'uploads');

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}
