import express from 'express';
const router = express.Router();
import userMiddleware from '../middleware/user.middleware.js';
import userController from '../controllers/user.controller.js';

router.post('/register', userController.registerUser);

router.post('/login', userController.loginUser);

router.post('/update', userMiddleware, userController.updateUser);

router.post('/delete', userMiddleware, userController.DeleteUser);

export default router;