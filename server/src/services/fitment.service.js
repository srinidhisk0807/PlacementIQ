export function readinessLabel(score) {
  if (score >= 90) return 'Exceptional Fit';
  if (score >= 80) return 'Strong Fit';
  if (score >= 70) return 'Placement Ready';
  if (score >= 60) return 'Moderate Fit';
  if (score >= 50) return 'Emerging Fit';
  return 'Significant Skill Gap';
}
export function calculateRoleFitment(student, role) {
  const scoreMap = new Map((student.competencies || []).map(x => [x.name.toLowerCase(), Number(x.score) || 0]));
  const defaults = {
    dsa: student.coding ?? 0, programming: student.assessment ?? 0,
    problemSolving: student.coding ?? 0, oop: 65, database: 60,
    projects: student.projectScore ?? 0, github: student.github ?? 0,
    codingPlatform: student.coding ?? 0, assessment: student.assessment ?? 0,
    certifications: student.certificationScore ?? 0, domain: student.domainScore ?? 0
  };
  const entries = Object.entries(role.weights instanceof Map ? Object.fromEntries(role.weights) : role.weights || {});
  const totalWeight = entries.reduce((sum,[,w]) => sum + Math.max(0,Number(w)||0),0);
  if (!entries.length || totalWeight <= 0) return {score:0,readiness:readinessLabel(0),breakdown:[],strengths:[],gaps:['Role weights are not configured']};
  const breakdown = entries.map(([key,weight]) => {
    const normalized = Math.max(0,Number(weight)||0)/totalWeight;
    const raw = scoreMap.has(key.toLowerCase()) ? scoreMap.get(key.toLowerCase()) : (defaults[key] ?? defaults[key.toLowerCase()] ?? 0);
    const value = Math.max(0,Math.min(100,Number(raw)||0));
    return {competency:key,score:value,weight:normalized,contribution:Number((value*normalized).toFixed(2))};
  });
  const score = Number(breakdown.reduce((sum,x)=>sum+x.contribution,0).toFixed(1));
  return {score,readiness:readinessLabel(score),breakdown,
    strengths:breakdown.filter(x=>x.score>=75).map(x=>x.competency),
    gaps:breakdown.filter(x=>x.score<65).map(x=>x.competency)};
}
export function checkCompanyEligibility(student, companyRole) {
  const failures=[];
  if ((student.cgpa||0) < (companyRole.minCgpa||0)) failures.push(`CGPA must be at least ${companyRole.minCgpa}`);
  if ((student.backlogs||0) > (companyRole.maxBacklogs??0)) failures.push(`Active backlogs must not exceed ${companyRole.maxBacklogs??0}`);
  if ((student.coding||0) < (companyRole.minCoding||0)) failures.push(`Coding score must be at least ${companyRole.minCoding}`);
  const skillSet=new Set((student.skills||[]).map(x=>x.toLowerCase()));
  const missing=(companyRole.requiredSkills||[]).filter(x=>!skillSet.has(x.toLowerCase()));
  if(missing.length) failures.push(`Missing skills: ${missing.join(', ')}`);
  return {eligible:failures.length===0,failures};
}
