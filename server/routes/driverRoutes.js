const express = require("express");
const Driver = require("../models/Driver");
const ApiError = require("../utils/ApiError");
const ERROR_CODES = require("../config/errorCodes");
const { verifyGoogleToken } = require("../utils/verifyGoogleToken");
const {
  validateRegister,
  validateNearby,
  validateGoogleLogin,
  validateDriverProfile,
  validateOnlineStatus
} = require("../middlewares/validateRequest");

const router = express.Router();

router.post("/google-login", validateGoogleLogin, async (req, res, next) => {
  try {
    const { idToken } = req.body;
    const payload = await verifyGoogleToken(idToken);

    const googleId = payload.sub;
    let driver = await Driver.findOne({ googleId });

    if (!driver) {
      driver = await Driver.create({
        googleId,
        name: payload.name || "",
        email: payload.email || "",
        photo: payload.picture || "",
        profileComplete: false,
        isOnline: false
      });
    }

    return res.json({
      success: true,
      data: {
        driverId: driver._id,
        googleId,
        profileComplete: Boolean(driver.profileComplete),
        name: driver.name || payload.name,
        email: driver.email || payload.email,
        photo: driver.photo || payload.picture,
        isOnline: Boolean(driver.isOnline)
      }
    });
  } catch (error) {
    return next(error);
  }
});

router.get("/profile", async (req, res, next) => {
  try {
    const { googleId } = req.query;

    if (!googleId) {
      return next(
        new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Google ID is required.", "googleId")
      );
    }

    const driver = await Driver.findOne({ googleId });
    if (!driver) {
      return next(new ApiError(404, ERROR_CODES.USER_NOT_FOUND, "Driver not found."));
    }

    return res.json({
      success: true,
      data: driver
    });
  } catch (error) {
    return next(error);
  }
});

router.post("/profile", validateDriverProfile, async (req, res, next) => {
  try {
    const {
      googleId,
      name,
      email,
      photo,
      phone,
      vehicleType,
      vehicleNumber,
      latitude,
      longitude,
      serviceRadius,
      placeName
    } = req.body;

    const payload = {
      googleId,
      name,
      email,
      photo,
      phone,
      vehicleType,
      vehicleNumber,
      placeName,
      serviceRadius,
      profileComplete: true,
      location: {
        type: "Point",
        coordinates: [longitude, latitude]
      }
    };

    const driver = await Driver.findOneAndUpdate(
      { googleId },
      payload,
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return res.status(201).json({
      success: true,
      data: driver
    });
  } catch (error) {
    return next(error);
  }
});

router.put("/profile", validateDriverProfile, async (req, res, next) => {
  try {
    const {
      googleId,
      name,
      email,
      photo,
      phone,
      vehicleType,
      vehicleNumber,
      latitude,
      longitude,
      serviceRadius,
      placeName
    } = req.body;

    const payload = {
      googleId,
      name,
      email,
      photo,
      phone,
      vehicleType,
      vehicleNumber,
      placeName,
      serviceRadius,
      profileComplete: true,
      location: {
        type: "Point",
        coordinates: [longitude, latitude]
      }
    };

    const driver = await Driver.findOneAndUpdate(
      { googleId },
      payload,
      { new: true }
    );

    if (!driver) {
      return next(new ApiError(404, ERROR_CODES.USER_NOT_FOUND, "Driver not found."));
    }

    return res.json({
      success: true,
      data: driver
    });
  } catch (error) {
    return next(error);
  }
});

router.put("/status", validateOnlineStatus, async (req, res, next) => {
  try {
    const { googleId, isOnline } = req.body;

    const driver = await Driver.findOneAndUpdate(
      { googleId },
      { isOnline },
      { new: true }
    );

    if (!driver) {
      return next(new ApiError(404, ERROR_CODES.USER_NOT_FOUND, "Driver not found."));
    }

    return res.json({
      success: true,
      data: {
        googleId: driver.googleId,
        isOnline: Boolean(driver.isOnline)
      }
    });
  } catch (error) {
    return next(error);
  }
});

router.post("/register", validateRegister, async (req, res, next) => {
  try {
    const { name, phone, vehicleType, vehicleNumber, latitude, longitude } = req.body;

    const existingDriver = await Driver.findOne({ phone, vehicleNumber });
    if (existingDriver) {
      return next(
        new ApiError(409, ERROR_CODES.USER_ALREADY_EXISTS, "Driver already exists.", "phone")
      );
    }

    const driver = await Driver.create({
      name,
      phone,
      vehicleType,
      vehicleNumber,
      location: {
        type: "Point",
        coordinates: [longitude, latitude]
      }
    });

    return res.status(201).json({
      success: true,
      data: driver
    });
  } catch (error) {
    return next(error);
  }
});

router.get("/nearby", validateNearby, async (req, res, next) => {
  try {
    const { latitude, longitude, radius, vehicleType } = req.query;
    const lat = Number(latitude);
    const lng = Number(longitude);
    const radiusKm = Number(radius);

    const query = {
      isOnline: true,
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [lng, lat]
          },
          $maxDistance: radiusKm * 1000
        }
      }
    };

    if (vehicleType) {
      query.vehicleType = vehicleType;
    }

    const drivers = await Driver.find(query).limit(50);

    if (!drivers.length) {
      return next(
        new ApiError(404, ERROR_CODES.USER_NOT_FOUND, "No nearby drivers found.")
      );
    }

    return res.json({
      success: true,
      data: {
        count: drivers.length,
        drivers
      }
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
