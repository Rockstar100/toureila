const userModel = require('../models/userModels');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const colors = require('colors');
const jwtt = process.env.JWT_SECRET

const registerController = async(req,res)=> {
    try{
        const existingUser = await userModel.findOne({email: req.body.email});
        if(existingUser)
        {
            return res.status(200).send({success: false, message: 'User already exists'});
        }
        const salt = await bcrypt.genSalt(10);
        const password = req.body.password;
        const hashedPassword = await bcrypt.hash(password, salt);
        req.body.password = hashedPassword;
        const newUser = await userModel.create(req.body);

        await newUser.save();

        res.status(201).send({success: true, message: 'User created successfully'});



    }
    catch(error)
    {
        console.log(`Error: ${error.message}`.red.underline.bold);
        res.status(500).send({success: false, message: `Internal Server Error:${error.message}`});

    }
}
const loginController = async(req,res)=> {
    try{

        const user = await userModel.findOne({email: req.body.email});
        if(!user)
        {
            return res.status(200).send({success: false, message: 'User does not exist'});
        }
        const isMatch = await bcrypt.compare(req.body.password, user.password);

        if(!isMatch)
        {
            return res.status(200).send({success: false, message: 'Incorrect password'});
        }
        const token = jwt.sign({id: user._id}, jwtt, {expiresIn: '1d'});
        res.status(200).send({success: true, message: 'User logged in successfully', token});
       

    }
    catch(error)
    {
        console.log(`Error: ${error.message}`.red.underline.bold);
        res.status(500).send({success: false, message: `Internal Server Error:${error.message}`});

    }


}

const authController = async(req,res)=> {
    try{
        const user = await userModel.findById(req.body.userId).select('-password');

        if(!user){
            return res.status(200).send({success: false, message: 'User does not exist'});
        }

        res.status(200).send({ success: true, data: user });
    }
    catch(error)
    {
        console.log(error);
        res.status(500).send({success: false, message: `Internal Server Error:${error.message}`});

    }
}





module.exports = {  
    loginController,
    registerController,
    authController,
   
  
}