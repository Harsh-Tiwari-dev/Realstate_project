import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    propertyType: {
      type: String,
      enum: ["house", "apartment", "villa", "land", "commercial"],
      required: true
    },

    bedrooms: {
      type: Number,
      default: 0
    },

    bathrooms: {
      type: Number,
      default: 0
    },

    images: [{
      type: String
    }],

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: ["available", "reserved", "sold"],
      default: "available"
    }
  },
  { timestamps: true }
);

const Property = mongoose.model("Property", propertySchema);

export default Property;