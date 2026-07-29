const express = require('express');
const axios = require('axios');
const colors = require('colors');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');



const app = express();
const router = express.Router();
const MongoClient = require('mongodb').MongoClient;
const ObjectId = require('mongodb').ObjectId;
dotenv.config();
const PORT = process.env.PORT || 3001;
//connect to database
const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)

        console.log(`MongoDB Connected: ${mongoose.connection.host}`.cyan.underline.bold);
    } catch (error){
        console.log(`Error: ${error.message}`.red.underline.bold);

    }
}
connectDB();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors())
app.get ('/', (req, res) => {
  res.send('API is running');
});
app.use('/api/v1/users', require('./routes/userRoutes'),


);

app.get('/trains/gettrainon', async (req, res) => {
  const apiUrl = 'https://indian-railway-api.cyclic.app/trains/gettrainon';

  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');


  try {
    const response = await axios.get(apiUrl, {
      headers: {
        'Content-Type': 'application/json'
      },
      params: req.query
    });

    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred' });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server is running on port ${PORT}`);
});
