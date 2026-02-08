const express = require("express");
const Driver = require("../models/Driver");
const { validateGoogleLogin } = require("../middlewares/validateRequest");
const { verifyGoogleToken } = require("../utils/verifyGoogleToken");

const router = express.Router();

router.post("/google", validateGoogleLogin, async (req, res, next) => {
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
        profileComplete: false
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

module.exports = router;
