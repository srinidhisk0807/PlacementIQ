import {Router} from 'express';
import {protect,adminOnly} from '../middleware/auth.js';
import {Student,JobRole,Company,PlacementDrive} from '../models/index.js';
const router=Router();
router.get('/overview',protect,adminOnly,async(req,res,next)=>{try{
 const [total,students,roles,companies,drives]=await Promise.all([Student.countDocuments(),Student.find(),JobRole.countDocuments(),Company.countDocuments(),PlacementDrive.countDocuments()]);
 const avg=students.length?students.reduce((a,s)=>a+(s.assessment+s.coding+s.github+s.projectScore+s.certificationScore+s.domainScore)/6,0)/students.length:0;
 res.json({totalStudents:total,placementReady:students.filter(s=>(s.assessment+s.coding+s.github+s.projectScore+s.certificationScore+s.domainScore)/6>=70).length,highFitment:students.filter(s=>(s.assessment+s.coding+s.github+s.projectScore+s.certificationScore+s.domainScore)/6>=80).length,needsIntervention:students.filter(s=>(s.assessment+s.coding+s.github+s.projectScore+s.certificationScore+s.domainScore)/6<50).length,averageReadiness:Number(avg.toFixed(1)),roles,companies,drives});
}catch(e){next(e)}});
router.get('/roles',protect,async(req,res,next)=>{try{res.json(await JobRole.find().sort({name:1}))}catch(e){next(e)}});
router.post('/roles',protect,adminOnly,async(req,res,next)=>{try{const role=await JobRole.findOneAndUpdate({name:req.body.name},req.body,{upsert:true,new:true,runValidators:true});res.status(201).json(role)}catch(e){next(e)}});
router.get('/companies',protect,async(req,res,next)=>{try{res.json(await Company.find().sort({name:1}))}catch(e){next(e)}});
router.post('/companies',protect,adminOnly,async(req,res,next)=>{try{const company=await Company.findOneAndUpdate({name:req.body.name},req.body,{upsert:true,new:true,runValidators:true});res.status(201).json(company)}catch(e){next(e)}});
router.post('/drives',protect,adminOnly,async(req,res,next)=>{try{const drive=await PlacementDrive.create({...req.body,createdBy:req.user._id});res.status(201).json(drive)}catch(e){next(e)}});
router.get('/drives',protect,adminOnly,async(req,res,next)=>{try{res.json(await PlacementDrive.find().populate('company').sort({createdAt:-1}))}catch(e){next(e)}});
router.get('/drives/:id/shortlist',protect,adminOnly,async(req,res,next)=>{try{
 const drive=await PlacementDrive.findById(req.params.id).populate('company');if(!drive)return res.status(404).json({message:'Drive not found'});
 const rule=drive.company.roles.find(r=>r.name.toLowerCase()===drive.roleName.toLowerCase());if(!rule)return res.status(400).json({message:'Company role eligibility rules not configured'});
 const {checkCompanyEligibility}=await import('../services/fitment.service.js');
 const students=await Student.find();
 const list=students.map(s=>({student:s,eligibility:checkCompanyEligibility(s,rule)})).filter(x=>x.eligibility.eligible).sort((a,b)=>(b.student.coding+b.student.projectScore+b.student.github)-(a.student.coding+a.student.projectScore+a.student.github));
 res.json({drive:drive.roleName,company:drive.company.name,shortlist:list.map((x,i)=>({rank:i+1,name:x.student.name,studentId:x.student.studentId,cgpa:x.student.cgpa,fitment:Number(((x.student.coding+x.student.projectScore+x.student.github)/3).toFixed(1))}))});
}catch(e){next(e)}});
export default router;
