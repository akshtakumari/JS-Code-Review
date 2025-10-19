import { config } from "dotenv";
config();

function _config() {
    return {
        GOOGLE_GEMINI_API_KEY: process.env.GOOGLE_GEMINI_API_KEY,
        PORT: process.env.PORT || 4000,
        JWT_EXPIRATION: process.env.JWT_EXPIRATION || '1d',
        JWT_SECRET: process.env.JWT_SECRET,
        MONGODB_URI: process.env.MONGODB_URI
    };
}

export default Object.freeze(_config());
