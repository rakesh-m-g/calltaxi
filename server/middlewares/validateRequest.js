const ERROR_CODES = require("../config/errorCodes");
const ApiError = require("../utils/ApiError");

const VEHICLE_TYPES = ["taxi", "auto", "car", "bike", "other"];

const isFiniteNumber = (value) => typeof value === "number" && Number.isFinite(value);

const validateRegister = (req, res, next) => {
  const { name, phone, vehicleType, vehicleNumber, latitude, longitude } = req.body;

  if (!name) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Name is required.", "name"));
  }

  if (!phone) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Phone is required.", "phone"));
  }

  if (!vehicleType) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Vehicle type is required.", "vehicleType"));
  }

  if (!VEHICLE_TYPES.includes(vehicleType)) {
    return next(new ApiError(400, ERROR_CODES.VEHICLE_TYPE_INVALID, "Vehicle type is invalid.", "vehicleType"));
  }

  if (!vehicleNumber) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Vehicle number is required.", "vehicleNumber"));
  }

  if (!isFiniteNumber(latitude)) {
    return next(new ApiError(400, ERROR_CODES.LOCATION_REQUIRED, "Latitude is required.", "latitude"));
  }

  if (!isFiniteNumber(longitude)) {
    return next(new ApiError(400, ERROR_CODES.LOCATION_REQUIRED, "Longitude is required.", "longitude"));
  }

  next();
};

const validateNearby = (req, res, next) => {
  const { latitude, longitude, radius, vehicleType } = req.query;
  const lat = Number(latitude);
  const lng = Number(longitude);
  const radiusKm = Number(radius);

  if (!Number.isFinite(lat)) {
    return next(new ApiError(400, ERROR_CODES.LOCATION_REQUIRED, "Latitude is required.", "latitude"));
  }

  if (!Number.isFinite(lng)) {
    return next(new ApiError(400, ERROR_CODES.LOCATION_REQUIRED, "Longitude is required.", "longitude"));
  }

  if (!Number.isFinite(radiusKm) || radiusKm <= 0) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Radius must be a positive number.", "radius"));
  }

  if (vehicleType && !VEHICLE_TYPES.includes(vehicleType)) {
    return next(new ApiError(400, ERROR_CODES.VEHICLE_TYPE_INVALID, "Vehicle type is invalid.", "vehicleType"));
  }

  next();
};

const validateGoogleLogin = (req, res, next) => {
  const { idToken } = req.body;
  if (!idToken) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Google token is required.", "idToken"));
  }
  next();
};

const validateDriverProfile = (req, res, next) => {
  const { googleId, name, phone, vehicleType, vehicleNumber, latitude, longitude, serviceRadius } = req.body;

  if (!googleId) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Google ID is required.", "googleId"));
  }
  if (!name) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Name is required.", "name"));
  }
  if (!phone) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Phone is required.", "phone"));
  }
  if (!vehicleType) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Vehicle type is required.", "vehicleType"));
  }
  if (!VEHICLE_TYPES.includes(vehicleType)) {
    return next(new ApiError(400, ERROR_CODES.VEHICLE_TYPE_INVALID, "Vehicle type is invalid.", "vehicleType"));
  }
  if (!vehicleNumber) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Vehicle number is required.", "vehicleNumber"));
  }
  if (!isFiniteNumber(latitude)) {
    return next(new ApiError(400, ERROR_CODES.LOCATION_REQUIRED, "Latitude is required.", "latitude"));
  }
  if (!isFiniteNumber(longitude)) {
    return next(new ApiError(400, ERROR_CODES.LOCATION_REQUIRED, "Longitude is required.", "longitude"));
  }
  if (!isFiniteNumber(serviceRadius) || serviceRadius <= 0) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Service radius is required.", "serviceRadius"));
  }

  next();
};

const validateOnlineStatus = (req, res, next) => {
  const { googleId, isOnline } = req.body;
  if (!googleId) {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Google ID is required.", "googleId"));
  }
  if (typeof isOnline !== "boolean") {
    return next(new ApiError(400, ERROR_CODES.VALIDATION_ERROR, "Online status is required.", "isOnline"));
  }
  next();
};

module.exports = {
  validateRegister,
  validateNearby,
  validateGoogleLogin,
  validateDriverProfile,
  validateOnlineStatus,
  VEHICLE_TYPES
};
