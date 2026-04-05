import express from "express";
import multer from "multer";
import path from "path";
import User from "../models/UserShema.js";
import { protect } from "../protect.js";
import Profile from "../models/ProfileShema.js";

// 1️⃣ Configure Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // folder li ghadi tstore fih images
  },
  filename: function (req, file, cb) {
    // create unique filename
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

// 2️⃣ File filter (only images)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error("Only images are allowed"));
  }
};

export const upload = multer({ storage, fileFilter, limits: { fileSize: 20 * 1024 * 1024 } }); // 20MB limit

// 3️⃣ Controller
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const profile = await Profile.findOne({ userId: req.user._id });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const exist = await Profile.findOne({ userId });

    if (exist) {
      return res.status(400).json({ message: "Profile already exists" });
    }

    // images paths
    const coverPhoto = req.files?.coverPhoto ? req.files.coverPhoto[0].path : null;
    const profilePhoto = req.files?.profilePhoto ? req.files.profilePhoto[0].path : null;

   const profile = await Profile.create({
  userId,
  jobTitle: req.body.jobTitle,
  description: req.body.description,
  city: req.body.city,
  phone: req.body.phone,
  locationLink: req.body.locationLink,
  coverphoto: coverPhoto,
  profilephoto: profilePhoto
});

    res.status(201).json(profile);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const router = express.Router();

router.get("/profile", protect, getProfile);

// Upload multiple files with field names: 'coverPhoto' and 'profilePhoto'
router.post("/profile", protect, upload.fields([
  { name: "coverPhoto", maxCount: 1 },
  { name: "profilePhoto", maxCount: 1 }
]), createProfile);

export default router;