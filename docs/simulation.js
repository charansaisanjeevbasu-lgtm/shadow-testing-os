// Deterministic synthetic resilience model. It never stresses real systems.
export function mountSimulation(section,api,report){
 section.innerHTML='<div class="section-label">Synthetic model</div><h2>Resilience simulator</h2><p>Model a synthetic fault and recovery timeline without stressing real systems.</p><div class="toolbar"><label>Fault<select id="fault"><option>Latency</option><option>Memory pressure</option><option>CPU load</option><option>Database error</option></select></label><label>Intensity %<input id="intensity" type="number" min="1" max="100" value="65"></label><label>Duration (s)<input id="duration" type="number" min="1" max="60" value="10"></label><button id="run">Run simulation</button><button class="secondary" id="export" disabled>Export report</button></div><div id="timeline"><p>Health timeline appears after the simulation runs.</p></div><output class="notice" aria-live="polite"></output>';
 const $=s=>section.querySelector(s);let last;
 $('#run').onclick=()=>{
  const fault=$('#fault').value,intensity=Math.min(100,Math.max(1,Number($('#intensity').value)||1)),duration=Math.min(60,Math.max(1,Math.floor(Number($('#duration').value)||1)));
  const weight={'Latency':.75,'Memory pressure':.95,'CPU load':.85,'Database error':1.05}[fault],points=[];
  for(let t=0;t<=duration+6;t++){const load=t<duration?intensity*weight*(1-Math.exp(-(t+1)/3)):intensity*weight*(1-Math.exp(-duration/3))*Math.exp(-(t-duration+1)/2);const health=Math.round(Math.max(0,100-load));points.push({second:t,health});}
  const minimum=Math.min(...points.map(p=>p.health)),status=minimum>=70?'Passed':'Failed';last={fault,intensity,duration,minimum,status,points,mode:'synthetic'};
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 500 120');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Synthetic health timeline');
  const line=document.createElementNS(ns,'polyline');line.setAttribute('points',points.map((p,i)=>[10+i*480/(points.length-1),110-p.health].join(',')).join(' '));line.setAttribute('fill','none');line.setAttribute('stroke','var(--accent)');line.setAttribute('stroke-width','3');svg.append(line);$('#timeline').replaceChildren(svg);
  api.add({name:fault+' simulation',fault,duration,status});report('Minimum synthetic health: '+minimum+'/100 · '+status);$('#export').disabled=false;
 };
 $('#export').onclick=()=>{if(!last)return;const u=URL.createObjectURL(new Blob([JSON.stringify(last,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='resilience-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
}
