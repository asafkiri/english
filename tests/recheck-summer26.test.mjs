import test from 'node:test';
import assert from 'node:assert/strict';
import {parts} from './fixtures/dual-feed.mjs';
import {readNetwork} from '../assets/dual-feed-intro.mjs';

// Use the spoken checkpoints, including times inside long explanations.
// Pausing or seeking renders the final frame of the selected cue (t=60).
const models={
 'neutral-summer-a':{
  currents:{currents:[{r:238,a:-30},{r:170,a:-149},{r:151.55,a:78.59}],total:{r:175.83,a:-119.94}},
  phases:{phases:[0,-120,120].map(a=>({r:231,a})),neutral:{r:55.25,a:-84.03}}
 },
 'dual-feed-summer-a':readNetwork(parts)
};

const checkpoints={
 'neutral-summer-a':[
  [184,/Iₙ = I₁/,/175\.83/],[345,/Iₙ = I₁/,/175\.83/],[351,/175\.83/],
  [404,/Uₙ = \?/,/55\.25/],[432,/Uₙ = \?/,/55\.25/],[445,/55\.25/]],
 'dual-feed-summer-a':[
  [312,/IAB = IB/,/121\.19|116\.90/],[650,/121\.19/],
  [675,/12 V/,/11\.314|0\.686|2\.8285/],[794,/0\.686/,/11\.314/],[808,/11\.314/],
  [824,/J = \?/,/2\.443|49\.61/],[905,/2\.443/,/49\.61/],[926,/49\.61/]],
 'breakers-summer-a':[
  [863,/Ish = \?/,/17\.8768/],[880,/17\.8768/,/28\.12|117\.18/],[930,/28\.1231/,/117\.18/],[1015,/117\.18/]],
 'line-t-summer-a':[[594,/Is = Ir \+ Ic/,/Vs = Vm/],[658,/Vs = Vm/]],
 'transformer-summer-a':[
  [267,/cos φ/,/438\.2|292\.21|526\.69/],[513,/438\.2/,/526\.69/],[526,/526\.69/]],
 'cables-summer-a':[
  [160,/800 A/,/300 mm²|200 A/],[709,/200 A/],
  [851,/R₉₀/,/4\.21|5\.37/],[1178,/4\.21/,/5\.37/],[1245,/5\.37/]],
 'road-summer-a':[
  [391,/h = \?/,/9\.97/],[436,/9\.97/],[550,/12\.806/,/52\.10|525/],
  [593,/עמוד 1/,/21\.541|375/],[596,/52\.10°/,/525/],[603,/עמוד 2/,/375/],
  [607,/65\.17°/],[619,/525 cd/],[630,/375 cd/]],
 'regulations-summer-a':[[1170,/כחול/,/צהוב/],[1200,/צהוב־ירוק/]],
 'pi-summer-b':[[170,/75 km/,/17\.55|0\.6 µF/],[235,/0\.6 µF/]],
 'hall-summer-b':[[861,/cd\/klm/,/312\.7|12\.5/],[1037,/12\.51/]],
 'ring-summer-b':[
  [200,/40000/,/67\.923561/],[205,/67\.923561/],[415,/104\.450 A/,/11\.01|388\.99/],
  [461,/85/,/0\.04187192/],[466,/0\.04187192/],[534,/cos φ/,/9\.066498/],
  [561,/9\.066498/,/1\.940563/],[572,/1\.940563/],[600,/388\.99/],
  [662,/1,432\.13/,/111\.53/],[667,/111\.53/,/193\.40/],[670,/193\.40/],
  [857,/11018\.440778/,/85\.727/],[863,/85\.727/],[891,/−1\.490724/],
  [899,/1\.491 A/],[905,/66\.433 A/],[964,/5\.64 V/]],
 'short-summer-b':[[340,/978\.33/,/2002|1\.4472/],[411,/2002/]],
 'payback-summer-b':[[1022,/0\.936/,/0\.911|175\.61/],[1036,/קבוע/,/0\.911|175\.61/],[1150,/0\.911/]],
 'feeders-summer-b':[
  [154,/150 kW/,/184\.82 A|475\.46 A|500 A/],[185,/230\.94 A/,/475\.46 A/],[215,/475\.46 A/],
  [233.5,/90\.5/,/9\.05/],[265,/0\.79/,/0\.75/],[310,/0\.75/],
  [374,/UB = \?/,/396\.60|397\.47|398\.25/],[403,/2\.53 V/],[409,/3\.40 V/],
  [436,/475\.46 A/,/237\.73|398\.25/],[459,/1\.75 V/],[467,/396\.60/],
  [551,/0\.9172/,/0\.9361/],[554,/0\.9361/],[589,/43\.30 A/],[624,/49\.64 A/],
  [685,/I = \?/,/I = 230/],[690,/I = 230\.94 A/]],
 'earthing-summer-b':[
  [560,/Rɢ = \?/,/38\.5|66 V/],[594,/Uₜ/,/38\.5/],[650,/50 V/,/1\.381/],
  [695,/38\.5 V/,/66 V/],[705,/66 V/]],
 'mixed-summer-b':[[395,/U₀ = \?/,/325\.27/],[454,/230 V/,/325\.27/],[464,/325\.27/]]
};
for(const [name,points] of Object.entries(checkpoints)){
 test('Summer 2026 · narrated illustrations · '+name,async()=>{
  const {draw,rows}=await import('../assets/podcast/s26/'+name+'.mjs');
  for(const [at,present,absent] of points){
   const [start,id]=rows.findLast(([s])=>s<=at);
   for(const t of [at-start,60]){
    const art=draw(id,t,['source.webp','curve.webp'],models[name]);
    const labels=art.replace(/<[^>]+>/g,' ');
    const message=name+' '+at+'s · '+id+' t='+t;
    assert.match(labels,present,message);
    if(absent)assert.doesNotMatch(labels,absent,message);
   }
  }
 });
}
