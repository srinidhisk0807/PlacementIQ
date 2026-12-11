import { Router } from 'express';
import { z } from 'zod';
import { Student,User } from '../models/index.js';
import { protect,adminOnly } from '../middleware/auth.js';
const router=Router();
router.get('/me',protect,async(req,res,next)=>{try{const s=await Student.findOne({user:req.user._id});if(!s)return res.status(404).json({message:'Student profile not found'});res.json(s)}catch(e){next(e)}});
router.put('/me',protect,async(req,res,next)=>{
 try{
  const schema=z.object({cgpa:z.number().min(0).max(10).optional(),backlogs:z.number().int().min(0).optional(),skills:z.array(z.string()).optional(),competencies:z.array(z.object({name:z.string(),score:z.number().min(0).max(100)})).optional(),coding:z.number().min(0).max(100).optional(),github:z.number().min(0).max(100).optional()});
  const p=schema.safeParse(req.body);if(!p.success)return res.status(400).json({message:'Invalid profile data',errors:p.error.issues});
  const s=await Student.findOneAndUpdate({user:req.user._id},{$set:p.data},{new:true,runValidators:true});res.json(s);
 }catch(e){next(e)}
});
router.get('/',protect,adminOnly,async(req,res,next)=>{
 try{
  const {search='',department,cgpaMin,readinessMin}=req.query;
  const filter={};
  if(department)filter.department=department;
  if(cgpaMin)filter.cgpa={$gte:Number(cgpaMin)};
  if(search)filter.$or=[{name:{$regex:search,$options:'i'}},{studentId:{$regex:search,$options:'i'}},{email:{$regex:search,$options:'i'}}];
  let rows=await Student.find(filter).sort({cgpa:-1}).limit(200);
  if(readinessMin) rows=rows.filter(s=>((s.assessment+s.coding+s.github+s.projectScore+s.certificationScore+s.domainScore)/6)>=Number(readinessMin));
  res.json({count:rows.length,students:rows});
 }catch(e){next(e)}
});
router.post('/',protect,adminOnly,async(req,res,next)=>{
 try{
  const schema=z.object({name:z.string().min(2),email:z.string().email(),studentId:z.string().min(3),cgpa:z.number().min(0).max(10),backlogs:z.number().int().min(0).default(0),department:z.string().default('CSE')});
  const p=schema.safeParse(req.body);if(!p.success)return res.status(400).json({message:'Invalid student details',errors:p.error.issues});
  const tempPassword='ChangeMe@123';
  const user=await User.create({name:p.data.name,email:p.data.email,password:await (await import('bcryptjs')).default.hash(tempPassword,12),role:'student'});
  try{const student=await Student.create({...p.data,user:user._id});user.student=student._id;await user.save();res.status(201).json({student,temporaryPassword:tempPassword});}
  catch(e){await User.findByIdAndDelete(user._id);throw e;}
 }catch(e){next(e)}
});
export default router;
