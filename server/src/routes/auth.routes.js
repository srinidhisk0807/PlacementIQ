import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { User,Student } from '../models/index.js';
import { protect } from '../middleware/auth.js';
const router=Router();
router.post('/login',async(req,res,next)=>{
 try{
  const parsed=z.object({email:z.string().email(),password:z.string().min(6)}).safeParse(req.body);
  if(!parsed.success) return res.status(400).json({message:'Enter a valid email and password'});
  const user=await User.findOne({email:parsed.data.email.toLowerCase()}).select('+password');
  if(!user||!(await bcrypt.compare(parsed.data.password,user.password))) return res.status(401).json({message:'Incorrect email or password'});
  const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:'8h'});
  res.json({token,user:{id:user._id,name:user.name,email:user.email,role:user.role,studentId:user.student}});
 }catch(e){next(e)}
});
router.get('/me',protect,async(req,res)=>res.json({user:req.user}));
export default router;
