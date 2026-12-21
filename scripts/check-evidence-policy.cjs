const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const inventory=JSON.parse(read('data/evidence-inventory.json'));
const context={window:{}};
vm.runInNewContext(read('evidence-policy.js'),context);
const policy=context.window.THE_PALM_EVIDENCE_POLICY;
assert.equal(policy.retrievalEnabled,false);
assert.equal(policy.backendEnabled,false);
assert.equal(policy.localAssistantEnabled,true);
assert.equal(inventory.records.length,new Set(inventory.records.map(x=>x.id)).size);
for(const r of inventory.records){
 assert.match(r.sourceUri,/^https:\/\/github\.com\/Utpal-Mishra\/The-Palm\/blob\/[0-9a-f]{40}\/profile-assistant-data\.js$/);
 assert.equal(r.visibility,'public');assert.equal(r.approval,'pending');assert.equal(r.indexEligible,false);
 assert.equal(r.verification,'self-reported-source');
}
const html=read('index.html');
assert(!html.includes('github.com/Utpal-Mishra/NEXUS"'));
assert(html.includes('id="nexus-architecture"'));
assert(html.includes('evidence-policy.js'));
assert(html.includes('self-reported career outcomes'));
assert(html.includes('Illustrative system map'));
assert(html.includes('MSc-Thesis-Optimal-Control-Therapy-4-Cancer-Treatment'));
assert(html.includes('id="privacy-settings"'));
assert(!read('evidence-inventory.json'.replace('evidence','data/evidence')).includes('@gmail.com'));
console.log('PASS: policy disabled, '+inventory.records.length+' unique linked pending records, public-only inventory, link and disclosure checks.');
