const express = require('express');
const colors = require('colors');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const userModel = require('../models/userModels');
const { loginController, registerController, authController} = require('../controllers/userCtrl');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/login', loginController);

router.post('/register', registerController);

router.post('/getUserData',authMiddleware, authController)



module.exports = router;