import userModel from "../model/user.model.js";
import jwt from 'jsonwebtoken';
import config from "../config/config.js";

export const validateUser = async (req, res, next) => {
    try {
        const token = req.headers.token;
        if(!token){
            return res.json({success: false, message: 'No token provided'});
        }

        const decoded = jwt.verify(token, config.JWT_SECRET);
        
        if(!decoded){
            return res.json({success: false, message: 'Invalid token'});
        }
        
        const user = await userModel.findById(decoded.userId);
        if(!user){
            return res.json({success: false, message: 'User not found'});
        }
        req.user = user;
        next();
        
    } catch (error) {
        console.error("Error in validateUser:", error.message); 
        res.status(500).json({success: false, message: 'Internal server error'});
    }
}

export default validateUser;