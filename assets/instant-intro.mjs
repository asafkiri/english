import * as springB from './podcast/b24/q8.mjs?v=pages1';
import * as springA from './podcast/a24/q8.mjs';
import {workedLines} from './fault-work.mjs?v=6';
import {workedStep} from './podcast/worked-step.mjs';
import {waveScene} from './podcast/instant-wave.mjs';
import {angleScene} from './podcast/instant-angles.mjs';

export const exercises=[
  {number:1,id:'2024-spring-b-8',name:'אביב 2024 מועד ב׳ · שאלה 8 · תרגיל הכיתה'},
  {number:2,id:'2024-spring-a-8',name:'אביב 2024 מועד א׳ · שאלה 8 · תדר של 60 הרץ'}
];
const tracks=[springB,springA];
const book='נוסחאון מה״ט · פברואר 2026 · עמ׳ ';
const plan=[
  ['1a','א','אילו רכיבים מזינים את הקצר ב־A?','stop','נסמן את מסלול הזרם עד פס הצבירה השני ונחשב את הזרם התלת־מופעי המרבי.'],
  ['1b','ב','מה משתנה בדרך לנקודה B?','branches'],
  ['1c','ג','איך עוברים מהזרם היעיל לערך הפסגה?','between'],
  ['1d','ד','מה הזרם ב־L2 אחרי 12 מילישניות?','order'],
  ['1e','ה','איזה מבטח ינתק תקלה בגוף לוח 2?','local'],
  ['2a','א','מה זרם הקצר ב־A בתדר 60 הרץ?','freqLine','נבדוק איך התדר משפיע על היגב הקו ונשמור את העכבה המרוכבת לשיקוף.'],
  ['2b','ב','מהו זרם הקצר המרבי בקצה הענף התחתון?','scale'],
  ['2c','ג','איזה מקדם הלם מתאים הפעם?','ratioK'],
  ['2d','ד','מה גודל הזרם ב־L1 אחרי 15 מילישניות?','magnitude']
];
export const chapters=[
  {...exercises[0],key:'intro',letter:'',theory:'#instant',prefix:'הכנה',caption:'הכנה לשתי השאלות',title:'איך קוראים זרם רגעי?'},
  ...plan.map(([key,letter,title,quiz,goal=''])=>({...exercises[Number(key[0])-1],key,letter,title,goal,quiz}))
];
function prompt([question,a,b,reason,correct=0]){return [question,a,b,correct,reason];}
export const checks={
  intro:['מה מראה הקו הירוק בכל רגע?','את סכום הרכיבים עם הסימנים','את סכום הגדלים שלהם',0,'רכיבים בעלי סימנים הפוכים מקזזים זה את זה.'],
  ...Object.fromEntries(chapters.slice(1).map(c=>[c.key,prompt(tracks[c.number-1].quizzes[c.quiz])]))
};

const raw=String.raw;
const periodic=raw`i_p=I_K\cdot\sqrt{2}\cdot\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`;
const transient=raw`i_a=-\sqrt{2}\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`;
const timeConstant=raw`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}=\frac{X_K}{2\pi f\cdot R_K}`;
const sum='i_k=i_p+i_a';
const intro=[
  ['intro','שני רכיבים באותו רגע','עקבו אחרי הסמן. מחברים את הזרם המחזורי בכחול לרכיב הישר הדועך בכתום. הגרף מציג זרמים ביחס לשיא הרכיב המחזורי.',[sum]],
  ['balance','למה מתחילים באפס?','במעגל השראי הזרם רציף. אם לפני הקצר הוא היה אפס, ברגע הקצר שני הרכיבים שווים בגודלם והפוכים בסימן.',[raw`i_a(0)=-i_p(0)`]],
  ['periodic','איך מוצאים את גובה הסינוס?','מכפילים את הזרם היעיל בשורש שתיים. במצב מעלות במחשבון ממירים את התקדמות הגל מרדיאנים למעלות. התדר בהרץ והזמן בשניות.',[periodic,raw`\omega=2\pi f`]],
  ['tau','כמה נשאר מהרכיב הדועך?','בוחרים את זווית ההתחלה ומשאירים אותה קבועה. אחרי קבוע זמן אחד נשארים כ־37% מהערך ההתחלתי. מציבים את שני הזמנים באותן יחידות.',[transient,timeConstant]],
  ['alpha','לאיזו פאזה נתונה זווית המתח?','אלפא היא זווית המתח בפאזה המבוקשת ברגע הקצר. בסדר מופעים חיובי, כשנתונה הזווית של L1, עוברים ל־L2 בחיסור 120° ול־L3 בחיבור 120°.',[raw`\alpha_2=\alpha_1-120^\circ,\quad\alpha_3=\alpha_1+120^\circ`],angleScene],
  ['given','ואם נתונה הזווית של L2 עצמה?','מציבים אותה ישירות בשני הסינוסים. ההפרש של 120° נדרש רק כשעוברים בין פאזות.',[],angleScene],
  ['difference','מהי זווית עכבת הקצר?','מחסרים את זווית הזרם המחזורי מזווית המתח באותה פאזה. כשמסובבים את שני החצים יחד, ההפרש נשמר. אפשר גם לקרוא אותו מהעכבה בהצגה קוטבית.',[raw`\varphi_K=\angle U-\angle I=\angle Z_K`,raw`15^\circ-(-46.07^\circ)=0^\circ-(-61.07^\circ)`],angleScene],
  ['magnitude','מתי לוקחים ערך מוחלט?','קוראים את שני הרכיבים באותו רגע ומחברים עם הסימנים. אם השאלה מבקשת את גודל הזרם, לוקחים ערך מוחלט של הסכום.',[sum,raw`\lvert i_k\rvert=\lvert i_p+i_a\rvert`]]
].map(([view,label,note,math,scene=waveScene])=>({view,label,note,math,scene,source:book+(scene===waveScene?'11':'3 ו־11')}));

// Each step selects one shared illustration and, optionally, a group of
// formulas from the same paper. Numeric tokens are bank line references.
const steps={
 '1a':[
   'a','stop','series',['base','base frequency'],'grid',['gridSub','gridSub gridValue'],['gridAssume','gridAssume gridZ'],
   ['tx','tx txR txX'],['percent','percent pair'],['txRsub','txRsub txXsub','מציבים את אותם מתח והספק בשני הרכיבים. בכל פעם בוחרים את האחוז המתאים.','מציבים את נתוני השנאי הראשון'],'txAnswer',
   'line',['omega','omega lineUnits'],['lineSub','lineSub lineAnswer'],'collect',['sumValue','sumValue absA'],'maxA','factor','subA','resultA'
 ],
 '1b':[
   'b','followB','reflect',['storedZ','storedZ square'],['milli','milli milliZ'],'onlyLong','pathOnly',
   ['tx2','tx2 tx2Sub'],'tx2Value',['lineB','lineB lineBSub'],'lineBValue','collectB',['sumB','sumB absB'],'maxB','subB',['resultB','resultB saveB']
 ],
 '1c':[
   'c','impact',['ratio','ratio ratioSub 23'],'between','factorShock','shockEq',['shockSub','shockSub resultC'],'mechanical'
 ],
 '1d':[
   'd','givenAngle','givenTime',['split','addition periodic transient'],'twoAngles',
   ['assume','assume','השאלה אינה מציינת לאיזו פאזה שייכות 15 המעלות. תחילה נייחס אותן ל־L1 בצד של B, בסדר מופעים חיובי ובהנחת זרם התחלתי אפס.'],
   ['order','order subtract alpha'],['choice','choice saveB','כמו בסעיף ב׳ נניח מתח מרבי. נשתמש בזרם היעיל ובזווית העכבה ששמרנו שם.'],
   'beta',['convert','convert degrees'],['tau','timeConstant tau'],['tauSub','tauSub tauValue'],'exponent','advance','instantSub',
   ['acSub','acSub acValue'],['dcSub','dcSub dcValue'],'resultD',
   ['altBeta','altBeta','בכיתה הציבו את 15 המעלות ישירות עבור L2. נשנה את זווית ההתחלה בשני הסינוסים ונשאיר את הזמן ואת העכבה כפי שהיו.','דרך המרצה · 15° הן זווית L2'],
   ['alternative','alternative','לפי נתוני הפתרון מתקבלים כ־1,552 אמפר לרכיב המחזורי לבדו. מוסיפים את הרכיב הדועך לקבלת הזרם הכולל במתח המרבי.']
 ],
 '1e':['e','case','body','law','before','loop','upstream','disconnect'],
 '2a':[
   'a',['freq','freq omega'],'point','chain',['ratingOne','source ratingOne'],['sourceX','sourceX 0'],['pure','pure gridX'],
   ['tx','tx txR txX'],['pctOne','pctOne 3'],['saveOne','saveOne'],'length',['rLine','rLine resultR'],
   ['reactance','reactance formulaXL'],['xSub','xSub xUnit'],['resultLine','6 resultLine'],'sum',['triangleA','triangleA zMagA'],
   ['ampA','ampA subA'],'answerA'
 ],
 '2b':[
   'b','lowPath','reflection',['scale','scale ratioV'],['units','units reflectedX'],'twoOnly',['tx2','tx2 15'],'tx2Result',
   ['align','rUnitB lUnitB align'],['lowR','lowR lowResult'],'lowL',['lowXSub','18 lowXZ'],'partsB',['triangleB','triangleB zMagB'],'zB','milli','resultB'
 ],
 '2c':[
   'c','peakFormula','motors',['ratioK','ratioK ratioValue'],'kFound',['halfCycle','fixed halfCycle'],'tableUse',['useK','useK resultPeak']
 ],
 '2d':[
   'd',['moment','moment alpha'],['full','full periodic transient'],'degrees',['angleSub','angle angleSub angleValue'],
   ['betaValue','30 betaValue'],['tau','timeConstant 36'],'tauAnswer',['decaySub','decaySub exponential'],['sign','sign dcResult'],
   ['progress','progress 33 thetaValue'],'sumAngle',['acSub','acSub acResult'],['combine','39 combine'],'signed','magnitude','cancel',['alternative','nominal alternative']
 ]
};

export function lessonRows(chapter,parts,host){
  if(chapter.theory)return {rows:intro,reference:book+'3 ו־11'};
  const track=tracks[chapter.number-1];
  const cues=new Map(track.rows.map(r=>[r[1],r]));
  const source=host?workedLines(host.querySelector('.worked-example')):Object.values(parts).flatMap(p=>p.lines);
  const lines=source.map(l=>l.replace(/\\textcolor\{#\w+\}/g,''));
  function formula(key){
    const token=({periodic,transient,timeConstant,addition:sum})[key]??cues.get(key)?.[4]??key;
    if(!/^\d+(:\d+)?$/.test(token))return token;
    const [start,end=start]=token.split(':').map(Number);
    if(end>=lines.length)throw Error('Missing bank line '+chapter.id+' '+end);
    return workedStep(lines,start,end,track.layoutLine);
  }
  const rows=steps[chapter.key].map(spec=>{
    const [view,group,note,label]=typeof spec==='string'?[spec]:spec;
    const [,,title,caption,token,ref]=cues.get(view);
    const math=group?group.split(' ').map(formula):token?[formula(view)]:[];
    const source=ref?(typeof ref==='object'?ref.topic+' · '+ref.detail:book+ref):chapter.name;
    return {view,label:label||title,note:note||caption,math,source};
  });
  // Both instantaneous-current answers depend on assumptions. Retain both
  // paragraphs instead of only the last alternative in the shared answer.
  if(chapter.letter==='ד'){
    const answers=parts[chapter.letter].node?.querySelectorAll('.worked-result .worked-answer-text');
    if(answers?.length>1)rows.at(-1).result=Array.from(answers,n=>n.innerHTML).join('<br>');
  }
  return {rows,reference:chapter.name+' · סעיף '+chapter.letter+'׳'};
}

export function illustration(chapter,row,p,url){
  return row.scene?row.scene(row.view,p):tracks[chapter.number-1].draw(row.view,6*p,[url]);
}
function renderVisual(el,row,{image,chapter,animate}){
  el.innerHTML='<div class="nt-scan"><svg viewBox="0 0 720 430" style="background:#0a1c2c" role="img" direction="ltr"></svg></div>';
  const svg=el.querySelector('svg');
  svg.setAttribute('aria-label',row.label);
  const moving=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&svg.animate;
  const duration=4000;
  const motion=moving?svg.animate([{opacity:.9},{opacity:1,offset:.05},{opacity:1}],{duration}):null;
  let previous=-1,content='';
  function draw(){
    if(!svg.isConnected)return;
    const done=!motion||motion.playState==='finished'||svg.closest('.en-stopped');
    const frame=done?40:Math.floor((motion.currentTime||0)/100);
    if(previous!==frame){
      const next=illustration(chapter,row,frame/40,image?.src);
      if(next!==content){
        svg.innerHTML=next;
        // The normal and zoomed widths apply to the outer board only.
        for(const child of svg.querySelectorAll('svg'))child.style.width=child.getAttribute('width')+'px';
      }
      content=next;
      previous=frame;
    }
    if(!done&&motion.playState==='running')requestAnimationFrame(draw);
  }
  draw();
}

export async function openInstantIntro(root,launch,tex,loads,setupDiagramViews){
  const {openGuidedLesson}=await import('./neutral-intro.mjs?v=loads4');
  root.querySelector('#podcast audio')?.pause();
  return openGuidedLesson(root,launch,tex,loads,setupDiagramViews,{
    chapters,exercises,checks,lessonRows,renderVisual,className:'energy instant-guide'
  });
}
