'use strict';
const assert=require('node:assert/strict');
const {validate,buildIndex,search}=require('./evidence-engine.cjs');
const doc=require('../data/evidence-inventory.json');
const policy={retrievalEnabled:true,allowedVisibility:'public',requiredApproval:'approved'};
const copy=()=>JSON.parse(JSON.stringify(doc));
assert.equal(validate(doc),true);
assert.deepEqual(buildIndex(doc,policy),[]);
const d=copy();d.policy.retrievalEnabled=true;
assert.deepEqual(buildIndex(d,policy),[]);
d.records[0].approval='approved';d.records[0].indexEligible=true;
assert.equal(buildIndex(d,policy).length,1);
assert.deepEqual(buildIndex(d,{...policy,retrievalEnabled:false}),[]);
assert.equal(search(d,policy,'Python!')[0].id,d.records[0].id);
assert.deepEqual(search(d,policy,'unmatchedzz'),[]);
assert.throws(()=>search(d,policy,'x',21));
for(const mutate of [x=>x.records.push(x.records[0]),x=>x.records[0].visibility='private',x=>x.records[0].sourceRevision='wrong',x=>x.records[0].sourceUri='https://example.com',x=>x.records[0].indexEligible=true]){
 const bad=copy();mutate(bad);assert.throws(()=>validate(bad));
}
console.log('PASS: offline evidence metadata validation, approval gates, retrieval and rejection cases');
