const mongoose = require("mongoose")

const favoritePropertySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true
    },
    propertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }
)

module.exports = mongoose.model("FavoriteProperty", favoritePropertySchema)
