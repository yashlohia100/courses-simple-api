import { Router } from 'express';
import {
  createCourse,
  deleteCourse,
  getAllCourses,
  getCourse,
  updateCourse,
} from './courseController.js';

const courseRouter = Router();

courseRouter.route('/').get(getAllCourses).post(createCourse);

courseRouter
  .route('/:id')
  .get(getCourse)
  .patch(updateCourse)
  .delete(deleteCourse);

export default courseRouter;
