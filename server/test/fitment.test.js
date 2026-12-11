import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateRoleFitment,readinessLabel,checkCompanyEligibility} from '../src/services/fitment.service.js';
test('weighted fitment produces a weighted score and explanation',()=>{
 const result=calculateRoleFitment({competencies:[{name:'DSA',score:80},{name:'Programming',score:90}]},{weights:{DSA:.5,Programming:.5}});
 assert.equal(result.score,85);assert.equal(result.breakdown.length,2);
});
test('weights are normalized when they do not sum to one',()=>{
 const result=calculateRoleFitment({competencies:[{name:'DSA',score:80},{name:'Programming',score:60}]},{weights:{DSA:2,Programming:1}});
 assert.equal(result.score,73.3);
});
test('readiness bands are classified',()=>{assert.equal(readinessLabel(92),'Exceptional Fit');assert.equal(readinessLabel(82),'Strong Fit');assert.equal(readinessLabel(40),'Significant Skill Gap')});
test('hard company eligibility rules are enforced',()=>{
 const result=checkCompanyEligibility({cgpa:6,backlogs:1,coding:50,skills:[]},{minCgpa:7,maxBacklogs:0,minCoding:70,requiredSkills:['Java']});
 assert.equal(result.eligible,false);assert.equal(result.failures.length,4);
});
