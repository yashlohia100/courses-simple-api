class AppError extends Error {
  constructor(errorMessage, statusCode) {
    super(errorMessage);
    this.statusCode = statusCode;
    this.statusText = statusCode < 500 ? 'fail' : 'error';
    this.errorMessage = errorMessage;
    this.isOperational = true;
  }
}

class NotFoundError extends AppError {
  constructor(errorMessage) {
    super(errorMessage, 404);
  }
}

export default AppError;
export { NotFoundError };
