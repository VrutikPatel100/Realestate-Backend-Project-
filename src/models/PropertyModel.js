const mongoose = require("mongoose")
const Schema = mongoose.Schema

const propertySchema = new Schema({

    propertyTitle: {
      type: String,
      required: true
      
    },
    propertyDescription: {
      type: String,
      required: true
    },
    propertyType: {
      type: String,
      enum: ["House", "Apartment", "Land", "Commercial"],
      required: true
    },
    listingType: {
      type: String,
      enum: ["Sale", "Rent"],
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    area: {
      type: Number,
      required: true
    },
    bedrooms: {
      type: Number,
      required: true
      
    },
    bathrooms: {
      type: Number,
      required: true
      
    },
    furnishing: {
      type: String,
      enum: ["Furnished", "SemiFurnished", "Unfurnished"],
      default: "Unfurnished",
      required: true

    },
    parking: {
      type: Boolean,
      default: false
    },
    amenities: [
      {
        type: String
      }
    ],
    images: [
      {
        type: String
      }
    ],
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    agentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    status: {
      type: String,
      enum: ["Available", "Sold", "Rented"],
      default: "Available"
    },
    approvalStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: false }
  }
);

module.exports = mongoose.model("property", propertySchema);
