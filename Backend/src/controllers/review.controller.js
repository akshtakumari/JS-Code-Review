import aiService from '../services/ai.service.js';
import reviewModel from '../model/review.model.js'; 

const getReview = async (req, res) => {
    try {
        const code = req.body.code;
    
        if(!code) {
            return res.status(400).send("Code is required");
        }

        const response = await aiService(req.user._id, code);
        res.send({response});

    } catch (error) {
        console.error("Error in getResponse:", error);
        res.status(500).send("Internal server error");
    }
}

const findData = async (req, res) => {
    try {
        const data = await reviewModel.findOne({user: req.user._id});
        if(!data) {
            return res.json({success: false, message: "No data found"});
        }

        res.json({success: true, data});
    } catch (error) {
        console.error("Error in findData:", error);
        res.status(500).json({success: false, message: "Internal server error"});
    }
}

export default { getReview, findData };