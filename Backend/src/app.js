import express from 'express';
import cors from 'cors'
import aiRoutes from './routes/ai.routes.js'
import userRoutes from './routes/user.routes.js'

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/ai', aiRoutes);
app.use('/user', userRoutes);

export default app;