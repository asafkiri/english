// Summer A 2026, Q8. These scenes complement the bank’s winding and coil views.
import {svg,wire,t,box,dot,arrow,dash,ink,blue,green,muted,red,pale,mint} from './concepts-summer-2026.mjs';

const guide='#b4c4d5',sand='#fff0cb',bronze='#8f4c0e';
const trace=(path,color,width=4,delay=0)=>wire(path,color,width,
  `class="en-line" pathLength="1" style="animation-duration:.9s;animation-delay:${delay}ms"`);
const vector=(x,y,u,v,c,delay=0)=>{
  const a=Math.atan2(v-y,u-x);
  return trace(`M${x} ${y}L${u-7*Math.cos(a)} ${v-7*Math.sin(a)}`,c,4,delay)+
    arrow(u-7*Math.cos(a),v-7*Math.sin(a),a*180/Math.PI,c);
};
const badge=(x,y,w,s,c=green,bg=mint)=>box(x-w/2,y-16,w,32,bg,'none',7)+t(x,y+6,s,c);

// N remains at the centre of the source triangle. The arrows always start at
// earth potential. In the high-impedance limit the A-to-earth fault puts the
// earth reference at vertex A, giving a length of √3 times the phase radius.
function star(shift){
  const x=180,n=159,r=108,top=n-r,bottom=n+r/2,dx=r*Math.sqrt(3)/2;
  const left=x-dx,right=x+dx,origin=shift?top:n;
  const title=shift?'נגד גדול בנקודת הכוכב · מצב גבולי':'הארקה ישירה · מודל אידיאלי';
  const meaning=shift?'המתח לאדמה מתקרב למתח השלוב':'המתח לאדמה נשאר מתח מופעי';
  return svg(277,title+'. '+meaning+' במופעים התקינים.',
    t(x,22,title)+
    wire(`M${left} ${bottom}L${x} ${top}L${right} ${bottom}Z M${left} ${bottom}L${x} ${n}L${right} ${bottom}`,guide,2,dash)+
    (shift?
      vector(x,top,x,n,red)+t(180,194,'תזוזת האפס',red)+
      t(198,56,'A',red):
      wire(`M${x} ${top}V${n}`,guide,2,dash)+dot(x,top,muted)+t(242,56,'A לפני הקצר',muted))+
    vector(x,origin,left,bottom,blue,100)+vector(x,origin,right,bottom,blue,100)+
    dot(x,n,ink)+t(x+20,n+4,'N')+
    dot(x,origin,green)+t(x-66,origin+4,'אדמה',green)+wire(`M${x-40} ${origin}h10m5 0h4m5 0h10`,green,1.6)+
    t(left-16,bottom+6,'B',blue)+t(right+16,bottom+6,'C',blue)+badge(180,251,304,meaning,blue,pale));
}

const currentLabel=(y,subscript,c)=>t(40,y,'I<tspan dy="4" font-size="13">'+subscript+'</tspan>',c);
function cancellation(){
  return svg(275,'זרם הסליל מנוגד לזרם הקיבולי. בכוונון מתאים נשאר הפרש קטן, וזרם התקלה קטן לעומת קצר תלת־מופעי.',
    t(180,22,'קיזוז הרכיבים התגובתיים')+
    wire('M81 46V152M307 46V103M116 95V152',guide,1.8,dash)+
    currentLabel(58,'CK',blue)+vector(81,53,307,53,blue)+t(194,45,'קיבולי',blue)+
    currentLabel(103,'L',bronze)+vector(307,98,116,98,bronze,380)+t(212,90,'השראי',bronze)+
    t(40,149,'הפרש',green)+vector(81,144,116,144,green,850)+
    t(232,149,'הרכיב התגובתי שנותר',green)+
    wire('M16 169H344',guide,1.4)+t(180,193,'גודל זרם התקלה · להמחשה בלבד')+
    t(79,224,'עם סליל מכוון',green)+trace('M166 218h26',green,9,950)+
    t(79,254,'קצר תלת־מופעי',red)+trace('M166 248H333',red,9,950));
}

function target(d){
  const u=d.measured-d.desired;
  return svg(181,'בצד המשני המתח הנמדד גבוה מהיעד ב־'+u+' וולט.',
    t(180,23,'מתח שלוב בצד המשני')+
    t(284,57,'מדידה',blue)+t(76,57,'יעד',green)+
    badge(284,84,104,d.measured+' V',blue,pale)+badge(76,84,104,d.desired+' V')+
    wire('M28 126H332',guide,2)+wire('M76 103V137',green,2)+wire('M284 103V137',blue,2)+
    vector(284,126,76,126,green)+dot(284,126,blue)+t(180,163,'צריך להוריד '+u+' וולט',green));
}

// Schematic turns only. Keep the added primary winding distinct from the
// secondary winding, which is unchanged. No actual turn count is implied.
function turns(){
  const coils=(x,dy,count)=>'M'+x+' '+dy+'c-36 0 -36 18 0 18'.repeat(count);
  return svg(256,'מתח הרשת קבוע. תוספת ליפופים פעילים בראשוני מקטינה את מתח המשני באותו שנאי.',
    t(180,22,'מתח הרשת נשאר קבוע')+
    t(83,55,'ראשוני',blue)+t(277,55,'משני',green)+
    wire('M174 75V175M186 75V175',muted,4)+
    wire('M53 72H151V86M151 158V178H53',blue)+
    wire(coils(151,86,4),blue,3)+trace(coils(151,86,1),bronze,5)+
    wire('M307 72H209V98M209 152V178H307',green)+
    '<g transform="translate(360 0) scale(-1 1)">'+wire(coils(151,98,3),green,3)+'</g>'+
    dot(53,72,blue)+dot(53,178,blue)+dot(307,72,green)+dot(307,178,green)+
    t(74,101,'תוספת',bronze)+t(74,122,'ליפופים',bronze)+wire('M106 95H120',bronze,2)+
    t(291,117,'אותו מספר',green)+t(291,139,'ליפופים',green)+
    badge(89,205,158,'יותר ליפופים',bronze,sand)+badge(271,205,158,'פחות מתח')+
    t(180,242,'מספר הכריכות באיור להמחשה בלבד',muted));
}

function ratio(d){
  const row=(y,title,from,op,to,color,bg)=>
    t(180,y,title,color)+badge(66,y+40,112,from+' V',color,bg)+badge(294,y+40,112,to+' V',color,bg)+
    t(180,y+34,op+' '+d.factor,color)+vector(131,y+49,229,y+49,color);
  return svg(220,'באותו מתח רשת כופלים את הדרגה ביחס השינוי ומחלקים את מתח המשני באותו יחס.',
    t(66,22,'לפני')+t(294,22,'אחרי')+
    row(49,'דרגת הראשוני',d.old.toLocaleString('en-US'),'×','?',blue,pale)+
    wire('M14 125H346',guide,1.5)+row(152,'מתח המשני',d.measured,'÷',d.desired,green,mint));
}

function compare(d){
  const high=d.measured*d.old/d.lower;
  const y=v=>177-110*(v-d.verified)/(high-d.verified);
  const rows=[
    [d.lower,high,red,'≈ '+high.toFixed(2)],
    [d.old,d.measured,blue,d.measured],
    [d.next,d.verified,green,d.verified]
  ];
  return svg(277,'ככל שדרגת הראשוני עולה, מתח המשני יורד. רק הדרגה '+d.next+' וולט נותנת את היעד '+d.verified+' וולט.',
    t(180,23,'מתח משני מחושב')+
    wire('M18 177H340',green,1.8,dash)+
    trace(`M54 67L180 ${y(d.measured)}L306 177`,ink,3)+
    rows.map(([tap,v,c,s],i)=>{
      const x=54+126*i;
      return wire(`M${x} ${y(v)}V215`,guide,1.8,dash)+dot(x,y(v),c)+
        t(x,y(v)-15,s+' V',c)+
        badge(x,226,100,tap.toLocaleString('en-US')+' V',c,[sand,pale,mint][i]);
    }).join('')+t(180,266,'דרגת הראשוני לפי הלוחית'));
}

export function diagramMarkup(view,d){
  switch(view){
    case 'fixedStar':return star(false);
    case 'shiftStar':return star(true);
    case 'cancel':return cancellation();
    case 'target':return target(d);
    case 'turns':return turns();
    case 'ratio':return ratio(d);
    case 'verify':return compare(d);
    default:throw Error('Unknown protection diagram '+view);
  }
}
