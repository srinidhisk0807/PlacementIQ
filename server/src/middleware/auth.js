import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
export async function protect(req,res,next){
  try{
    const token=req.headers.authorization?.startsWith('Bearer ')?req.headers.authorization.slice(7):null;
    if(!token) return res.status(401).json({message:'Authentication required'});
    const payload=jwt.verify(token,process.env.JWT_SECRET);
    const user=await User.findById(payload.id).select('-password');
    if(!user) return res.status(401).json({message:'Account not found'});
    req.user=user; next();
  }catch(e){ return res.status(401).json({message:'Invalid or expired token'}); }
}
export const adminOnly=(req,res,next)=>req.user?.role==='admin'?next():res.status(403).json({message:'Admin access required'});
