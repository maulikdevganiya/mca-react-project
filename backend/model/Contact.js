import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  mobile: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  reply: {
    type: String,
    default: "",
  },
  reply_date: {
    type: Date,
  },
  status: {
    type: String,
    enum: ["replied", "pending"],
    default: "pending",
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

// Update the updated_at timestamp before saving
contactSchema.pre("save", function (next) {
  this.updated_at = Date.now();
  next();
});

const Contact = mongoose.model("Contact", contactSchema);
export default Contact;
