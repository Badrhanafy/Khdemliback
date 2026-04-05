import mongoose from "mongoose";
const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  jobTitle: String,
  description: String,
  locationLink: String,
  profilephoto: String,
  coverphoto: String,
  phone: String,
  city: String,
  socialLinks: {
    facebook: String,
    instagram: String,
    twitter: String,
    linkedin: String
  }
});
export default mongoose.model("Profile",profileSchema)