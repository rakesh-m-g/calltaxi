const { OAuth2Client } = require("google-auth-library");
const ApiError = require("./ApiError");
const ERROR_CODES = require("../config/errorCodes");

const ALLOWED_ISSUERS = ["accounts.google.com", "https://accounts.google.com"];

const getGoogleClient = () => {
  if (!process.env.GOOGLE_CLIENT_ID) {
    throw new ApiError(
      500,
      ERROR_CODES.INTERNAL_SERVER_ERROR,
      "Google client ID is not configured."
    );
  }

  return new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
};

const verifyGoogleToken = async (idToken) => {
  const googleClient = getGoogleClient();

  const ticket = await googleClient.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID
  });

  const payload = ticket.getPayload();
  if (!payload) {
    throw new ApiError(401, ERROR_CODES.INVALID_GOOGLE_TOKEN, "Google authentication failed.");
  }

  if (!ALLOWED_ISSUERS.includes(payload.iss)) {
    throw new ApiError(401, ERROR_CODES.INVALID_GOOGLE_TOKEN, "Invalid token issuer.");
  }

  if (payload.aud !== process.env.GOOGLE_CLIENT_ID) {
    throw new ApiError(401, ERROR_CODES.INVALID_GOOGLE_TOKEN, "Invalid token audience.");
  }

  const now = Math.floor(Date.now() / 1000);
  if (payload.exp && payload.exp < now) {
    throw new ApiError(401, ERROR_CODES.INVALID_GOOGLE_TOKEN, "Google token expired.");
  }

  if (!payload.sub) {
    throw new ApiError(401, ERROR_CODES.INVALID_GOOGLE_TOKEN, "Google authentication failed.");
  }

  return payload;
};

module.exports = {
  verifyGoogleToken
};
