import {construction} from './first-constructions.mjs';
export {constructionSketch} from './first-constructions.mjs';
// Offsets use AutoCAD's positive Y up. Keep the printed tables and these
// paths in agreement (tests/first-lesson.test.mjs). No classroom media is embedded.
import {helpers} from './commands.mjs?v=lesson1b';
const {builder,line,view}=helpers;
const exercises={
  plus:{section:'ex-plus',name:'פלוס בכיוון ובאורך',mode:'distance',ortho:true,
    moves:[[20,0],[0,20],[20,0],[0,20],[-20,0],[0,20],[-20,0],[0,-20],[-20,0],[0,-20],[20,0],[0,-20]],
    check:'הרוחב והגובה הם 60. בכל זרוע יש שלושה קטעים באורך 20.'},
  zigzag:{section:'ex-zigzag',name:'הצורה המשוננת',mode:'xy',ortho:false,
    moves:[[0,-15],[20,-20],[20,20],[20,-15],[20,15],[20,-20],[20,20],[0,15],[-40,0],[-20,-15],[-20,15],[-40,0]],
    check:'הרוחב 120. הקצה התחתון נמצא 35 מתחת לקו העליון. שני הקווים העליונים באורך 40.'},
  notch:{section:'class-notch',name:'השקע העליון מהשיעור',mode:'xy',ortho:true,
    moves:[[60,0],[0,15],[20,20],[0,15],[-20,0],[-20,-20],[-20,0],[-20,20],[-20,0],[0,-15],[20,-20],[0,-15]],
    check:'הבסיס באורך 60. הרוחב הכולל 100, הגובה 50 ורוחב תחתית השקע 20.'},
  polar:{section:'ex-polar',name:'ריבוע מסובב לפי זוויות',mode:'polar',ortho:false,
    angles:[60,150,240,330],check:'כל צלע באורך 40. בכל פינה הוספנו 90° לכיוון הקודם וחזרנו אל נקודת ההתחלה.'}
};
const letter=i=>String.fromCharCode(65+i);
const clean=n=>Math.abs(n)<1e-10?0:n;
const direction=(x,y)=>[x>0?'ימינה':x<0?'שמאלה':'',y>0?'למעלה':y<0?'למטה':''].filter(Boolean).join(' ו');
function explain(x,y){
  return [x&&Math.abs(x)+' '+direction(x,0),y&&Math.abs(y)+' '+direction(0,y)].filter(Boolean).join(' וגם ')
    +(x&&y?'.':x?'. הגובה נשאר קבוע, לכן Y הוא אפס.':'. נשארים באותו קו אנכי, לכן X הוא אפס.');
}
export function firstLesson(id){
  if(!Object.hasOwn(exercises,id))return construction(id);
  const ex=exercises[id], distance=ex.mode==='distance', polar=ex.mode==='polar';
  const moves=ex.moves??ex.angles.map(angle=>{
    const rad=angle*Math.PI/180;
    return [40*Math.cos(rad),40*Math.sin(rad)];
  });
  const points=[[0,0]];
  for(const [dx,dy] of moves){
    const [x,y]=points.at(-1);
    points.push([clean(x+dx),clean(y+dy)]);
  }
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const l=Math.min(...xs),r=Math.max(...xs),b=Math.min(...ys),h=Math.max(...ys);
  const camera=view((l+r)/2,(b+h)/2+2,Math.ceil(Math.max((r-l)*1.35,(h-b+24)*1.85)));
  const rec=builder('הכנה ונקודת התחלה','start',camera);
  const chapter=(name,key)=>rec.chapters.push({name,id:key,at:rec.frames.length});
  const first='Specify first point:',next='Specify next point or [Undo]:',more='Specify next point or [Close/Undo]:';
  Object.assign(rec.state,{dynamic:true,ortho:ex.ortho,osnap:false,grid:false});
  rec.frame('בודקים את שורת המצב','בהדמיה הקלט ליד הסמן פעיל (F12) והרשת מוסתרת (F7). בתרשים היעד מסומנת נקודת ההתחלה A.',{ortho:!ex.ortho});
  rec.frame('מוודאים ש־Ortho '+(ex.ortho?'פעיל':'כבוי'),'מחפשים בתחתית המסך את סמל הזווית הישרה. '+(ex.ortho?'הוא צריך להיות כחול.':'הוא צריך להיות אפור.')+' רק אם המצב שונה לוחצים פעם אחת על F8.',{keys:'F8',target:'status'});
  rec.pick('Line','Draw','הסמל הוא קטע אלכסוני בין שתי נקודות. כעת התוכנה מחכה לנקודת התחלה.',first);
  rec.state.prompt=next;
  rec.click(points[0],'לחיצה שמאלית אחת בנקודה A','בוחרים מקום פנוי '+({plus:'למטה במרכז',zigzag:'למעלה משמאל',notch:'למטה, מעט ימינה מהקצה השמאלי',polar:'למטה במרכז'})[id]+'. אין צורך בהצמדה. עדיין אין קו.');
  moves.forEach(([x,y],i)=>{
    const a=points[i],z=points[i+1],from=letter(i),to=letter((i+1)%moves.length);
    const input=distance?'20':polar?'@40<'+ex.angles[i]:'@'+x+','+y;
    const dir=direction(x,y),segment=i+1;
    const extension=id==='notch'&&i>=6;
    const label=from+' אל '+to;
    rec.state.segment=segment;
    if(id==='notch'&&i===6){
      // At 1:30:52 the cursor points down from G. The vertical rubber band
      // is not a seventh edge. Its display length here is illustrative.
      chapter('עצירה בהקלטה · מה קבוע ומה זמני?','pause-at-g');
      const below=[a[0],a[1]-24];
      rec.frame('עוצרים ב־G ומסתכלים על הסמן',
        'בהקלטה בזמן 1:30:52 רואים קו שיורד מהשקע. הזזת העכבר משנה אותו. עדיין יש רק שישה קטעים. ממשיכים שמאלה בלי לאשר את הקו שיורד.',
        {point:below,guide:line(a,below),segment:0,checkpoint:true});
    }
    chapter(segment+' · '+label+(extension?' · השלמה':''),'edge-'+segment);
    const note=distance?'מכוונים את העכבר '+dir+' בלי ללחוץ. F8 שומר על כיוון ישר.':
      polar?'מודדים מהאופק ימינה נגד כיוון השעון. '+['מתחילים בכיוון 60°.','מוסיפים 90° לכיוון 60°.','הקשת בדף נמדדת בכיוון ההפוך. מחסרים 120° מ־360°.','מוסיפים 90° לכיוון 240°.'][i]:
      explain(x,y);
    if(distance)rec.frame('מכוונים '+dir,note+' הקו המקווקו הוא תצוגה זמנית בהדמיה.',{point:z,guide:line(a,z)});
    const special=id==='notch'?({
      2:'גם עם F8 פעיל מקלידים את שני הערכים ברצף. מאשרים פעם אחת כדי לקבל אלכסון אחד.',
      5:'שימו לב לשני סימני המינוס. הקצה הבא הוא G, בתחתית השקע.',
      6:'מכאן משלימים לפי מידות הדף. אם יצאתם מהפקודה, מפעילים שוב את Line ונצמדים לקצה G בעזרת Endpoint.'
    })[i]:null;
    rec.type(input,'מקלידים '+input,(distance?'משאירים את העכבר בכיוון שבחרנו. ':note+' ')+(special||'מקלידים בלי ללחוץ בעכבר. הקו עדיין זמני.'),()=>{
      rec.state.prompt=more;
      rec.state.modified=true;
      const key=rec.put(line(a,z),'edge-'+segment);
      return {title:'מאשרים ב־Enter · '+label,note:'הקטע נוסף לשרטוט. '+(i===moves.length-1?'חזרנו בדיוק ל־A. הפקודה עדיין פעילה.':'ממשיכים מקצה '+to+' בלי לבחור שוב את Line.'),extra:{recent:[key],point:z,dynamicText:'',inputFocus:''}};
    },{point:z,guide:line(a,z),dynamicText:input,inputFocus:'dynamic'});
  });
  chapter('סיום ובדיקה','finish');
  rec.state.segment=0;
  rec.end('Enter','לוחצים שוב על Enter לסיום','משאירים את השדה ריק. השורה חוזרת ל־Command וכל הקטעים נשארים בשרטוט. '+ex.check,{point:points[0]});
  return {frames:rec.frames,chapters:rec.chapters,info:{id,name:ex.name,lesson:ex.section,points}};
}

// Separate reference sketch. Never put unfinished edges in the drawing canvas.
export function targetSketch(svg,points,frame){
  const xs=points.map(p=>p[0]),ys=points.map(p=>-p[1]);
  const w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
  const size=Math.max(w/13,h/8),pad=size*1.6;
  svg.setAttribute('viewBox',[Math.min(...xs)-pad,Math.min(...ys)-pad,w+2*pad,h+2*pad].join(' '));
  const pos=i=>xs[i]+','+ys[i],k=frame.segment||0;
  const labels=frame.checkpoint?[6]:k?[k-1,k]:[0];
  svg.innerHTML='<polyline fill="none" stroke="#53687b" stroke-width="1.6" points="'+points.map((_,i)=>pos(i)).join(' ')+'"/>'+
    (k?'<line x1="'+xs[k-1]+'" y1="'+ys[k-1]+'" x2="'+xs[k]+'" y2="'+ys[k]+'" stroke="#08745b" stroke-width="4" stroke-linecap="round"/>':'')+
    labels.map(i=>'<g transform="translate('+pos(i)+')"><circle r="'+size*.32+'" fill="#075646"/><text y="'+(-size*.48)+'" text-anchor="middle" font-size="'+size+'" font-weight="bold" fill="#073d37" stroke="white" stroke-width="'+size*.3+'" paint-order="stroke">'+letter(i%(points.length-1))+'</text></g>').join('');
  svg.setAttribute('aria-label',frame.checkpoint?'נקודת העצירה G בתחתית השקע':k?'צורת היעד. הקטע המודגש עובר מ־'+letter(k-1)+' אל '+letter(k%(points.length-1)):'צורת היעד ונקודת ההתחלה A');
}
