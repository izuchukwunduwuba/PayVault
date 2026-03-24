import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstname: {
      type: String,
    },
    lastname: {
      type: String,
    },
    matricNo: {
      type: String,
    },
    phone: {
      type: String,
    },
    gender: {
      type: String,
    },
    pass: {
      type: String,
      default: "",
    },
    password: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    refreshToken: String,
    avatar: {
      name: {
        type: String,
      },
      fileId: {
        type: String,
      },
      url: {
        type: String,
      },
    },
    lastLogin: { type: Date, default: Date.now },
    dob: { type: Date },
    isActive: { type: Boolean, default: false },
    isSubmit: { type: Boolean },
    isPasswordReset: { type: Boolean, default: false },

    courses: {
      type: Array,
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);
