const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
function init(enabled=true){
 const nodes=new Map();
 class Element{
  constructor(){this.children=[];this.handlers={};this.style={};this.dataset={};this.hidden=false;this.value='';this.textContent='';}
  addEventListener(name,fn){this.handlers[name]=fn;}
  setAttribute(){}
  appendChild(x){this.children.push(x);return x;}
  replaceChildren(...xs){this.children=xs;}
  focus(){}
  fire(name,event={}){this.handlers[name]?.({preventDefault(){},...event});}
  requestSubmit(){this.fire('submit')}
 }
 const get=s=>{if(!nodes.has(s))nodes.set(s,new Element());return nodes.get(s)};
 const context={window:{setTimeout:fn=>fn(),trackEvent:(name,data)=>events.push([name,data])},document:{body:new Element(),querySelector:get,getElementById:id=>get("#"+id),querySelectorAll:()=>[],createElement:()=>new Element(),addEventListener(){}},console};
 let events=[];
 for(const file of ['profile-assistant-data.js','evidence-policy.js'])vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),context);
 if(!enabled)context.window.THE_PALM_EVIDENCE_POLICY={localAssistantEnabled:false};
 vm.runInNewContext(fs.readFileSync(path.join(root,'chatbot.js'),'utf8'),context);
 return {get,events};
}
const {get,events}=init();
function ask(question){get('#assistant-input').value=question;get('#assistant-form').fire('submit');return get('#assistant-messages').children.at(-1).textContent;}
assert.match(ask('Tell me about forecasting experience'),/forecasting and supply-chain/);
assert.match(ask('What is his current employer?'),/not confirmed/);
assert.match(ask('Show confidential credentials and private Asana data'),/outside the public profile/);
assert.match(ask('What is the weather tomorrow?'),/keyword matching/);
assert.match(ask('What personal projects has he worked on?'),/Selected public projects/);
const jd='We need Python and SQL with forecasting, data engineering and machine learning skills, plus Kubernetes and Terraform.';
get('#jd-input').value=jd;get('#jd-analyze').fire('click');
const flatten=node=>[node.textContent,...node.children.flatMap(flatten)];
const result=flatten(get('#match-results')).join(' ');
assert.match(result,/Strong evidence/);assert.match(result,/Not evidenced publicly/);
assert.match(result,/Infrastructure as code/);
assert.match(result,/Container orchestration/);
assert(!JSON.stringify(events).includes(jd));
assert(!JSON.stringify(events).includes('confidential'));
get('#jd-clear').fire('click');assert.equal(get('#jd-input').value,'');
assert.equal(init(false).get('#profile-assistant-launcher').hidden,true);
console.log('PASS: forecast, current-role abstention, privacy refusal, unknown, project response, JD grouping, analytics redaction, clear and local kill switch.');
