import express from "express";
const router = express.Router();
import { createProfile,upload  } from "../controllers/profile.js";
router.post("/create", upload.fields([
  { name: "coverPhoto", maxCount: 1 },
  { name: "profilePhoto", maxCount: 1 }
]), createProfile)
export default router;