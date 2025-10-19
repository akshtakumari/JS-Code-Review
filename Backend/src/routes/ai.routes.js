import express from 'express';
const router = express.Router();
import reviewController from '../controllers/review.controller.js';
import userMiddleware from '../middleware/user.middleware.js';

router.post('/get-review', userMiddleware, reviewController.getReview);

router.post('/find-data', userMiddleware, reviewController.findData);

export default router;