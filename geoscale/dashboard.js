'use strict';
const $ = id => document.getElementById(id);
const paths = {
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  chevron:'M6 9l6 6 6-6',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',
  sliders:'M4 7h5m4 0h7M4 17h10m4 0h2 M9 4v6h4V4z M14 14v6h4v-6z',
  layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  flask:'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3 M8 14h8',
  activity:'M2 12h5l3-9 4 18 3-9h5',waves:'M2 6q3-3 6 0t6 0 7 0M2 12q3-3 6 0t6 0 7 0 M2 18q3-3 6 0t6 0 7 0',
  tool:'M14 4a6 6 0 0 0-4 7L3 18a2 2 0 0 0 3 3l7-7a6 6 0 0 0 8-7l-4 4-4-4 4-4z',
  download:'M4 15v5h16v-5 M12 3v12m-5-5 5 5 5-5',
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 5 2l-2 2v1M12 17h.01',
  database:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0 M4 6v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v5m0-9h.01',
  panel:'M4 4v16m5-8h12m-8-4-4 4 4 4',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  settings:'M10 2h4l.7 2.7 2.4 1.4 2.7-.8 2 3.5-2.1 2v2.5l2.1 2-2 3.5-2.7-.8-2.4 1.4L14 22h-4l-.7-2.6L7 18l-2.8.8-2-3.5 2.1-2v-2.5l-2.1-2 2-3.5L7 6.1l2.3-1.4z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  bell:'M5 10a7 7 0 0 1 14 0q0 5 2 7H3q2-2 2-7M10 20q2 2 4 0',
  home:'M3 10l9-7 9 7v10H3zM10 20v-6h4v6',alert:'M11 4 2 20h20L13 4q-1-2-2 0z M12 10v4m0 3h.01',
  shield:'M12 2q4 3 8 3v7q0 6-8 10-8-4-8-10V5q4 0 8-3z M9 12l2 2 4-5',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7z',chart:'M3 3v18h18 M7 15l4-6 4 3 5-8',
  pie:'M10 3a9 9 0 1 0 11 11H10z M14 2v8h8a9 9 0 0 0-8-8z',
  calendar:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4', close:'M6 6l12 12M6 18 18 6',
  gauge:'M5 19a10 10 0 1 1 14 0z M12 14l5-6 M6 12h1m5-6v1',
  temp:'M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M12 10v8',
  drop:'M12 2C9 7 4 11 4 15a8 8 0 0 0 16 0c0-4-5-8-8-13z M8 15q0 3 3 3',
  check:'M5 12l5 5 9-10',reset:'M3 11a9 9 0 1 1 2 7 M3 4v7h7',
  print:'M6 9V3h12v6M6 17H3V9h18v8h-3 M6 14h12v7H6z'
};
function svg(name) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+
    paths[name].split(' M').map((d,i)=>'<path d="'+(i?'M':'')+d+'"/>').join('')+'</svg>';
}
const icon = name => '<i>'+svg(name)+'</i>';
document.querySelectorAll('[data-icon]').forEach(i => i.innerHTML=svg(i.dataset.icon));
const {presets,fields,units,bands,level,equilibrium,hydraulic,series,averages,mean}=simulation;
let mode='Baseline', params={...presets.Baseline}, period='1H', day=7;
const periods={'1H':1,'1D':24,'3D':72,'1W':168};
const fmt=(n,d=2)=>n.toFixed(d);
const time=h=>String(h).padStart(2,'0')+':00';
const actions=[
  ['conditions','sliders','Edit Conditions'],['scenarios','layers','Load Scenario'],
  ['hydraulics','waves','Hydraulic Impact'],['alerts','tool','Review Alerts'],
  ['export','download','Export CSV'],['reset','reset','Reset Demo']
];
$('actions').innerHTML=actions.map(([a,i,label])=>`<button data-action="${a}">${icon(i)}${label}</button>`).join('');
function tabs(id,options,selected) {
  $(id).innerHTML=options.map(key=>`<button data-action="${id}" data-key="${key}" aria-pressed="${key===selected}">${key}</button>`).join('');
}
function plot(values,id,color,lo,hi,compact=false) {
  const points=values.map((v,i)=>[100*i/(values.length-1),100-(v-lo)/(hi-lo)*100]);
  const d='M'+points.map(([x,y])=>x+','+y).join(' L');
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${color}" stop-opacity="${compact?.66:.29}"/><stop offset="1" stop-color="${color}" stop-opacity=".015"/></linearGradient></defs>
    <path d="${d} L100 100 H0 Z" fill="url(#${id})"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-linejoin="round" stroke-width="${compact?1.1:1.6}" vector-effect="non-scaling-stroke"/></svg>`;
}
function spark(values,n) {
  const lo=Math.min(...values),hi=Math.max(...values);
  if(n===0) return plot(values,'mini','#fa712c',lo-.04,hi+.025,true);
  const range=hi-lo||1;
  return '<svg class="spark" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">'+values.map((v,i)=>{
    const height=9+39*(v-lo)/range;
    const on=n===1?i===4:n===2?i%3===1:i===9;
    return `<rect x="${i*6.4+1}" y="${n===1?25-height/2:50-height}" width="${n===3?4.8:3}" height="${height}" rx="1.4" fill="${on?'#f66b29':'#e9ebef'}"/>`;
  }).join('')+'</svg>';
}
function renderTop() {
  const p=params, s=p.silica/equilibrium(p.temp), h=hydraulic(p), data=series(p).slice(-16);
  const alerts=averages(p,1).filter(x=>x>=1).length+(h.available<80?1:0);
  $('alertCount').textContent=$('alerts').textContent=alerts;
  $('notification').hidden=!alerts;
  tabs('modes',mode==='Custom'?[...Object.keys(presets),'Custom']:Object.keys(presets),mode);
  const rows=[
    ['Silica Saturation Index','gauge',fmt(s),'',s>1?'Supersaturated':s<1?'Undersaturated':'At equilibrium','physics',data.map(x=>x.ssi)],
    ['Brine Temperature','temp',fmt(p.temp,0),'°C','Reinjection line','conditions',data.map(x=>x.temp)],
    ['Dissolved Silica','drop',fmt(p.silica,0),'mg/kg','As SiO₂','conditions',data.map(x=>x.silica)],
    ['Pressure Drop','activity',fmt(h.drop,h.drop<.01?4:2),'bar','Pipe section','hydraulics',data.map(x=>hydraulic({...p,rate:p.rate*x.silica/p.silica}).drop)]
  ];
  $('metrics').innerHTML=rows.map(([title,i,n,u,note,a,history],k)=>`<button class="card metric" data-action="${a}">
    <span class="row">${title}${icon(i)}</span><span><strong>${n} <span>${u}</span></strong><small>${note}</small></span>
    ${k?spark(history,k):'<span class="spark">'+spark(history,k)+'</span>'}</button>`).join('');
  $('flow').innerHTML=`<div class="row"><span>${fmt(h.diameter,0)} mm effective diameter</span><b>${fmt(h.available,1)}%</b></div><div class="dots" aria-hidden="true">${Array.from({length:16},(_,i)=>'<span style="background:linear-gradient(90deg,var(--orange) '+Math.max(0,Math.min(100,h.available*16-100*i))+'%,#e8e9ed 0)"></span>').join('')}</div>`;
}
function renderUnits(){
  tabs('periods',Object.keys(periods),period);
  const values=averages(params,periods[period]),peak=Math.max(...values);
  const max=Math.max(2,Math.ceil(peak*2)/2);
  const axis=Array.from({length:5},(_,i)=>'<span>'+Number((max*(4-i)/4).toFixed(2))+'</span>').join('');
  $('bars').innerHTML='<div class="axis">'+axis+'</div>'+units.map(([name,full],i)=>
    `<button class="bar ${values[i]===peak?'peak':''}" data-action="unit" data-key="${i}" data-short="${['Sep.','Flash','HX-01','Bypass','Pump','Inj.'][i]}" aria-label="${full} SSI ${fmt(values[i])}">
    <span class="column"><span class="fill" style="height:${100*values[i]/max}%">${fmt(values[i])}</span></span><span>${name}</span></button>`).join('');
  $('details').innerHTML=units.map(([,full],i)=>{
    const x=values[i], status=x>=1?'Above threshold':'Below threshold';
    return `<button class="unit" data-action="unit" data-key="${i}" title="${status}">${full}<b>SSI: ${fmt(x)}<span class="mark" aria-label="${status}" style="background:${x>=1?bands[level(x)][2]:'var(--green)'}">${x>=1?'!':icon('check')}</span></b></button>`;
  }).join('');
}
const swatch=c=>`<i class="swatch" style="--color:${c}"></i>`;
$('legend').innerHTML=bands.map(([label,range,c])=>`<span>${swatch(c)}${label} (${range})</span>`).join('');
function chart(values,id,color,labels,digits) {
  const min=Math.min(...values),max=Math.max(...values);
  const step=digits?.05:2;
  const lo=Math.max(0,Math.floor(min/step-1)*step);
  const hi=lo+4*step*Math.ceil((max-lo+step)/(step*4));
  const axis=Array.from({length:5},(_,i)=>'<span>'+fmt(hi-i*(hi-lo)/4,digits)+'</span>').join('');
  $(id).innerHTML=`<div class="chart"><div class="axis">${axis}</div><div class="plot">${plot(values,id+'Gradient',color,lo,hi)}</div><div class="labels">${labels.map(x=>'<span>'+x+'</span>').join('')}</div></div>`;
}
function renderHistory(){
  const all=series(params), start=(day-1)*24, readings=all.slice(start,start+24);
  $('day').textContent=$('mapDay').textContent='Day '+day;
  document.querySelector('[data-action=prev]').disabled=day===1;
  document.querySelector('[data-action=next]').disabled=day===7;
  $('hours').innerHTML=readings.slice(9,19).map(({ssi},i)=>{
    const [label,,c]=bands[level(ssi)];
    return `<button class="hour" data-action="hour" data-key="${i+9}" style="--color:${c}" aria-label="${time(i+9)}, SSI ${fmt(ssi)}, ${label}">
      <span class="row">${time(i+9)}${swatch(c)}</span><b>${fmt(ssi)}</b><span class="track"><span style="width:${Math.min(ssi/2*100,100)}%"></span></span></button>`;
  }).join('');
  const values=readings.map(r=>r.ssi);
  chart(values,'trend','#f58246',[0,4,8,12,16,20,23].map(time),2);
  const line=$('trend').querySelector('.plot');
  const show=i=>$('readout').textContent=time(i)+' · SSI '+fmt(values[i])+' · '+bands[level(values[i])][0];
  const peak=values.indexOf(Math.max(...values));
  show(peak);
  line.onpointermove=e=>show(Math.min(23,Math.max(0,Math.round((e.clientX-line.getBoundingClientRect().left)/line.clientWidth*23))));
  line.onpointerleave=()=>show(peak);
  const days=Array.from({length:7},(_,i)=>mean(all.slice(i*24,i*24+24).map(r=>r.temp)));
  chart(days,'temperature','#0c495a',days.map((_,i)=>'Day '+(i+1)),0);
  $('summary').innerHTML=entry('Mean SSI · Day '+day,fmt(mean(values)))+entry('Peak SSI · Day '+day,fmt(values[peak]))+entry('Hours above 1.00',values.filter(v=>v>1).length+' / 24');
  const totals=bands.map((_,i)=>values.filter(x=>level(x)===i).length);
  $('distribution').innerHTML='<div class="stack">'+totals.map((v,i)=>v?`<span style="flex:${v};background:${bands[i][2]}"></span>`:'').join('')+'</div><div class="breakdown">'+bands.map(([label,,c],i)=>`<span>${swatch(c)} ${label}<b>${totals[i]} h</b></span>`).join('')+'</div>';
  $('map').innerHTML=units.map(([name],i)=>'<span>'+name+'</span>'+series(params,i).slice(start,start+24).map(({ssi},h)=>{
    const label=name+' · '+time(h)+' · SSI '+fmt(ssi);
    return `<button title="${label}" aria-label="${label}" data-action="point" data-key="${i*24+h}" style="background:${shade(ssi)}"></button>`;
  }).join('')).join('')+'<div class="scale">00:00 – 23:00 · Low '+[.6,.9,1.2,1.5,1.8].map(x=>swatch(shade(x))).join('')+' High</div>';
}
function shade(x){return 'hsl(20 95% '+Math.max(42,Math.min(96,119-x*42))+'%)'}
function render(){renderTop();renderUnits();renderHistory()}

const dialog=$('dialog');
const entry=(k,v)=>`<div class="row entry"><span>${k}</span><b>${v}</b></div>`;
const primary=(action,label)=>`<button class="primary" data-action="${action}">${label}</button>`;
function openPanel(title,html){
  $('dialogTitle').textContent=title;
  $('content').innerHTML=html;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  dialog.querySelector('input,button').focus();
}
let timer;
function toast(message){
  $('toast').textContent=message;
  clearTimeout(timer);
  timer=setTimeout(()=>$('toast').textContent='',3000);
}
function conditions(){
  openPanel('Operating Conditions',`<p>Set the reinjection conditions for the last hour of day 7. Earlier readings and unit comparisons use simulated offsets.</p>
    <form id="settings"><fieldset>${Object.entries(fields).map(([key,[label,unit,min,max]])=>
    `<label>${label} (${unit})<input name="${key}" type="number" required min="${min}" max="${max}" step="1" value="${params[key]}" title="${min} – ${max} ${unit}"></label>`).join('')}</fieldset>
    <p>Deposit thickness is an independent assumption. This demo does not predict wall deposition.</p>
    <div class="row"><button class="secondary" type="button" data-action="reset">Reset demo</button><button class="primary" type="submit">Apply conditions</button></div></form>`);
  $('settings').onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    params=Object.fromEntries(Object.keys(fields).map(k=>[k,Number(data.get(k))]));
    mode='Custom';dialog.close();render();toast('Custom conditions applied');
  };
}
function scenarioList(){
  const choices=Object.entries(presets).map(([key,p])=>`<button class="result" data-action="modes" data-key="${key}">${icon('layers')}<span><b>${key}</b><small>${p.temp} °C · ${p.silica} mg/kg · ${p.thickness} mm deposit</small></span>${icon('right')}</button>`).join('');
  openPanel('Demo Scenarios','<p>Choose a hypothetical reinjection scenario. This replaces any custom inputs.</p>'+choices+primary('conditions','Edit conditions'));
}
function physics(){
  const s=equilibrium(params.temp);
  openPanel('Scaling Physics',entry('Equilibrium silica',fmt(s)+' mg/kg')+entry('Silica saturation index',fmt(params.silica/s))+entry('Excess silica',fmt(Math.max(0,params.silica-s))+' mg/kg')+
    '<p>The demo divides dissolved silica by the equilibrium concentration. SSI above 1 indicates supersaturation in this calculation. It cannot establish that deposits have formed.</p>'+primary('sensitivity','View input sensitivity'));
}
function sensitivity(){
  const p=params;
  openPanel('Uncertainty & Input Sensitivity','<p>Illustrative sensitivity of the current reinjection SSI to changes in one input at a time. These ranges are not confidence intervals.</p>'+
    entry('Current SSI',fmt(p.silica/equilibrium(p.temp)))+
    entry('Temperature ±5 °C',fmt(p.silica/equilibrium(p.temp+5))+' – '+fmt(p.silica/equilibrium(p.temp-5)))+
    entry('Silica ±5%',fmt(.95*p.silica/equilibrium(p.temp))+' – '+fmt(1.05*p.silica/equilibrium(p.temp)))+primary('conditions','Edit conditions'));
}
function hydraulics(){
  const h=hydraulic(params);
  openPanel('Hydraulic Impact',entry('Assumed deposit',params.thickness+' mm')+entry('Effective diameter',fmt(h.diameter,0)+' mm')+
    entry('Flow area reduction',fmt(100-h.available,1)+'%')+entry('Flow velocity',fmt(h.velocity)+' m/s')+entry('Pressure drop',fmt(h.drop,4)+' bar')+
    '<p>The demo assumes a uniform deposit on both sides of the diameter and a fixed Darcy friction factor of 0.02. The pressure drop is illustrative.</p>'+primary('conditions','Edit pipe inputs'));
}
function alerts(){
  const flags=averages(params,1).map((x,i)=>x>=1?entry(units[i][1],bands[level(x)][0]+' · SSI '+fmt(x)):'').join('');
  const h=hydraulic(params),restriction=h.available<80?entry('Available area',fmt(h.available,1)+'%'):'';
  openPanel('Inspection Priority','<p>Demo alerts use the latest hour. Units with SSI ≥ 1.00 and pipes with less than 80% of the original flow area are highlighted for review.</p>'+
    (flags+restriction||'<p>No demo thresholds crossed.</p>')+'<p>These thresholds are illustrative and have not been validated for field decisions.</p>'+primary('physics','Review scaling physics'));
}
function point(i,h){
  const r=series(params,i)[24*(day-1)+h];
  openPanel(units[i][1]+' · Day '+day+', '+time(h),entry('Temperature',fmt(r.temp,1)+' °C')+entry('Silica',fmt(r.silica,1)+' mg/kg')+entry('SSI',fmt(r.ssi,3))+entry('Demo band',bands[level(r.ssi)][0])+'<p>Simulated hourly reading.</p>');
}
function unit(i){
  const values=averages(params,periods[period]), lines=Object.entries(periods).map(([k,n])=>entry(k+' mean SSI',fmt(averages(params,n)[i],3))).join('');
  openPanel(units[i][1],entry('Selected period',period+' · '+bands[level(values[i])][0])+lines+'<p>Rolling averages end at day 7, 23:00. Orange highlights the highest mean on the unit chart.</p>');
}
function model(){
  openPanel('About GeoScale AI','<p>A demonstration dashboard for exploring silica supersaturation and hydraulic restriction in geothermal brine systems. All readings are hypothetical.</p><h3>Simulation assumptions</h3><p>The demo uses log₁₀(Ceq) = 4.52 − 731 / (T + 273.15), with T in °C and Ceq in mg/kg. SSI is dissolved silica divided by Ceq. No salinity or pH correction is applied.</p><p>Unit and hourly differences are synthetic. Pressure follows the Darcy–Weisbach calculation with a fixed friction factor. The pressure sparkline varies flow proportionally to the simulated silica series for illustration.</p><h3>Scope</h3><p>No field data, trained AI model or validated maintenance predictions are included. Do not use for operational decisions.</p>'+primary('help','Dashboard guide'));
}
function help(){
  openPanel('Dashboard Guide','<h3>Choose a scenario</h3><p>Compare Baseline, Elevated and Restricted or edit the inputs. The four top cards show day 7 at 23:00. Select a card to see details.</p><h3>Explore the chart</h3><p>Use 1H through 1W to average each unit over the last hour, day, three days or week. Orange marks the largest value. A check indicates SSI below 1.00.</p><h3>Review past readings</h3><p>Change the day in Saturation History. The ten hourly cards show 09:00–18:00 on a scale up to 2.00. The trend, distribution and map cover all 24 hours. Select any map cell for its values.</p><p>Press Ctrl K to search. Export CSV saves all seven simulated days and six units.</p>');
}
function exportData(){
  const lines=['source,scenario,unit,day,hour,temperature_C,silica_mg_kg,SSI,band'];
  units.forEach(([name],i)=>series(params,i).forEach((r,t)=>lines.push(['hypothetical',mode,name,Math.floor(t/24)+1,time(t%24),fmt(r.temp),fmt(r.silica),fmt(r.ssi,5),bands[level(r.ssi)][0]].join(','))));
  const url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;a.download='geoscale-demo-'+mode.toLowerCase()+'.csv';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
  toast('Demo CSV prepared');
}
function search(){
  openPanel('Search Dashboard','<input type="search" placeholder="Search pages and tools" aria-label="Search pages and tools" id="query"><div id="results"></div>');
  const results=$('results'), query=$('query');
  const items=[...document.querySelectorAll('nav a,nav button')];
  function filter(){
    results.replaceChildren();
    for(const item of items){
      const label=item.firstChild.nodeType===3?item.textContent:item.childNodes[1].textContent;
      if(!label.toLowerCase().includes(query.value.trim().toLowerCase()))continue;
      const b=document.createElement('button');b.className='result';b.textContent=label;
      b.onclick=()=>{dialog.close();item.click()};
      results.append(b);
    }
    if(!results.children.length)results.textContent='No matches found.';
  }
  query.oninput=filter;
  query.onkeydown=e=>{if(e.key==='Enter')results.querySelector('button')?.click()};
  filter();query.focus();
}
const compact=matchMedia('(max-width:1020px)');
const menuButton=document.querySelector('[data-action=menu].icon');
function menuState(){
  const visible=compact.matches?document.body.classList.contains('locked'):!document.body.classList.contains('collapsed');
  menuButton.setAttribute('aria-expanded',String(visible));
  document.querySelector('.workspace').inert=compact.matches&&visible;
}
function closeMenu(){
  if(document.body.classList.contains('locked')){
    document.body.classList.remove('locked');menuState();menuButton.focus();
  }
}
compact.addEventListener('change',()=>{closeMenu();menuState()});
menuState();
const panels={conditions,scenarios:scenarioList,physics,sensitivity,hydraulics,alerts,model,help,search};
document.addEventListener('click',async e=>{
  const target=e.target.closest('button,a');
  if(!target)return;
  const {action,key}=target.dataset;
  if(action==='menu'){
    if(compact.matches&&document.body.classList.contains('locked'))return closeMenu();
    document.body.classList.toggle(compact.matches?'locked':'collapsed');menuState();
    if(compact.matches)document.querySelector('.brand').focus();
    return;
  }
  closeMenu();
  if(!action)return;
  if(panels[action])return panels[action]();
  switch(action){
    case 'close':dialog.close();break;
    case 'fullscreen':
      try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
      catch{toast('Full screen is unavailable in this browser.')}
      break;
    case 'prev':case 'next':
      day=Math.max(1,Math.min(7,day+(action==='prev'?-1:1)));renderHistory();break;
    case 'periods':
      period=key;renderUnits();$('periods').querySelector('[aria-pressed=true]').focus({preventScroll:true});break;
    case 'unit':unit(Number(key));break;
    case 'hour':point(5,Number(key));break;
    case 'point':point(Math.floor(key/24),key%24);break;
    case 'export':exportData();break;
    case 'reset':case 'modes':
      if(key==='Custom')return conditions();
      if(action==='reset'){period='1H';day=7}
      mode=key||'Baseline';params={...presets[mode]};dialog.close();render();
      if(target.closest('#modes')||target.parentElement===null)$('modes').querySelector('[aria-pressed=true]').focus({preventScroll:true});
      toast(action==='reset'?'Demo reset':mode+' scenario applied');
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!dialog.open)closeMenu();
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!dialog.open){
    e.preventDefault();closeMenu();search();
  }
});
const links=[...document.querySelectorAll('.children a')];
function activeSection(){
  const active=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=96).pop()||links[0];
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-3&&scrollY>0;
  for(const link of links){
    if(link===(atEnd?links.at(-1):active))link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',activeSection,{passive:true});
render();activeSection();

