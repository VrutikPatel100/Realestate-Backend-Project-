const mongoose = require("mongoose");

const Schema = require.Schema
const propertyVisitSchema = new mongoose.Schema(
  {
    propertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "property",
      required: true
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true
    },
    visitDate: {
      type: Date,
      required: true
    },
    visitTime: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["Requested", "Approved", "Completed"],
      default: "Requested"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("PropertyVisit", propertyVisitSchema);
