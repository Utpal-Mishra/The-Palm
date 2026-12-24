'use strict';
// Offline metadata retrieval only. No private sources, model or network calls.
const kinds=new Set(['theme','experience','role-claim','project','education']);
function validate(doc){
 if(!doc || doc.schemaVersion!==1 || !/^[a-f0-9]{40}$/.test(doc.sourceRevision)||!Array.isArray(doc.records)||doc.policy?.allowedVisibility!=='public'||doc.policy?.requiredApproval!=='approved'||typeof doc.policy?.retrievalEnabled!=='boolean') throw Error('Invalid inventory');
 const ids=new Set();
 for(const r of doc.records){
  if(!r || typeof r.id!=='string'||!/^PALM-[A-Z0-9-]+$/.test(r.id)||ids.has(r.id)||!kinds.has(r.kind)||typeof r.label!=='string'||!r.label.trim()||r.label.length>200||r.sourceRevision!==doc.sourceRevision||r.sourceUri!=='https://github.com/Utpal-Mishra/The-Palm/blob/'+doc.sourceRevision+'/profile-assistant-data.js'||typeof r.locator!=='string'||!/^(evidence|experience|projects|education)\[\d+\](\.evidence\[\d+\])?$/.test(r.locator)||r.visibility!=='public'||!['pending','approved','rejected'].includes(r.approval)||r.verification!=='self-reported-source'||typeof r.indexEligible!=='boolean'||(r.indexEligible&&r.approval!=='approved')) throw Error('Invalid evidence record');
  ids.add(r.id);
 }
 return true;
}
function buildIndex(doc,policy){
 validate(doc);
 if(policy?.retrievalEnabled!==true||doc.policy.retrievalEnabled!==true||policy.allowedVisibility!=='public'||policy.requiredApproval!=='approved') return [];
 return doc.records.filter(r=>r.approval==='approved'&&r.indexEligible===true).map(({id,kind,label,sourceUri,sourceRevision,locator,verification})=>({id,kind,label,sourceUri,sourceRevision,locator,verification}));
}
function tokens(s){return [...new Set(s.toLowerCase().match(/[a-z0-9]+/g)||[])];}
function search(doc,policy,query,limit=5){
 if(typeof query!=='string'||query.length>500||!Number.isInteger(limit)||limit<1||limit>20) throw Error('Invalid query');
 const terms=tokens(query); if(!terms.length)return [];
 return buildIndex(doc,policy).map(r=>({...r,score:tokens(r.label).filter(t=>terms.includes(t)).length})).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,limit);
}
module.exports={validate,buildIndex,search};
