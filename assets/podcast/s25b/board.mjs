// Original scan geometry, bank illustrations and shared player controls.
// Regions are fractions of the verified question image; no copied question text.
import {summerB} from '../../concepts-summer-b-2025.mjs?v=tap5factory';
import {box,text,lerp,pale,sky,mint,gold,pink,dim,line,path,arrow,dot,ground,vec,polar} from '../s26/board.mjs';
export {box,text,lerp,pale,sky,mint,gold,pink,dim,line,path,arrow,dot,ground,vec,polar};
export const dimensions=[[1709,1142],[1713,2390],[1685,1975],[1706,1607],[1734,2060],[1709,2369],[1709,2400],[1699,1424]];
const regionSets=[
 {data:[.013,.191,.974,.226],power:[.013,.19,.974,.058],env:[.013,.252,.974,.103],loop:[.183,.361,.611,.056],
  load:[.057,.19,.441,.058],supply:[.795,.36,.192,.054],ground:[.013,.252,.974,.103],insulation:[.126,.304,.347,.05],
  a:[.146,.505,.82,.052],b:[.013,.559,.953,.105],c:[.092,.665,.874,.098],d:[.19,.77,.775,.154],e:[.267,.928,.7,.052]},
 // The three demand groups occupy the four right-hand columns. The power factor spans all rows.
 {data:[.0146,.0355,.9718,.0988],table:[.1379,.1621,.7272,.1795],
  g1:[.2825,.1990,.5777,.0703],g2:[.2825,.2693,.5777,.0515],g3:[.2825,.3208,.5777,.0181],pf:[.1417,.1649,.1408,.1740],
  diagram:[.0175,.3612,.9456,.3347],earth:[.0641,.4955,.2117,.2018],point:[.5573,.4106,.1311,.0598],open:[.49,.39,.46,.11],
  a:[.4961,.7335,.4903,.0230],b:[.1612,.7599,.8252,.0466],c:[.0544,.8107,.9320,.0452],
  d:[.0165,.8622,.9699,.0765],e:[.2563,.9415,.7301,.0494]},
 {data:[.013,.057,.974,.116],rho:[.830,.120,.160,.054],
  diagram:[.132,.221,.728,.501],source:[.463,.220,.377,.155],
  loadA:[.127,.483,.150,.193],loadB:[.512,.563,.154,.161],loadC:[.710,.399,.154,.228],
  a:[.582,.805,.405,.033],b:[.025,.836,.962,.062],c:[.277,.899,.710,.031],d:[.192,.929,.795,.062]},
 {data:[.039,.073,.946,.188],foundation:[.411,.074,.575,.034],source:[.044,.114,.943,.068],
  delay:[.046,.184,.94,.074],ratio:[.205,.184,.381,.035],eta:[.921,.227,.065,.031],
  table:[.137,.304,.724,.262],homes:[.137,.305,.724,.104],emergency:[.137,.409,.724,.156],
  floor:[.137,.485,.724,.027],motors:[.137,.512,.724,.053],rating:[.421,.512,.141,.052],
  motorPF:[.28,.512,.141,.052],homePF:[.28,.357,.141,.052],floorPF:[.28,.485,.141,.027],
  homeK:[.138,.357,.142,.052],motorK:[.138,.512,.142,.052],generatorPF:[.70,.649,.143,.035],
  a:[.037,.612,.931,.073],b:[.044,.689,.92,.068],c:[.033,.764,.93,.069],
  d:[.015,.842,.949,.066],e:[.071,.915,.893,.068]},
 {data:[.015,.06,.97,.199],supply:[.02,.06,.96,.026],nameplate:[.02,.087,.96,.027],loss:[.02,.114,.96,.028],
  dyn:[.02,.143,.96,.029],phase:[.293,.143,.424,.029],earth:[.02,.174,.96,.029],switch:[.02,.204,.96,.054],
  loads:[.28,.266,.45,.151],p1:[.282,.304,.445,.037],p2:[.282,.341,.445,.037],p3:[.282,.378,.445,.037],
  tap:[.148,.452,.713,.244],lv:[.149,.495,.285,.199],hv:[.434,.495,.426,.199],
  tap1:[.149,.495,.711,.039],tap2:[.149,.534,.711,.04],tap3:[.149,.574,.711,.041],
  tap4:[.149,.615,.711,.039],tap5:[.149,.654,.711,.04],
  a:[.014,.727,.97,.056],b:[.014,.788,.97,.051],c:[.014,.845,.97,.054],d:[.014,.901,.97,.031],e:[.014,.937,.97,.056]},
 {data:[.015,.035,.97,.101],diagram:[.105,.157,.79,.415],top:[.30,.155,.59,.18],bottom:[.30,.385,.59,.171],source:[.102,.337,.214,.10],switch:[.65,.235,.10,.158],bars:[.015,.618,.97,.196],a:[.015,.833,.97,.027],b:[.015,.86,.97,.027],c:[.015,.889,.97,.029],d:[.015,.917,.97,.028],e:[.015,.947,.97,.048]},
 {data:[.015,.04,.97,.19],table:[.015,.238,.96,.158],diagram:[.101,.453,.79,.331],coil:[.105,.57,.25,.21],ct:[.405,.58,.45,.083],a:[.015,.805,.97,.028],b:[.015,.834,.97,.025],c:[.015,.858,.97,.025],d:[.015,.883,.97,.051],e:[.015,.937,.97,.058]},
 {data:[.015,.047,.97,.106],diagram:[.035,.224,.93,.378],nearA:[.13,.26,.36,.25],nearB:[.39,.26,.31,.25],feed:[.44,.224,.52,.145],a:[.015,.70,.97,.06],b:[.015,.765,.97,.025],c:[.015,.80,.97,.026],d:[.015,.851,.97,.035],e:[.015,.897,.97,.089]}
];
export {cards,bars,row,parse} from '../exam-board.mjs';
import {makeTrack as track} from '../exam-board.mjs';
export function makeTrack(n,...args){
 return track({dimensions,regionSets,cropWide:n>5,art:n=>summerB.get('2025-summer-b-'+n),
  layoutLine(line,i){
   // Reflow the bank expression for narrow phones without changing its values.
   if(n===5&&i===60)return line.replace('=','=\\\\');
   if(n===4&&i===32)return line.replace('=','=\\\\');
   if(n===4&&(i===49||i===51)){
    const split=line.lastIndexOf('\\approx');
    if(split>0)return line.slice(0,split)+'\\\\'+line.slice(split);
   }
   if(n===8&&[9,20,21].includes(i))return line.replace('\\approx','\\\\\\approx');
   if(line.length>86&&!line.includes('\\begin{')&&line.includes('\\qquad'))return line.replace('\\qquad','\\\\');
   if(line.length>120&&!line.includes('\\begin{')&&line.lastIndexOf('=')>0){const j=line.lastIndexOf('=');return line.slice(0,j)+'\\\\'+line.slice(j)}
   return line;
  }
 },n,...args);
}
