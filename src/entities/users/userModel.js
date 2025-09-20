import { model, Schema } from 'mongoose';

const userSchema = new Schema({
  name: {
    type: String,
    required: [true, 'User: `name` is required.'],
  },
  email: {
    type: String,
    required: [true, 'User: `email` is required.'],
    unique: true,
  },
  password: {
    type: String,
    required: [true, 'User: `password` is required.'],
  },
  passwordConfirm: {
    type: String,
    required: [true, 'User: `passwordConfirm` is required.'],
  },
});

const User = model('User', userSchema);

export default User;
