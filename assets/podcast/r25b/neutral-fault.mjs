// Phase-to-earth fault on L1. The two healthy phases retain their capacitances
// to earth. Moving highlights identify paths, not the phase or magnitude of AC.
import {arrow,box,dim,dot,gold,ground,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const sub=s=>'<tspan baseline-shift="-23%" font-size="70%">'+s+'</tspan>';
const IR='I'+sub('R'), Ik='I'+sub('k'), IC='I'+sub('CK'), IL='I'+sub('L'), Uph='U'+sub('ph');
const dark='#10283c', dash='stroke-dasharray="6 7"';
const fade=(t,delay,s)=>'<g opacity="'+lerp(t,delay,.65)+'">'+s+'</g>';
function trace(d,t,c){
  return path(d,c,6)+path(d,pale,3,'stroke-dasharray="9 44" stroke-dashoffset="'+Math.round(-Math.max(0,t)*53%53)+'"');
}
function plates(x,y,c){
  return line(x-24,y-8,x+24,y-8,c,6)+line(x-24,y+8,x+24,y+8,c,6);
}

const titles={
  a:'איך נסגר מעגל התקלה?',direct:'הארקה ישירה',isolated:'אפס מבודד',
  voltage:'אפס מבודד בקצר מלא',coil:'הארקה דרך סליל פטרסן',
  resistor:'הארקה דרך נגד',caveat:'מה חסר לחישוב זרם התקלה?',d:'הדרישה לזרם התקלה הכולל'
};
const notes={
  a:'אופן חיבור האפס קובע את מסלול החזרה',
  direct:'אין עכבה נוספת בין האפס לאדמה',
  isolated:'זרם חוזר דרך קיבולי המופעים התקינים',
  voltage:'U₂E ≈ U₃E ≈ √3 · '+Uph,
  resistor:'הנגד מגביל את הזרם העובר דרכו',
  d:Ik+' ≤ 400 A',
  caveat:'חסרים קיבולי הכבלים ועכבת סדר אפס'
};
function network(t,id){
  const open=id==='isolated'||id==='voltage', coil=id==='coil', direct=id==='direct';
  const c=mint;
  // Star winding connections at the left. L1 reaches earth at the far right.
  let s=text(360,38,titles[id],pale,32)
    +trace('M82 214V88',t,sky)+dot(82,151,pale,8)+text(47,161,'N',pale,30)
    +line(82,329,636,329,dim,5)+ground(289,329);
  for(const [i,x] of [636,520,390].entries()){
    const y=88+63*i;
    if(!i)s+=trace('M82 88H120'+'a12 12 0 0 1 24 0'.repeat(4)+'H636',t,pink);
    s+=text(259,y-12,['L₁','L₂','L₃'][i],i?sky:pink,26);
    if(i){
      const cap=['voltage','caveat'].includes(id)?gold:sky;
      s+=trace('M'+x+' 329V277',t,cap)+plates(x,269,cap)
        +trace('M'+x+' 261V'+y+'H216'+'a12 12 0 0 0 -24 0'.repeat(4)+'H82',t,cap)+dot(x,329,cap,6)
        +text(x+50,280,i===1?'C₂':'C₃',cap,26);
      if(id==='voltage')s+=text(x-72,y-13,i===1?'U₂E':'U₃E',gold,26);
    }
  }
  s+=trace('M636 88V183L615 216H655L636 247V329',t,pink)
    +dot(636,329,pink,7)+text(581,73,'תקלה',pink,26)
    +text(681,173,Ik,pink,27)+ground(636,329);
  if(open){
    s+=trace('M636 329H390',t,sky)+line(82,214,82,247,sky,5)+dot(82,247,sky,7)+line(82,307,82,329,dim,5)
      +dot(82,307,dim,7)+text(165,285,'מבודד',pale,27);
  }else{
    s+=trace('M636 329H82V310',t,c)+dot(82,329,c,6);
    if(direct)s+=trace('M82 310V214',t,c)+text(192,278,'Z'+sub('N')+' = 0',c,28);
    else if(coil)s+=trace('M82 310V301'+'c-29 0 -29 -18 0 -18'.repeat(4)+'V214',t,c)
      +text(132,279,IL,c,29);
    else s+=trace('M82 310V297M82 232V214',t,c)
      +box(62,232,40,65,dark,c,3)+text(82,274,id==='a'?'?':'R',c,28)
      +text(154,276,id==='a'?'Z'+sub('N'):IR,c,29);
  }
  if(coil)return s+text(66,406,IL,mint,28)+arrow(208,397,112,397,mint,t,.15,5)
    +arrow(512,397,608,397,sky,t,.15,5)+text(654,406,IC,sky,28)
    +text(360,406,'קיזוז בכוונון אידיאלי',pale,25);
  if(id==='d'||id==='caveat'){
    s+=fade(t,.5,arrow(114,313,114,240,mint,t,.55,4)+arrow(676,198,676,272,pink,t,0,4));
    if(id==='caveat')s+=fade(t,1.3,text(259,278,IC+' = ?',gold,28));
  }
  return s+text(360,406,notes[id],id==='caveat'?gold:id==='d'?pink:pale,id==='d'?32:28);
}

function cable(t){
  let s=text(360,42,'איך נוצר קיבול בכבל?',pale,32);
  for(const [i,[r,c,label,x,y]] of [
    [145,mint,'סיכוך מוארק',273,119],[126,'#284968','בידוד',284,212],[53,gold,'מוליך',219,251]
  ].entries()){
    const end=119+i*94, color=i===1?sky:c;
    s+=fade(t,(2-i)*.45,'<circle cx="184" cy="220" r="'+r+'" fill="'+c+'"/>'
      +path('M'+x+' '+y+'L374 '+end+'H424',color,4)
      +dot(x,y,pale,5)+text(548,end+9,label,color,30));
  }
  return s+fade(t,1,line(184,364,184,385,mint,5)+ground(184,385))
    +text(500,402,'הבידוד מפריד בין המוליכים',pale,26);
}

// Equal lengths of one uniform cable add shunt capacitance in parallel.
// The optional extension increases I_CK at fixed frequency and voltage.
function distributed(t,id){
  const tuning=id==='tune', missing=id==='missing', end=id==='end';
  const title=tuning?'אותו סליל אחרי הארכת הכבל':missing?'מהו הקיבול הכולל?':end?'הוספת כבלים לרשת':'קיבול מפולג לאורך הכבל';
  let s=text(360,39,title,pale,31)
    +text(117,89,'מוליך',gold,26)+text(166,273,'סיכוך מוארק',mint,25)
    +line(44,105,422,105,gold,6)+line(44,232,422,232,mint,6)+ground(45,232);
  const extension=tuning?2:.75, k=lerp(t,extension,2);
  s+=line(422,105,422+251*k,105,gold,6)+line(422,232,422+251*k,232,mint,6);
  for(let j=0;j<5;j++){
    const x=111+j*122, c=j<3?sky:gold;
    s+=fade(t,j<3?j*.2:extension+.45+(j-3),
      line(x,105,x,160,c,4)+plates(x,168,c)+line(x,176,x,232,c,4)
      +dot(x,105,c,6)+dot(x,232,c,6));
  }
  s+=line(422,69,422,250,dim,3,dash)
    +fade(t,extension,text(543,90,'תוספת אורך',gold,25));
  if(tuning){
    return s+text(132,321,IL,mint,28)+arrow(332,313,186,313,mint,t,0,6)
      +text(628,321,IC,sky,27)+arrow(332,313,478+97*k,313,sky,t,0,6)
      +line(478,286,478,341,dim,3,dash)+dot(332,313,pale,7)
      +text(360,399,'הזרם הקיבולי גדל ונדרש כוונון מחדש',gold,28);
  }
  if(missing)return s+text(360,321,'C₀ = ?       ℓ = ?       '+IC+' = ?',gold,32)
    +text(360,396,'אין נתונים לחישוב הזרם הקיבולי',pale,28);
  return s+text(75,327,'C₀ · ℓ',sky,29)+box(143,304,521,24,dark)
    +box(143,304,312+209*k,24,sky)+line(455,294,455,338,pale,3,dash)
    +text(360,398,end?'צריך לבדוק מחדש את זרם התקלה הכולל':'ככל שהכבל ארוך יותר הקיבול גדל',pale,28);
}
function earthing(t,id){
  if(id==='cable'||id==='cables')return cable(t);
  if(['tune','cap','missing','end'].includes(id))return distributed(t,id);
  return network(t,id);
}

// Single-phase teaching model referred to the 7.2 kV side.
// The capacitor paths in network() are intentionally excluded here.
const seriesNotes={
  phase:'מודל טורי לזרם בנגד בלבד',
  z:'זהו סף העכבה הכוללת במסלול הטורי',
  source:'מזניחים רק את עכבת הרשת המזינה',
  trans:'מתח הקצר של השנאי נתון באחוזים',
  sub:'עכבת השנאי מיוחסת לצד המנועים',
  assume:'מזניחים את ההתנגדות הפנימית של השנאי',
  summary:'גם במקור חזק נשארים השנאי והנגד'
};
const modelTitle={
  phase:'ממתח קווי למתח מופעי',z:'עכבה מזערית במודל הטורי',
  source:'הספק קצר אינסופי ברשת',trans:'מתח קצר של השנאי',sub:'עכבת השנאי',
  assume:'בקירוב של היגב טהור',summary:'למה זרם הנגד סופי?'
};
function series(t,id){
  const ideal=['source','trans','sub','assume','summary'].includes(id);
  const calculated=['sub','assume','summary'].includes(id);
  const reactive=id==='assume'||id==='summary';
  const sourceColor=id==='source'?mint:sky;
  const short=ideal?(id==='source'?lerp(t,.25,1.5):1):0;
  let s=text(360,41,modelTitle[id],pale,32)
    +text(245,95,'רשת',sourceColor,27)+text(451,95,'שנאי',gold,27)
    +trace('M84 183V143H166M324 143H366M536 143H639V208',t,sky)
    +trace('M639 208L617 241H659L639 272V313H403',t,pink)
    +ground(639,313)+dot(639,313,pink,7)
    +trace('M251 313H84V251',t,mint)
    +'<circle cx="84" cy="217" r="34" fill="none" stroke="'+sky+'" stroke-width="5"/>'
    +path('M61 217Q72 192 84 217T107 217',sky,4)+dot(84,313,mint,7)
    +text(53,324,'N',mint,28)
    +trace('M166 143H324',t,sourceColor)
    +text(503,301,IR,mint,27)+arrow(569,314,441,314,mint,t,.5,5)
    +box(251,284,152,58,dark,mint,3)
    +text(327,323,id==='summary'?'R':'R = ?',mint,30);
  if(short<1)s+=box(166,113+30*short,158,60*(1-short),dark,sourceColor,5);
  s+=text(245,ideal?198:152,'X'+sub('s')+(ideal?' ≈ 0':''),sourceColor,28);
  if(reactive){
    s+=trace('M366 143H391'+'a15 15 0 0 1 30 0'.repeat(4)+'H536',t,gold)
      +text(451,198,'X ≈ |Z'+sub('TR')+'|',gold,28)
      +text(451,242,'0.5184 Ω',gold,28);
  }else s+=box(366,113,170,60,dark,gold,5)
    +text(451,152,calculated?'0.5184 Ω':'Z'+sub('TR'),gold,28);
  if(id==='z'){
    s+=text(365,238,'Z'+sub('min')+' ≈ 10.39230 Ω',pale,34);
  }else if(id==='phase'){
    s+=text(226,227,'7200 V',sky,30)+arrow(317,217,403,217,pale,t,0,5)
      +text(360,203,'÷ √3',pale,25)+text(506,227,'4156.92 V',mint,29);
  }else{
    if(id==='source')s+=text(245,246,'S'+sub('k')+' → ∞',sky,30);
    else s+=text(166,242,Uph,sky,28);
    if(id==='trans')s+=text(451,230,'u'+sub('k')+' = 10%',gold,30);
    if(id==='sub')s+=text(451,230,'7.2 kV',gold,30);
  }
  return s+text(360,398,seriesNotes[id],pale,27);
}

function impedance(t){
  // Exaggerate the small vertical leg so its contribution remains visible on a phone.
  const x=85, u=513, y=292, v=135;
  return text(360,42,'מבודדים את התנגדות הנגד',pale,31)
    +text(360,87,'הגובה מוגדל להמחשה',sky,25)
    +line(x,y,u,y,dim,3,dash)+line(u,y,u,v,dim,3,dash)
    +path('M488 292V267H513',dim,3)
    +arrow(x,y,u,v,sky,t,0,6)+arrow(u,y,u,v,gold,t,.5,6)
    +arrow(x,y,u,y,mint,t,1.2,7)
    +text(224,175,'Z'+sub('min')+' ≈ 10.39230 Ω',sky,29)
    +text(608,202,'X',gold,30)+text(608,243,'0.5184 Ω',gold,28)
    +text(301,336,'R = ?',mint,31)
    +text(360,401,'R² = |Z|² − X²',pale,32);
}

function fault(t,id){
  if(id==='d')return network(t,id);
  if(id==='million')return series(t,'trans');
  return id==='root'?impedance(t):series(t,id);
}

export const neutralArt={earthing,fault};
