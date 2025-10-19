import userModel from "../model/user.model.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import config from "../config/config.js";
import validator from 'validator';
import reviewModel from "../model/review.model.js";

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    if(!name || !email || !password){
        return res.json({success: false, message: 'All fields are required'});
    }

    if(!validator.isEmail(email) || !validator.isLength(password, {min: 4})){
        return res.json({success: false, message: 'Invalid credentials'});
    }

    try {
        const existingUser = await userModel.findOne({email});
        if(existingUser){
            return res.json({success: false, message: 'User already exists'});
        }

        const hashPassword = await bcrypt.hash(password, 10);
        if(!hashPassword){
            return res.json({success: false, message: 'Error in password hashing'});
        }

        const newUser = new userModel({name, email, password: hashPassword});
        await newUser.save();

        const token = jwt.sign({userId: newUser._id, email: newUser.email}, config.JWT_SECRET, {expiresIn: config.JWT_EXPIRATION});
        if(!token){
            return res.json({success: false, message: 'Error in token generation'});
        }

        delete newUser._doc.password;
        
        res.json({success: true, newUser, token, message: 'User registered successfully'});

    } catch (error) {
        console.error("Error in registerUser:", error);
        res.status(500).json({success: false, message: 'Internal server error'});
    }
}

const loginUser = async (req, res) => {
    const { email, password } = req.body;   
    if(!email || !password){
        return res.json({success: false, message: 'All fields are required'});
    }

    if(!validator.isEmail(email) || !validator.isLength(password, {min: 4})){
        return res.json({success: false, message: 'Invalid credentials'});
    }

    try {
        const user = await userModel.findOne({email}).select('+password');
        if(!user){
            return res.json({success: false, message: 'Invalid credentials'});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.json({success: false, message: 'Invalid credentials'});
        }

        const token = jwt.sign({userId: user._id, email: user.email}, config.JWT_SECRET, {expiresIn: config.JWT_EXPIRATION});
        if(!token){
            return res.json({success: false, message: 'Error in token generation'});
        }

        delete user._doc.password;

        res.json({success: true, token, message: 'Login successful', user});

    } catch (error) {
        console.error("Error in loginUser:", error);
        res.status(500).json({success: false, message: 'Internal server error'});
    }
}

const updateUser = async (req, res) => {
    const { name, email, password } = req.body;
    if(!name || !email || !password){
        return res.json({success: false, message: 'All fields are required'});
    }

    if(!validator.isEmail(email) || !validator.isLength(password, {min: 4})){
        return res.json({success: false, message: 'Invalid credentials'});
    }

    try {
        const hashPassword = await bcrypt.hash(password, 10);
        if(!hashPassword){
            return res.json({success: false, message: 'Error in password hashing'});
        }

        const user = await userModel.findByIdAndUpdate(req.user._id, {name, email, password: hashPassword}, {new: true});
        if(!user){
            return res.json({success: false, message: 'User not found'});
        }
        delete user._doc.password;

        const token = jwt.sign({userId: user._id, email: user.email}, config.JWT_SECRET, {expiresIn: config.JWT_EXPIRATION});
        if(!token){
            return res.json({success: false, token, message: 'Error in token generation'});
        }

        res.json({success: true, token, message: 'User updated successfully', user});
    } catch (error) {
        console.error("Error in loginUser:", error);
        res.status(500).json({success: false, message: 'Internal server error'});
    }
} 

const DeleteUser = async (req, res) => {
    try {
        const aiData = await reviewModel.findOne({user: req.user._id});
        
        if(aiData){
            await reviewModel.findOneAndDelete({user: req.user._id});
        }
        
        const user = await userModel.findOneAndDelete(req.user._id);
        
        if(!user){
            return res.json({success: false, message: 'User not found'});
        }

        res.json({success: true, message: 'User deleted successfully'});

    } catch (error) {
        console.error("Error in DeleteUser:", error);
        res.status(500).json({success: false, message: 'Internal server error'});
    }
}

export default { registerUser, loginUser, updateUser, DeleteUser };