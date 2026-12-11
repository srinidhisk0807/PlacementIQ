import 'dotenv/config';
import app from './app.js';
import {connectDB} from './config/db.js';
const port=process.env.PORT||5000;
if(!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required. Copy .env.example to .env and configure it.');
connectDB().then(()=>app.listen(port,()=>console.log(`PlacementIQ API running at http://localhost:${port}`))).catch(err=>{console.error('Startup failed:',err.message);process.exit(1)});
