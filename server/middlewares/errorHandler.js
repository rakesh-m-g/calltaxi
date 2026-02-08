const ERROR_CODES = require("../config/errorCodes");
const ApiError = require("../utils/ApiError");

const errorHandler = (err, req, res, next) => {
  const isApiError = err instanceof ApiError;
  const statusCode = isApiError ? err.statusCode : 500;
  const errorCode = isApiError ? err.errorCode : ERROR_CODES.INTERNAL_SERVER_ERROR;
  const message = isApiError ? err.message : "Something went wrong.";
  const field = isApiError ? err.field : undefined;

  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }

  return res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message,
      ...(field ? { field } : {})
    }
  });
};

module.exports = errorHandler;
