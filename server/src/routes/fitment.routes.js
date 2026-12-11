import {Router} from 'express';
import {protect,adminOnly} from '../middleware/auth.js';
import {Student,JobRole,Company} from '../models/index.js';
import {calculateRoleFitment,checkCompanyEligibility} from '../services/fitment.service.js';
const router=Router();
async function build(student){
 const roles=await JobRole.find();
 const roleFitment=roles.map(role=>({role:role.name,...calculateRoleFitment(student,role)})).sort((a,b)=>b.score-a.score);
 const companies=await Company.find();
 const companyFitment=[];
 for(const company of companies) for(const r of company.roles){
  const match=roleFitment.find(x=>x.role.toLowerCase()===r.name.toLowerCase());
  const eligibility=checkCompanyEligibility(student,r);
  companyFitment.push({company:company.name,role:r.name,eligible:eligibility.eligible,failures:eligibility.failures,fitment:match?.score??0});
 }
 const readiness=roleFitment[0]?.score??0;
 const gaps=[...new Set(roleFitment.flatMap(r=>r.gaps))].slice(0,6);
 return {readiness,roleFitment,companyFitment,skillGaps:gaps,recommendations:gaps.map(g=>`Improve ${g} through focused practice and a demonstrable project.`)};
}
router.get('/me',protect,async(req,res,next)=>{try{const s=await Student.findOne({user:req.user._id});if(!s)return res.status(404).json({message:'Student profile not found'});res.json(await build(s))}catch(e){next(e)}});
router.get('/students/:id',protect,adminOnly,async(req,res,next)=>{try{const s=await Student.findById(req.params.id);if(!s)return res.status(404).json({message:'Student not found'});res.json(await build(s))}catch(e){next(e)}});
export default router;
