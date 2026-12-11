import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {connectDB} from '../config/db.js';
import {User,Student,JobRole,Company} from '../models/index.js';
await connectDB();
await Promise.all([User.deleteMany({}),Student.deleteMany({}),JobRole.deleteMany({}),Company.deleteMany({})]);
const admin=await User.create({name:'Placement Admin',email:'admin@placementiq.demo',password:await bcrypt.hash('Admin@123',12),role:'admin'});
const studentUser=await User.create({name:'Aarav Sharma',email:'student@placementiq.demo',password:await bcrypt.hash('Student@123',12),role:'student'});
const s=await Student.create({user:studentUser._id,studentId:'22CSE1042',name:'Aarav Sharma',department:'CSE',program:'B.Tech',batch:'2027',graduationYear:2027,cgpa:8.4,backlogs:0,email:studentUser.email,assessment:82,coding:79,github:84,projectScore:88,certificationScore:70,domainScore:76,skills:['Java','JavaScript','React','Node.js','MongoDB','SQL','DSA'],competencies:[{name:'DSA',score:76},{name:'Programming',score:82},{name:'Problem Solving',score:79},{name:'OOP',score:84},{name:'Database',score:85},{name:'Projects',score:88},{name:'GitHub',score:84},{name:'Coding Platform',score:79},{name:'Cloud',score:62}],projects:[{title:'Placement Intelligence Portal',domain:'Full Stack',technologies:['React','Node.js','MongoDB'],score:88}],certifications:[{name:'MongoDB Basics',organization:'MongoDB',domain:'Database',verified:false}]});
studentUser.student=s._id;await studentUser.save();
const roles=[
 {name:'Software Development Engineer',category:'Software',description:'Core software engineering and problem solving',weights:{DSA:.25,Programming:.20,ProblemSolving:.15,OOP:.10,Database:.10,Projects:.10,GitHub:.05,CodingPlatform:.05}},
 {name:'Full Stack Developer',category:'Software',weights:{Programming:.20,Projects:.20,Database:.15,GitHub:.10,DSA:.10,ProblemSolving:.10,Domain:.15}},
 {name:'Data Analyst',category:'Analytics',weights:{Assessment:.20,Database:.20,Programming:.15,Projects:.15,Domain:.20,GitHub:.05,Certifications:.05}},
 {name:'Cloud Engineer',category:'Cloud',weights:{Assessment:.15,Projects:.20,GitHub:.15,Certifications:.25,Domain:.25}}
];
await JobRole.insertMany(roles);
await Company.insertMany([
 {name:'TCS Digital',category:'Premium IT',roles:[{name:'Software Development Engineer',minCgpa:7,maxBacklogs:0,minCoding:65,requiredSkills:['Java','DSA']}]},
 {name:'Accenture',category:'IT Services',roles:[{name:'Full Stack Developer',minCgpa:6.5,maxBacklogs:1,minCoding:55,requiredSkills:['JavaScript','React']}]},
 {name:'Amazon',category:'Product',roles:[{name:'Software Development Engineer',minCgpa:7,maxBacklogs:0,minCoding:75,requiredSkills:['DSA','Java']}]}
]);
console.log('Seed complete. Admin:',admin.email,'Student:',studentUser.email);
await mongoose.disconnect();
