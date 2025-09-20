import { model, Schema } from 'mongoose';

const courseSchema = new Schema({
  title: {
    type: String,
    required: true,
    unique: true,
  },
  duration: {
    type: Number /* hours */,
    required: true,
    min: 0,
  },
  price: {
    type: Number /* rupees */,
    required: true,
    min: 0,
  },
});

const Course = model('Course', courseSchema);

export default Course;
