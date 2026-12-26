import {workshop} from './studio.mjs';
import {sphere} from './solid-angle.mjs';
import {plan,planReference} from './geometry.mjs';
// Point illuminance. Every construction depends only on the media clock.
import {B,C,G,O,P,PG,S,V,W,arrow,box,dot,label,line,path,ramp,wave} from '../busbars/ink.mjs';
import {art} from './art.mjs';
const Y='#ffca47', soft='#d6e4ed', lilac='#f1ebfb', ink='#294f6b';
const {sin,cos,tan,atan,hypot,PI,min,max}=Math;
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const alpha=(opacity,s)=>'<g opacity="'+opacity+'">'+s+'</g>';
const tr=(x,y,s,a=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+k+')">'+s+'</g>';
const ellipse=(x,y,a,b,c,opacity=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" opacity="'+opacity+'"/>';
const title=(s,c=C)=>label(360,34,s,27,c);
const tag=(s,c=G,bg=PG)=>box(21,363,678,55,bg,13)+label(360,399,s,26,c);
const bench=(x=44,X=676,y=308)=>box(x,y,X-x,13,soft,3)+line(x,y,X,y,C,3);
const ruler=(x,y,k=1)=>tr(x,y,box(-78,-16,156,19,'#f8ebc5',2,C,2)+rep(25,i=>line((i-12)*6,-16,(i-12)*6,i%5===2?-3:-9,C,2)),0,k);
const lamp=(x,y,k=1,c=B)=>tr(x,y,box(-6,-42,12,23,soft,2)+box(-22,-45,44,7,C,2)+path('M-32 -7L-18 -25H18L32 -7Z',C,2,ink)+line(-17,-17,-11,-22,soft,2)+box(-34,-12,68,10,c,4)+box(-30,-5,60,6,Y,3,C,1.6)+line(-22,-2,22,-2,W,1.6),0,k);
const target=(x,y,t,c=V)=>dot(x,y,12+6*wave(t,2.5),'none',c,2)+dot(x,y,8,c,W,2);
const flow=(x,y,X,Y,t,c=O,w=3)=>line(x,y,X,Y,c,w)+rep(3,i=>{const p=(i/3+(t%2.1)/2.1)%1;return dot(x+(X-x)*p,y+(Y-y)*p,w+1,c,W,1.2);});
const ray=(x,y,X,v,t,w=33,c=O)=>alpha(.21,path('M'+x+' '+y+'L'+(X-w)+' '+v+'h'+2*w+'Z','none',0,c===O?Y:c))+line(x,y,X,v,Y,6)+flow(x,y,X,v,t,c);
function sector(x,y,d,h,r=58) {
  const a=atan(d/h), z=x+r*sin(a), v=y+r*cos(a), arc='A'+r+' '+r+' 0 0 '+(d>0?0:1)+' '+z+' '+v;
  return alpha(.13,path('M'+x+' '+y+'v'+r+arc+'Z','none',0,V))+path('M'+x+' '+(y+r)+arc,V,3)+label(x+(r+29)*sin(a/2),y+(r+29)*cos(a/2)+8,'α',28,V);
}
function width(x,X,y,s,c=G,w=54) {
  return line(x,y-10,x,y+10,c,2)+line(X,y-10,X,y+10,c,2)+arrow(x,y,X,y,c,2.8,11,true)+box((x+X-w)/2,y-16,w,32,W,5)+label((x+X)/2,y+9,s,26,c);
}
function triangle(k,p,t) {
  const dct={aim:'עקבו אחר הקרן אל השולחן',aimBase:'מההיטל אל נקודת המטרה',right:'זווית ישרה בהיטל הגוף',sides:'גובה אנכי ובסיס אופקי',hyp:'אורך הקרן הוא היתר',normal:'אלפא נמדדת מהאנך',atan:'מול הזווית חלקי צמוד לזווית',known:'כיוון הקרן קובע את עוצמת האור',target:'ההארה נמדדת על משטח העבודה',point:'מבט מהצד · מקור נקודתי',lux:'הארה בנקודה מסומנת',beam:'עוצמת האור בכיוון הקרן',cos3:'גורם הזווית נכנס למונה',height:'הגובה הוא המרחק האנכי',length:'הדרך אל הנקודה מתארכת',replace:'מקשרים את היתר לגובה',review:'שלושה גורמים של קוסינוס'};
  const x=125,y=78,h=224,v=y+h;
  const d=k==='aim'?230+170*ramp(p,.02,.93):k==='length'?164+236*ramp(p,.05,.85):400, X=x+d;
  const bright=(h/hypot(h,d))**3, marked=k==='sides'||k==='height'||k==='replace'||k==='atan';
  const base=label(88,198,'h',31,B)+arrow(56,y,56,v,B,marked?4:2,12,true)+line(46,y,x-35,y,B,2)+line(46,v,x,v,B,2);
  const rulerOn=['target','point','lux','beam','cos3','height','hyp'].includes(k);
  const geometry=['hyp','length','replace','right','sides','normal','atan','review'].includes(k);
  const angular=!['aim','aimBase','hyp','right','sides'].includes(k);
  const msg=geometry&&k!=='atan'?'גובה אנכי · מרחק אופקי · יתר':k==='atan'?'טנגנס אלפא · מרחק אופקי חלקי גובה':k==='height'?'המרחק מהגוף למשטח העבודה':'קנדלה בכיוון הקרן · לוקס על המשטח';
  return title(dct[k])+line(47,45,663,45,soft,3)+bench(45,669,v)+ellipse(X,v-7,71,16,Y,.16+.68*bright)+
    (rulerOn?ruler(X,v):'')+path('M125 282h20v20',B,2)+base+
    (marked?flow(x,y,x,v,t,B):line(x,y,x,v,B,3,'7 6'))+
    (angular?sector(x,y,d,h,k==='normal'?61+ramp(p)*18:61):'')+ray(x,y,X,v,t,48)+lamp(x,y,.86)+
    (geometry?label(x+d*.65,y+h*.65-23,'r',31,O):label(x+d*.65,y+h*.65-23,'Iα',31,O))+
    ((k==='aimBase'||k==='sides'||k==='atan')?flow(x,v,X,v,t,G,4):line(x,v,X,v,G,4))+
    target(x,v,t,B)+target(X,v,t)+label(x-23,v-20,'O',24,B)+label(X+22,v-28,'P',25,V)+width(x,X,340,'ℓ')+
    (k==='point'||k==='target'||k==='lux'?box(454,71,209,80,lilac)+label(559,108,'Eₚ',33,V)+label(559,138,'lux',22,V)+line(595,151,X+28,251,V,2):'')+
    (['right','sides','hyp'].includes(k)?planReference():'')+tag(k==='right'?'הקטע הירוק הוא עדיין אותו מרחק על השולחן':msg);
}
function keys(k,t,p) {
  const tanKey=k==='calcTan', inv=k==='invertCos', warning=k==='calcWarn';
  const keys=tanKey?['SHIFT','TAN','ℓ','÷','h',')']:inv?['SHIFT','COS','Ans',')']:['COS','α',')','xʸ','3'];
  const display=tanKey?['SHIFT','tan⁻¹(','tan⁻¹(ℓ','tan⁻¹(ℓ ÷','tan⁻¹(ℓ ÷ h','tan⁻¹(ℓ ÷ h)']:inv?['SHIFT','cos⁻¹(','cos⁻¹(Ans','cos⁻¹(Ans)']:['cos(','cos(α','cos(α)','cos(α)ʸ','(cos α)³'];
  const i=warning?2:min(keys.length-1,Math.floor(p*keys.length*1.1));
  return title(tanKey?'מיחס הניצבים לזווית':inv?'מפעילים קוסינוס הפוך על תוצאת השורש':'סדר פעולות במחשבון')+
    box(37,62,646,264,ink,20)+box(59,84,602,112,'#d8ebe5',12)+label(109,116,'DEG',23,G)+
    label(360,159,display[i],45,C)+box(590,123,4,42,alphaColor(t),1)+
    keys.map((s,j)=>{const x=360+(j-(keys.length-1)/2)*101;return box(x-45,222,90,73,j===i?Y:W,12)+label(x,266,s,s==='SHIFT'?23:29,j===i?C:S);}).join('')+
    tag(tanKey?'מפעילים טנגנס הפוך על כל המנה':inv?'הזווית מתקבלת במעלות':warning?'מעלים בחזקה את התוצאה של הקוסינוס':'קוסינוס תחילה · אחר כך חזקה שלישית');
}
const alphaColor=t=>'rgba(19,47,72,'+(.2+.8*wave(t,.9))+')';
function footprint(k,p,t) {
  const a={why3:.69,tilt:.69,breakdown:.69,first:.69,slant:.8,spread:.8,dilute:.8,torch:0,ellipse:.9,angleOne:.9}[k];
  const angle=k==='slant'||k==='ellipse'||k==='tilt'?a*ramp(p,.02,.75):a;
  const x=103,y=117,v=304,X=x+(v-y)*tan(angle),r=41/cos(angle);
  const rays=rep(5,j=>{const z=(j-2)*20;return flow(x+z*cos(angle),y-z*sin(angle),X+z/cos(angle),v,t,O,2.3);});
  return title('מבודדים את זווית הפגיעה')+line(431,60,431,335,soft,2)+
    label(551,92,'מבט על',25,S)+bench(32,408,v)+
    alpha(.42,path('M'+(x-41*cos(angle))+' '+(y+41*sin(angle))+'L'+(x+41*cos(angle))+' '+(y-41*sin(angle))+'L'+(X+r)+' '+v+'H'+(X-r)+'Z','none',1,Y))+
    line(x,y,x,v,B,2.5,'6 5')+rays+tr(x,y,box(-27,-62,54,41,ink,9)+path('M-44 -7L-24 -31H24L44 -7Z',C,2,B)+box(-44,-10,88,12,C,5)+line(-38,-2,38,-2,Y,5),-angle*180/PI)+
    (angle>.35?sector(x,y,X-x,v-y,63):'')+
    line(X-r,v,X+r,v,Y,8)+arrow(X-r,334,X+r,334,G,3,11,true)+
    ellipse(559,201,65/cos(angle),65,Y,cos(angle))+
    dot(559,201,65,'none',G,2)+rep(9,i=>dot(559+49*cos(i*2*PI/9)/cos(angle),201+49*sin(i*2*PI/9),4,O))+
    arrow(559-65/cos(angle),297,559+65/cos(angle),297,G,3,11,true)+
    label(559,336,angle>.12?'כתם מוארך':'כתם עגול',24,G)+tag(angle>.12?'אותו שטף מתפרס על שטח גדול יותר':'אלומה מקבילה בניצב למשטח');
}
// A fixed bundle of directions from a point source meets a perpendicular
// screen. At twice the range each dimension doubles. The two views are
// projections of the same square cross-section of the beam.
function distance(k,p,t) {
  const u=k==='range'?ramp(p,.12,.62):1, ratio=1+u;
  const x=80,y=204,r=158,X=x+r*ratio,h=46*ratio,fade=1/(ratio*ratio);
  const complete=u===1, near=u===0, shade='#ffc640';
  const caption=complete?'פי ארבעה שטח':near?'שטח התחלתי':'השטח גדל';
  const labelRange=complete?'2r':near?'r':'';
  const screen=(x,y,z)=>[x+z*.30,y-z*.17];
  const corners=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>screen(X,y+a*h,b*h));
  const beamOutline='M'+[x,y]+'L'+corners[3]+'L'+corners[1]+'Z';
  const edges=corners.map(([a,b])=>line(x,y,a,b,'#df8b22',2)).join('');
  const panel='M'+corners.join('L')+'Z';
  const front=alpha(fade,box(577-h,y-h,2*h,2*h,shade,0))+
    box(577-h,y-h,2*h,2*h,'none',0,G,3)+
    alpha(ramp(u,.8,.2),line(577-h,y,577+h,y,G,2)+line(577,y-h,577,y+h,G,2));
  const sample=rep(16,i=>{
    const a=(i%4-1.5)/2,b=(Math.floor(i/4)-1.5)/2;
    return dot(577+h*a,y+h*b,4.6,O);
  });
  return title('אותה אלומה · מרחיקים את המשטח')+
    line(447,46,447,343,soft,2)+label(577,83,'מבט מול המשטח',25,S)+
    line(x+r,y-53,x+r,y+53,S,2,'5 5')+
    (labelRange?width(x,X,73,labelRange,O):arrow(x,73,X,73,O,3,12,true))+
    alpha(.17,path(beamOutline,'none',0,shade))+edges+
    alpha(fade,path(panel,'none',0,shade))+path(panel,G,3)+
    rep(3,i=>flow(x,y,X,y+(i-1)*h*.72,t+.31*i,O,2))+
    tr(x,y,lamp(0,0),-90)+label(122,270,'מקור נקודתי',24)+
    front+sample+label(577,337,caption,25,G)+
    label(239,337,complete?'מרחק כפול':near?'מרחק התחלתי':'המרחק גדל',26,O)+
    tag(complete?'במרחק כפול נשאר רבע מההארה':'השטף קבוע והמשטח ניצב לציר האלומה');
}
function factors(k,p,t) {
  const sq=k==='square',both=k==='both',inv=k==='inverse',flip=inv&&p>.5;
  const tile=(v,y,color,s,w=142)=>box(v-w/2,y-36,w,70,W,12,color,3)+label(v,y+10,s,31,color);
  const frac=(u,d)=>tile(513,139,B,u,169)+line(419,204,607,204,C,3)+tile(513,267,B,d,169);
  const z=wave(t,2.2);
  if(sq||both||inv){
    const head=sq?'כל השבר עולה בריבוע':both?'מעלים בריבוע גם את המונה וגם את המכנה':'הופכים את השבר שבו מחלקים';
    const a=(p-.5)*PI, y=205+68*sin(a), x=43*cos(a);
    const mark=inv?
      path('M617 137Q703 205 617 273',O,2,'none','6 5')+dot(617+x,y,6,O)+
      path('M407 137Q321 205 407 273',O,2,'none','6 5')+dot(407-x,410-y,6,O):
      arrow(253,127,414,127,O,3)+flow(253,127,404,127,t,O,2)+
      (both?arrow(253,275,414,275,O,3)+flow(253,275,404,275,t,O,2):'');
    const left=tile(195,205,O,sq?'r²':both?'(h / cos α)²':'Iα · cos α',240);
    const right=sq?tile(513,205,B,'(h / cos α)²',244):flip?frac('(cos α)²','h²'):frac('h²','(cos α)²');
    return title(head)+box(34,64,652,273,P,18)+left+label(inv?334:353,215,inv?(flip?'×':'÷'):'=',34,G)+
      right+mark+tag(inv?'כפל בהופכי מחליף בין מונה למכנה':sq?'המרחק הוא אורך הקרן':'החזקה חלה על שני איברי השבר');
  }
  const pair=k==='pair';
  const group=label(148,103,'זווית הפגיעה',25,G)+label(471,103,'אורך המסלול',25,B)+
    arrow(148,117,148,161,G,3)+path('M363 145v-17h216v17M471 117v11',B,3)+
    arrow(363,145,363,161,B,3)+arrow(579,145,579,161,B,3)+
    tile(148,207,G,'cos α')+label(256,216,'×',31)+tile(363,207,B,'cos α')+label(471,216,'×',31)+tile(579,207,B,'cos α')+
    path('M77 268v15H650V268',S,3)+arrow(363,285,363,317,O,4)+label(363,349,'(cos α)³',32,O);
  return title('שלושה גורמי קוסינוס')+group+
    alpha(.15+.65*z,box(pair?278:66,164,pair?383:595,85,'none',17,pair?B:G,4))+
    tag('החזקה השלישית חלה על הקוסינוס');
}
function groupLight(k,p,t) {
  const pair=['equality','symmetric','closer','changed','testSame'].includes(k);
  const equal=['equality','symmetric','testSame'].includes(k);
  const d=k==='closer'?205-122*ramp(p,.05,.82):k==='changed'?83:205;
  const lamps=pair?[155,360+d]:[113,318,592],cols=[B,G,V],v=268,y=93;
  const contributions=lamps.map(x=>220*(175/hypot(x-360,175))**3);
  let offset=(720-contributions.reduce((x,y)=>x+y,0))/2;
  const f=k==='stack'?ramp(p,.04,.87):1;
  const rays=lamps.map((x,i)=>{
    const on=k==='firstOnly'?i===0:k==='separate'?i===Math.min(2,Math.floor(p*3)):true;
    const color=cols[i],u=offset,w=contributions[i];offset+=w;
    const mark=k==='stack'?ramp(f,i/3,.31):1;
    return alpha(on?1:.28,line(x,y,x,v-6,soft,2,'6 6')+ray(x,y,360,v,t,25,color)+lamp(x,y,.94,color)+
      label(x+(i===0?-26:pair||i===2?35:67),188,['E₁','E₂','E₃'][i],27,color)+
      box(u,317,w*mark,27,color,3));
  }).join('');
  return title(equal?'שתי תרומות שוות בנקודה אחת':pair?'גובה שווה ומרחקים שונים':'מקורות שונים · נקודת מטרה אחת')+
    bench(30,690,v)+ruler(360,v,.85)+line(56,51,664,51,soft,3)+rays+target(360,v,t)+label(360,303,'P',24,V)+
    tag(k==='equality'?'כופלים רק אם התרומות בלוקס שוות':k==='firstOnly'?'בודקים גם את התרומות האחרות':equal?'אותו גובה, אותה זווית ואותה עוצמה בכיוון הקרן':'כל צבע מייצג תרומת הארה בלוקס');
}
function missing(k,p,t) {
  const only=k==='addOnly',measure=k==='gap',show=k==='demand'||measure||only;
  const s=show?0:k==='mobile'?ramp(p,.08,.85):k==='where'?1:0;
  const v=251, x=597-(k==='where'?148*wave(t,5.1):0);
  const b=measure?ramp(p,.05,.8):only?1:0;
  return title(show?'כמה לוקס חסרים בנקודה?':'גוף נייד ליד קצה השולחן')+
    bench(43,675,v)+ruler(495,v,.85)+ray(106,78,495,v,t)+lamp(106,78,.91)+ray(270,78,495,v,t)+lamp(270,78,.91)+
    alpha(s,ray(x,106,495,v,t,31,G)+lamp(x,106,.96,G))+
    target(495,v,t)+label(495,291,'P',26,V)+
    (show?box(75,307,570,33,P,4)+box(75,307,318,33,B,4)+box(393,307,252*b,33,G,4)+line(644,293,644,350,C,3)+
      label(619,289,'יעד',23,C)+label(237,332,'הארה קיימת',23,W)+(b>.85?label(520,332,'ΔE',24,W):''):'')+
    tag(show?'היעד פחות ההארה הקיימת':'שומרים על גובה קבוע ובודקים את המיקום');
}
function reverse(k,p,t) {
  const search=['original','seeking','fromCube'].includes(k);
  const h=216,y=90,v=y+h,X=search?141+145*wave(t,4):207,u=551,d=u-X;
  const z=k==='offset'?ramp(p,.01,.88):1;
  return title(search?'מחפשים את הזווית אל המטרה':'מהזווית למרחק האופקי')+bench(60,658,v)+ruler(u,v,.84)+
    line(X,91,X,v,B,2.7,'8 6')+sector(X,y,d,h,67)+ray(X,y,u,v,t,39,G)+lamp(X,y,1,G)+
    target(u,v,t)+target(X,v,t,B)+label(u+27,v-27,'P',26,V)+label(X-26,v-11,'O',24,B)+
    arrow(X-69,y,X-69,v,B,3,11,true)+label(X-93,205,'h',28,B)+
    width(X,u,337,'ℓ',G)+line(X,v,X+d*z,v,G,5)+
    tag(search?'כאן עוצמת האור בכיוון הנקודה ידועה':'האנך קובע את ההיטל של גוף התאורה');
}
function isolate(k,p,t) {
  const rt=k==='root'||k==='cosOnly';
  const z=k==='cosOnly'?1:k==='root'?ramp(p,.1,.76):0;
  const bar=(x,y,w,h,f,s)=>box(x,y,w,h,f,12)+label(x+w/2,y+h*.5+11,s,32,W);
  const a=rep(3,i=>alpha(i===1?1:1-z,bar(115+173*i,80,144,68,i===1?V:B,'cos α')))+
    alpha(1-z,label(274,122,'×',24,C)+label(447,122,'×',24,C));
  return title(rt?'השורש השלישי מבטל את החזקה':'מההארה החסרה לקוסינוס בשלישית')+
    a+
    alpha(.25+.6*wave(t,1.9),path('M85 165v9H636v-9',S,3))+
    arrow(360,181,360,208,S,3)+
    box(193,219,334,133,P,14)+
    (rt?alpha(z,label(226,273,'³√',32,G)+line(242,234,493,234,G,3)):'')+
    label(360,272,'ΔE · h²',33,G)+line(284,286,436,286,C,2.5)+label(360,327,'Iα',33,O)+
    tag(rt?'מוציאים שורש שלישי מהמנה כולה':'מכפילים בגובה בריבוע ומחלקים בעוצמת האור');
}
function wall(k,p,t) {
  const far=k==='beyond'||k==='plus',v=221,wall=64,P=375;
  const s=k==='beyond'?ramp(p,.02,.73):far?1:0;
  const X=P-161+322*s;
  const dims=width(wall,P,341,'xₚ',V)+width(wall,X,297,'L',B)+(Math.abs(P-X)>68?width(min(P,X),max(P,X),254,'ℓ',G):'');
  const both=k==='wallChoice';
  return title(both?'שתי אפשרויות על אותו ציר':far?'הגוף מעבר לנקודה':'הגוף בין הקיר לנקודה')+
    box(43,38,21,197,soft,2)+line(wall,39,wall,v,C,3)+bench(wall,668,v)+label(102,74,'קיר',23)+
    (both?alpha(.55,ray(536,94,P,v,t,29,G)+lamp(536,94,.96,G)+target(536,v,t,G)):'')+
    ray(X,94,P,v,t,27)+lamp(X,94,.96)+line(X,94,X,v,B,2.5,'6 6')+
    line(X,v,X,306,S,1.3)+line(wall,v,wall,352,S,1.3)+line(P,v,P,352,S,1.3)+dims+
    target(X,v,t,B)+target(P,v,t)+
    (Math.abs(P-X)>60?label(X+(far?25:-25),v-21,'O',23,B):'')+label(P+(far?-24:24),v-21,'P',23,V)+
    (k==='minus'||k==='plus'?flow(P,v,X,v,t,G,4):'')+
    tag(both?'בוחרים לפי המיקום בתכנית':far?'מוסיפים את המרחק מהנקודה להיטל':'מחסרים את המרחק מהנקודה להיטל');
}
function room(k,p,t){
  const refl=k==='reflection', shadow=k==='shadow', proj=k==='paths';
  if(refl)return title('ישירה מימין · בלתי ישירה משמאל')+tr(0,50,art[4]+flow(700,148,700,271,t)+flow(184,144,104,68,t)+flow(104,68,94,270,t),0,.8)+tag('גם התקרה מחזירה חלק מהאור');
  if(shadow){
    const x=310+83*wave(t,6),h=80,y=226,v=307,z=(v-h)/(y-h);
    return title('גוף אטום חוסם חלק מהקרניים')+bench(34,682,v)+
      alpha(.28,path('M360 80L117 307H603Z','none',0,Y))+
      rep(7,i=>{const X=123+79*i,q=360+(X-360)/z;return Math.abs(q-x)<50?flow(360,80,q,y,t):flow(360,80,X,v,t);})+
      alpha(.5,path('M'+(x-50)+' 226h100L'+(360+(x+50-360)*z)+' 307h'+(-100*z)+'Z','none',0,S))+
      box(x-50,y,100,15,ink,3)+lamp(360,h,.85)+label(360+(x-360)*z,344,'צל',25,C)+tag('האור הישיר נחסם · אור מוחזר עדיין יכול להגיע');
  }
  return title('ממדי החדר ומישור העבודה')+tr(0,47,art[6]+rep(proj?9:3,i=>flow(448,121,322+i*(proj?31:125),228,t,O,2)),0,.8)+tag('המרחק נמדד עד משטח העבודה');
}
const cases={};
function assign(names,fn){for(const name of names.split(' '))cases[name]=fn;}
assign('scatter',sphere);
assign('aim aimBase right sides hyp normal atan known target point lux beam cos3 height length replace review',triangle);
assign('plan planXY planHyp turn',plan);
assign('calcTan calcCos calcWarn invertCos',(k,p,t)=>keys(k,t,p));
assign('why3 tilt breakdown first slant spread dilute torch ellipse angleOne',footprint);
assign('range r2',distance);
assign('factors square both inverse pair combine cubed',factors);
assign('many sum separate stack shortcut firstOnly testSame equality symmetric closer changed trace network whole',groupLight);
assign('ruler edge relit ticks final last room',(k,p,t)=>workshop(k,p,t,true));
assign('missing mobile where demand gap addOnly',missing);
assign('original seeking fromCube resolved tri offset',reverse);
assign('step ratio root cosOnly',isolate);
assign('wallRef wallChoice before minus beyond plus',wall);
assign('roomSpace paths reflection shadow',room);
export function render(scene,t,row,duration) {
  return cases[scene](scene,min(1,t/(duration||5)),t);
}
