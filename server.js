const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const logger = require('morgan');

const cors = require('cors')
app.use(cors({ origin: 'http://localhost:5173'}))

const petRouter = require('./controllers/pets.js');

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(express.json());
app.use(logger('dev'));

// Add petRouter to pets route, all of our routes can be handled in controllers/pet.js
app.use('/pets', petRouter)

app.listen(3000, () => {
  console.log('The express app is ready!');
});
