import mongoose, { Schema } from "mongoose";

const ticketSchema = new Schema({
  serviceType: {
    type: String,
    enum: ["technical", "billing", "general", "other"], // you can adjust types
    required: true,
  },
  priority: {
    type: String,
    enum: ["high", "medium", "low"],
    default: "medium",
  },
  dueDate: {
    type: Date,
  },
  slaTime: {
    type: Number, // in hours or minutes, depending on your logic
  },
  comments: {
    type: String,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
  },
  name: {
    type: String,
    required: true,
  },
  ticketStatus: {
    type: String,
    enum: ["waiting", "assigned", "in-progress", "resolved", "closed", "suspended"],
    default: "waiting",
  },
  resolutionNotes: {
    type: String,
  },
  ticketOwner: {
    type: Schema.Types.ObjectId,
    ref: "user", // referencing your User schema
  },
  suspendedCount: {
    type: Number,
    default: 0,
  },
  completionStatus: {
    type: Boolean,
    default: false,
  },
  attachment: [String],
}, {
  timestamps: true,
});

export const Ticket = mongoose.model("ticket", ticketSchema);
