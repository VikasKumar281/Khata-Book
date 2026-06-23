const mongoose = require("mongoose");

const entrySchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: [
        "JCB Profit",
        "JCB Investment",
        "Labour Investment",
        "Work Timing",
        "Money Lent",
        "Money Borrowed",
      ],
    },

    date: {
      type: Date,
      required: true,
    },

    amount: {
      type: Number,
      default: 0,
    },

    startTime: {
      type: String,
      default: "",
    },

    endTime: {
      type: String,
      default: "",
    },

    hoursWorked: {
      type: Number,
      default: 0,
    },

    ratePerHour: {
      type: Number,
      default: 0,
    },

    earnings: {
      type: Number,
      default: 0,
    },

    note: {
      type: String,
      default: "",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Entry",
  entrySchema
);