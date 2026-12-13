// Illustrative data only. The controls describe the reinjection point at 23:00 on day 7.
const simulation = (() => {
  const presets = {
    Baseline: {temp:125, silica:600, diameter:300, thickness:6, length:750, rate:105, density:950},
    Elevated: {temp:108, silica:680, diameter:300, thickness:6, length:750, rate:105, density:950},
    Restricted: {temp:125, silica:600, diameter:300, thickness:30, length:750, rate:105, density:950}
  };
  const fields = {
    temp:['Brine temperature','°C',80,200], silica:['Dissolved silica','mg/kg',100,1200],
    diameter:['Pipe diameter','mm',100,1000], thickness:['Assumed deposit','mm',0,45],
    length:['Pipe length','m',10,5000], rate:['Flow rate','L/s',1,500], density:['Fluid density','kg/m³',800,1200]
  };
  const units = [
    ['Separator','Steam separator',25,1.02],['Flash tank','Flash tank',32,1],
    ['HX-01','Heat exchanger',-14,1],['Bypass','Bypass line',54,.93],
    ['Pump','Brine pump',18,.98],['Injection','Reinjection line',0,1]
  ];
  const bands = [
    ['Low','< 0.80','#18b677'],['Watch','0.80 – < 1.00','#e7ae12'],
    ['Elevated','1.00 – < 1.40','#f66b29'],['High','≥ 1.40','#e13b42']
  ];
  const level = x => x<.8 ? 0 : x<1 ? 1 : x<1.4 ? 2 : 3;
  const equilibrium = c => 10 ** (4.52 - 731/(c+273.15));
  function hydraulic(p) {
    const d = (p.diameter - 2*p.thickness)/1000;
    const area = Math.PI*d*d/4;
    const velocity = p.rate/1000/area;
    const drop = .02*p.length/d*p.density*velocity**2/2/1e5;
    return {diameter:d*1000, area, velocity, drop, available:(1000*d/p.diameter)**2*100};
  }
  // Synthetic offsets create a repeatable, seven-day demonstration for each preset.
  const pattern = [4,-3,8,2,-5,13,-4,4,11,-2,8,22,-10,5,-7,14,-8,9,0,-4,10,17,-3,0];
  const days = [12,9,1,3,10,5,0];
  function reading(p,unit,t) {
    const h=t%24, day=Math.floor(t/24);
    const temp=p.temp+units[unit][2]+days[day]+pattern[h];
    const silica=p.silica*units[unit][3]*(1+.062*(Math.sin((t-167)*1.7)));
    return {temp,silica,ssi:silica/equilibrium(temp)};
  }
  function series(p,unit=5) {
    return Array.from({length:168},(_,i)=>reading(p,unit,i));
  }
  function mean(values) {return values.reduce((a,b)=>a+b,0)/values.length}
  function averages(p,n) {
    return units.map((_,i)=>mean(series(p,i).slice(-n).map(r=>r.ssi)));
  }
  return {presets, fields, units, bands, level, equilibrium, hydraulic, series, mean, averages};
})();
