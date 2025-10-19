import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    code: {
        type: String,
        required: true 
    },
    review: {
        type: String,
        required: true
    }
}, { timestamps: true });

const reviewModel = mongoose.model('review', reviewSchema);

export default reviewModel;