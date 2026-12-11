import mongoose from 'mongoose';
const { Schema, model } = mongoose;
const competencySchema = new Schema({ name: {type:String,required:true}, score:{type:Number,min:0,max:100,default:0} }, {_id:false});
const projectSchema = new Schema({ title:String, domain:String, technologies:[String], score:{type:Number,min:0,max:100,default:0}, githubUrl:String, liveUrl:String }, {_id:false});
const certificationSchema = new Schema({ name:String, organization:String, domain:String, verified:{type:Boolean,default:false} }, {_id:false});
const studentSchema = new Schema({
  user:{type:Schema.Types.ObjectId,ref:'User',required:true,unique:true},
  studentId:{type:String,required:true,unique:true}, name:{type:String,required:true},
  department:{type:String,default:'CSE'}, program:{type:String,default:'B.Tech'}, batch:{type:String,default:'2027'},
  graduationYear:{type:Number,default:2027}, cgpa:{type:Number,min:0,max:10,default:7.5},
  backlogs:{type:Number,min:0,default:0}, email:{type:String,required:true},
  competencies:[competencySchema], projects:[projectSchema], certifications:[certificationSchema],
  coding:{type:Number,min:0,max:100,default:0}, github:{type:Number,min:0,max:100,default:0},
  assessment:{type:Number,min:0,max:100,default:0}, projectScore:{type:Number,min:0,max:100,default:0},
  certificationScore:{type:Number,min:0,max:100,default:0}, domainScore:{type:Number,min:0,max:100,default:0},
  skills:[String], interests:[String], placementStatus:{type:String,enum:['Not Placed','Placed','In Process'],default:'Not Placed'}
}, {timestamps:true});
const userSchema = new Schema({ name:{type:String,required:true},email:{type:String,required:true,unique:true,lowercase:true},password:{type:String,required:true,select:false},role:{type:String,enum:['student','admin'],default:'student'},student:{type:Schema.Types.ObjectId,ref:'Student'} },{timestamps:true});
const roleSchema = new Schema({ name:{type:String,required:true,unique:true},description:String,category:String,weights:{type:Map,of:Number},recommendedSkills:[String] },{timestamps:true});
const companySchema = new Schema({ name:{type:String,required:true,unique:true},category:String,roles:[{name:String,minCgpa:{type:Number,default:0},maxBacklogs:{type:Number,default:0},requiredSkills:[String],minCoding:{type:Number,default:0}}] },{timestamps:true});
const driveSchema = new Schema({ company:{type:Schema.Types.ObjectId,ref:'Company',required:true},roleName:{type:String,required:true},packageLpa:{type:Number,default:0},driveDate:Date,description:String,createdBy:{type:Schema.Types.ObjectId,ref:'User'} },{timestamps:true});
export const User=model('User',userSchema);
export const Student=model('Student',studentSchema);
export const JobRole=model('JobRole',roleSchema);
export const Company=model('Company',companySchema);
export const PlacementDrive=model('PlacementDrive',driveSchema);
