'use strict';
const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),path=require('node:path');
const {validate,buildIndex}=require('./evidence-engine.cjs');
const revision='d0955cfa3bb98b2c98fa8910a4a6bb8f6e817f10';
const blob='813d4274a53950278b45590f88c6d4aa590506d5';
function loadSource(){
 const bytes=fs.readFileSync(path.join(__dirname,'../profile-assistant-data.js'));
 const hash=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 if(hash!==blob)throw Error('Source snapshot mismatch');
 const ctx={window:{}};vm.runInNewContext(bytes.toString('utf8'),ctx,{timeout:1000});
 return ctx.window.THE_PALM_PROFILE;
}
function resolve(doc){
 validate(doc);if(doc.sourceRevision!==revision)throw Error('Unreviewed revision');
 const p=loadSource();
 return doc.records.map(r=>{
  const m=/^(evidence|experience|projects|education)\[(\d+)\](?:\.evidence\[(\d+)\])?$/.exec(r.locator);
  const v=p[m[1]]?.[Number(m[2])];if(!v)throw Error('Missing source');
  const kind=m[3]!==undefined?'role-claim':({evidence:'theme',experience:'experience',projects:'project',education:'education'})[m[1]];
  if(kind!==r.kind||(m[3]!==undefined&&m[1]!=='experience'))throw Error('Kind mismatch');
  const label=v.theme||v.organisation||v.name||v.institution;
  if(label!==r.label)throw Error('Label mismatch');
  const text=kind==='role-claim'?v.evidence?.[Number(m[3])]:kind==='experience'?[v.role,v.period,v.summary].join(' — '):v.detail;
  if(typeof text!=='string'||!text.trim())throw Error('Missing passage');
  return {...r,text};
 });
}
function applyDecisions(doc,decisions){
 resolve(doc);if(!Array.isArray(decisions))throw Error('Invalid decisions');
 const map=new Map();
 for(const d of decisions){
  const r=doc.records.find(x=>x.id===d.id);
  if(!r||map.has(d.id)||d.sourceRevision!==r.sourceRevision||d.locator!==r.locator||!['approved','rejected'].includes(d.approval))throw Error('Invalid decision');
  map.set(d.id,d.approval);
 }
 return {...doc,records:doc.records.map(r=>map.has(r.id)?{...r,approval:map.get(r.id),indexEligible:map.get(r.id)==='approved'}:r)};
}
function retrieve(doc,policy,query,limit=5){
 if(typeof query!=='string'||query.length>500||!Number.isInteger(limit)||limit<1||limit>20)throw Error('Invalid query');
 const allowed=new Set(buildIndex(doc,policy).map(r=>r.id));
 const terms=[...new Set(query.toLowerCase().match(/[a-z0-9]+/g)||[])].filter(t=>t.length>1&&!['the','is','of','to','and','in','what','how','does','did','with','for','a','an'].includes(t));
 return resolve(doc).filter(r=>allowed.has(r.id)).map(r=>{
  const words=new Set((r.label+' '+r.text).toLowerCase().match(/[a-z0-9]+/g)||[]);
  return {id:r.id,label:r.label,text:r.text,sourceUri:r.sourceUri,locator:r.locator,verification:r.verification,score:terms.filter(t=>words.has(t)).length};
 }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,limit);
}
function answer(doc,policy,query){
 const matches=retrieve(doc,policy,query,3);
 return {status:matches.length?'matched':'insufficient-evidence',notice:'Published self-reported evidence; not independently verified.',passages:matches};
}
module.exports={resolve,applyDecisions,retrieve,answer};
