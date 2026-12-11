import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.routes.js';
import studentRoutes from './routes/student.routes.js';
import fitmentRoutes from './routes/fitment.routes.js';
import adminRoutes from './routes/admin.routes.js';
import {notFound,errorHandler} from './middleware/error.js';
const app=express();
app.use(helmet());
app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'}));
app.use(express.json({limit:'1mb'}));
app.use('/api/auth/login',rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:true,legacyHeaders:false}));
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'PlacementIQ API'}));
app.use('/api/auth',authRoutes);
app.use('/api/students',studentRoutes);
app.use('/api/fitment',fitmentRoutes);

app.use('/api/admin',adminRoutes);
app.use('/api',adminRoutes);

app.use(notFound);
app.use(errorHandler);
export default app;
