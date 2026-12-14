document.addEventListener('DOMContentLoaded', async () => {
const out=document.getElementById('results');
function result(name,ok){const p=document.createElement('p');p.textContent=name+': '+(ok?'ESTETTY':'EI ESTETTY');out.append(p);}
result('Hyväksymätön JavaScript',!window.inlineRan);
document.getElementById('probe').click();result('HTML-tapahtumakoodi',!window.handlerRan);
try {eval('1+1');result('eval()',false);} catch(e){result('eval()',e instanceof EvalError);}
let violation=false;document.addEventListener('securitypolicyviolation',e=>{if(e.effectiveDirective==='connect-src')violation=true;});
try{await fetch('https://example.invalid/',{mode:'no-cors'});}catch(e){}
setTimeout(()=>{const p=document.createElement('p');p.textContent='Ulkoinen yhteys: '+(violation?'ESTETTY CSP:llä':'EI VARMISTUNUT');out.append(p);},500);
});