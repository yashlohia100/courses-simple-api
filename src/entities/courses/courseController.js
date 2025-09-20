import { NotFoundError } from '../../utils/AppError.js';
import catchAsync from '../../utils/catchAsync.js';
import Course from './courseModel.js';

export const getAllCourses = catchAsync(async (req, res) => {
  const courses = await Course.find();

  res.status(200).json({
    status: 'success',
    results: courses.length,
    courses,
  });
});

export const createCourse = catchAsync(async (req, res) => {
  const course = await Course.create(req.body);

  res.status(201).json({
    status: 'success',
    course,
  });
});

export const getCourse = catchAsync(async (req, res, next) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return next(new NotFoundError('No course found with that id.'));
  }

  res.status(200).json({
    status: 'success',
    course,
  });
});

export const updateCourse = catchAsync(async (req, res, next) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!course) {
    return next(new NotFoundError('No course found with that id.'));
  }

  res.status(200).json({
    status: 'success',
    course,
  });
});

export const deleteCourse = catchAsync(async (req, res, next) => {
  const course = await Course.findByIdAndDelete(req.params.id);

  if (!course) {
    return next(new NotFoundError('No course found with that id.'));
  }

  res.status(200).json({
    status: 'success',
    course,
  });
});
