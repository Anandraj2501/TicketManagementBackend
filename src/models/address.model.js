import mongoose, { Schema } from "mongoose";

const addressSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: "user", // reference to User model
    required: true,
  },
  fullName: {
    type: String,
    required: true,
  },
  addressLine1: {
    type: String,
    required: true,
  },
  addressLine2: {
    type: String,
  },
  city: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  postalCode: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
  },
  defaultAddress: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

export const Address = mongoose.model("address", addressSchema);
