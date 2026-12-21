/* Inventory existing published source only. No private connectors or contact fields. */
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const context = {window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'profile-assistant-data.js'),'utf8'),context,{timeout:1000});
const profile = context.window.THE_PALM_PROFILE;
const revision = 'd0955cfa3bb98b2c98fa8910a4a6bb8f6e817f10';
const sourceUri = 'https://github.com/Utpal-Mishra/The-Palm/blob/'+revision+'/profile-assistant-data.js';
const records=[];
function add(id,kind,label,locator){
 records.push({id,kind,label,sourceUri,sourceRevision:revision,locator,visibility:'public',approval:'pending',verification:'self-reported-source',indexEligible:false});
}
profile.evidence.forEach((v,i)=>add('PALM-CLAIM-'+String(i+1).padStart(3,'0'),'theme',v.theme,'evidence['+i+']'));
profile.experience.forEach((v,i)=> {
 add('PALM-ROLE-'+String(i+1).padStart(3,'0'),'experience',v.organisation,'experience['+i+']');
 v.evidence.forEach((_,j)=>add('PALM-ROLE-'+String(i+1).padStart(3,'0')+'-E'+String(j+1).padStart(2,'0'),'role-claim',v.organisation,'experience['+i+'].evidence['+j+']'));
});
profile.projects.forEach((v,i)=>add('PALM-PROJECT-'+String(i+1).padStart(3,'0'),'project',v.name,'projects['+i+']'));
profile.education.forEach((v,i)=>add('PALM-EDU-'+String(i+1).padStart(3,'0'),'education',v.institution,'education['+i+']'));
const inventory={schemaVersion:1,sourceRevision:revision,policy:{allowedVisibility:'public',requiredApproval:'approved',retrievalEnabled:false},records};
fs.writeFileSync(path.join(root,'data/evidence-inventory.json'),JSON.stringify(inventory,null,2)+'\n');
console.log(records.length+' source records inventoried; 0 eligible for indexing pending individual approval.');
