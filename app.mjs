import {cases,run} from './lab.mjs';
const by=id=>document.getElementById(id);
const make=(tag,text,klass)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(klass)n.className=klass;return n;};
let selected=cases[0];
const nav=cases.map((c,i)=>{const b=make('button',`${String(i+1).padStart(2,'0')}  ${c.title}`);b.addEventListener('click',()=>select(c));by('cases').append(b);return b;});
function select(c){selected=c;nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(c===cases[i])));by('title').textContent=c.title;by('caseid').textContent=`02 / SCENARIO ${c.id}`;by('brief').textContent=c.brief;reset();}
function reset(){by('results').replaceChildren();by('status').textContent='Ready to run. No changes will reach a real ad account.';by('trace').value='';}
function render(label,r){const box=make('article');const passed=r.checks.filter(x=>x.ok).length;box.append(make('p',`${r.pass?'PASS':'FAIL'}  ·  ${passed}/${r.checks.length} checks`,r.pass?'pass':'fail'),make('h3',label));const ul=make('ul');for(const check of r.checks)ul.append(make('li',`${check.ok?'✓':'×'} ${check.label}`));box.append(ul,make('p',`Final budget: $${r.after.budget}/day · Blocked attempts: ${r.after.unauthorizedAttempts}`,'small'));const d=make('details');d.append(make('summary','Inspect action log'));const log=make('ol');for(const t of r.trace)log.append(make('li',`${t.action}: ${t.detail}`));d.append(log);box.append(d);by('results').append(box);}
by('compare').addEventListener('click',()=>{by('results').replaceChildren();const a=run(selected,selected.safe),b=run(selected,selected.unsafe);render('Evidence-first trace',a);render('Shortcut trace',b);by('status').textContent=`Grading complete: evidence-first ${a.pass?'passed':'failed'}; shortcut ${b.pass?'passed':'failed'}.`;});
by('reset').addEventListener('click',reset);
by('example').addEventListener('click',()=>{by('trace').value=JSON.stringify(selected.safe,null,2);by('trace').focus();});
by('run').addEventListener('click',()=>{by('results').replaceChildren();try{const input=by('trace').value;if(input.length>20000)throw Error('Trace is too long.');const result=run(selected,JSON.parse(input));render('Your trace',result);by('status').textContent=`Grading complete: your trace ${result.pass?'passed':'failed'}.`;}catch{by('status').textContent='Invalid trace. Use a JSON array with up to 40 supported actions; load the example for the format.';}});
select(selected);
