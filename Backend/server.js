import http from 'http';
import app from './src/app.js';
import config from './src/config/config.js';
import connectDB from './src/db/db.js';

const server = http.createServer(app);
const PORT = config.PORT;
connectDB();

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});