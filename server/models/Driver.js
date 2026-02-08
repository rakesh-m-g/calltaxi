const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    googleId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    email: {
      type: String,
      trim: true
    },
    photo: {
      type: String,
      trim: true
    },
    profileComplete: {
      type: Boolean,
      default: false
    },
    isOnline: {
      type: Boolean,
      default: false
    },
    phone: {
      type: String,
      required: function () {
        return this.profileComplete;
      },
      trim: true
    },
    vehicleType: {
      type: String,
      required: function () {
        return this.profileComplete;
      },
      enum: ["taxi", "auto", "car", "bike", "other"]
    },
    vehicleNumber: {
      type: String,
      required: function () {
        return this.profileComplete;
      },
      trim: true
    },
    placeName: {
      type: String,
      trim: true
    },
    serviceRadius: {
      type: Number,
      required: function () {
        return this.profileComplete;
      }
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        required: function () {
          return this.profileComplete;
        }
      },
      coordinates: {
        type: [Number],
        required: function () {
          return this.profileComplete;
        }
      }
    }
  },
  { timestamps: true }
);

// 2dsphere index required for GeoJSON point queries.
driverSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Driver", driverSchema);
