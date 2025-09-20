import express from 'express';
import morgan from 'morgan';
import courseRouter from './entities/courses/courseRoutes.js';
import { NotFoundError } from './utils/AppError.js';

const app = express();

app.use(morgan('dev'));

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
  });
});

app.use('/api/courses', courseRouter);

app.all('*', (req, res, next) => {
  next(new NotFoundError(`Route ${req.originalUrl} does not exist.`));
});

app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.statusText = err.statusText || 'error';

  res.status(err.statusCode).json({
    status: err.statusText,
    message: err.message,
    error: err,
    stack: err.stack,
  });
});

export default app;
