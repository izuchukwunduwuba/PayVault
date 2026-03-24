import { Schema, model } from "mongoose";

const notificationSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    title: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    product: {
      type: String,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },

  {
    timestamps: true,
  }
);

export default model("Notification", notificationSchema);
