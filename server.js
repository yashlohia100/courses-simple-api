import { connect } from 'mongoose';
import app from './src/app.js';

connect('mongodb://127.0.0.1:27017/courses-simple-db').then(() => {
  console.log('Successfully connected to database...');
});

const port = 8000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}...`);
});
