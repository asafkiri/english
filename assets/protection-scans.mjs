// Original 90624, summer A 2026, question 8. Each strip is a span of one
// printed line [centre Y, left, right, ...highlight pairs] in scan pixels.
// Break lines between words so the lettering stays legible on a phone.
const excerpts={
  scanA:['הדרישה להארקת יסוד באיפוס בהשוואה להארקת הגנה',[
    [136,1128,1557,1130,1233],[136,751,1128,755,969],
    [182,985,1567],[182,752,985],[182,331,752,335,628]
  ]],
  pickA:['אפשרות 3 מדגישה את השוואת הפוטנציאלים בעת נתק',[
    [361,1171,1648,1600,1643],[361,870,1171],[361,532,870,537,866]
  ]],
  scanB:['בחירת הטענה הנכונה לגבי מפסק מגן',[
    [538,1174,1564,1254,1369],[538,798,1174,803,984]
  ]],
  pickB:['אפשרות 1 מתייחסת להיתר בקווים',[
    [620,1171,1663,1616,1659,1174,1289],[620,628,1171,1022,1169]
  ]],
  scanC:['הדרישה למובל בשתי צורות התקנה',[
    [975,1016,1569,1019,1168],[975,577,1016,583,873]
  ]],
  pickC:['אפשרות 2 מזכירה מוליך הארקה או אלקטרודה. יש לבדוק את סייג ההתקנה הסמויה.',[
    [1105,1262,1675,1628,1671],[1105,798,1262,801,1260],
    [1105,502,798],[1105,78,502],[1152,1189,1608]
  ]],
  scanD:['סימון מילת השלילה בשאלה על נקודת האפס וקצר לאדמה',[
    [1378,1114,1564],[1378,683,1114,898,1111],[1378,124,683],
    [1440,1014,1558],[1440,506,1014,510,711],
    [1500,1259,1560,1263,1345],[1500,883,1259]
  ]],
  pickD:['אפשרות 4 היא הטענה שנפסלת לגבי גודל זרם התקלה עם סליל כיבוי',[
    [1936,1099,1676,1628,1671],[1936,764,1099,768,943],[1936,441,764],
    [1936,25,441,29,268],[1997,1005,1609,1011,1604]
  ]],
  scanE:['ארבעה גידים בכבל למנוע תלת־מופעי ובחינת תפקידו של הגיד הכחול',[
    [52,994,1519],[52,552,994,556,872],[52,115,552,120,380],
    [114,1144,1632],[114,627,1144,634,726],
    [176,1138,1630],[176,648,1138,798,1017]
  ]],
  pickE:['אפשרות 1 מתנה את השימוש במקרה זה בסימון המפורט בשני הקצוות',[
    [238,1072,1636,1589,1632],[238,755,1072],[238,403,755,406,547],
    [238,25,403,29,248],[301,1267,1572,1270,1498],[301,878,1267]
  ]],
  scanF:['בשנאי נמדדו 410 וולט והיעד הוא 400 וולט',[
    [694,1162,1530],[694,852,1162],[755,1169,1539],[755,834,1169,838,943],
    [1521,1167,1696],[1521,725,1167],[1521,170,725,175,285]
  ]],
  pickF:['אפשרות 2 מציינת את הגשר בין 4 ל־6',[[1664,1471,1637,1481,1624]]]
};

const amber=['#ffca37','#ae6000'],green=['#64e0b2','#096851'],red=['#ff9e89','#aa2f19'];
function mark(x,y,w,h,[fill,stroke]){
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" fill-opacity=".26" stroke="${stroke}" stroke-width="3"/>`;
}
function crop(paper,x,y,l,u,w,h){
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" style="width:${w}px" viewBox="${l} ${u} ${w} ${h}" overflow="hidden">${paper}</svg>`;
}
function figure(label,w,h,content){
  return `<figure class="nt-scan"><svg role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}">${content}</svg></figure>`;
}
function lines(view,paper){
  const [label,rows]=excerpts[view];
  const width=Math.max(400,...rows.map(([,l,r])=>r-l))+16;
  const answer=view.startsWith('pick');
  const content=rows.map(([cy,l,r,...spans],i)=>{
    const x=(width-r+l)/2,y=8+54*i;
    let html=crop(paper,x,y,l,cy-23,r-l,46);
    for(let j=0;j<spans.length;j+=2){
      const color=!answer||view==='pickD'&&i===1?amber:view==='pickD'&&i>1?red:green;
      html+=mark(x+spans[j]-l,y+2,spans[j+1]-spans[j],42,color);
    }
    return html;
  }).join('');
  return figure(label,width,rows.length*54+8,content);
}

function bridge(paper){
  const trace='<path d="M1075 906L1082 951M1082 1141L1075 1186" stroke="#fff18e" stroke-width="5" stroke-dasharray="9 6"/>';
  const rings=[[1073,882,22],[1073,1214,22]].map(([x,y,r])=>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="#08715c" stroke-width="5" fill="none"/>`).join('');
  const path='<rect x="1047" y="954" width="71" height="184" rx="35" stroke="#fff18e" stroke-width="5" fill="none"/>';
  return figure('התמונה בשאלון מראה גשר אנכי בין 4 ל־7',412,410,
    crop(paper+trace+rings+path,0,0,877,842,412,410));
}

// Keep all five rows, both dividers and the common 400 V cell. Omit only
// empty space on either side of the printed values, never retype the plate.
function plate(view,paper){
  const old=view==='rowOld';
  let x=6;
  const cells=[[509,531],[645,719],[828,863],[951,1077],[1161,1196],[1302,1392],[1491,1518]];
  const content=cells.map(([l,r])=>{
    const span=crop(paper,x,0,l,1268,r-l,185);
    x+=r-l;
    return span;
  }).join('');
  return figure(old?'השורה של גשר 4–7 ודרגת 22,000 וולט':'השורה של דרגת 22,550 וולט וגשר 4–6',
    x+6,185,content+mark(10,old?76:44,269,32,old?amber:green));
}

export function scanMarkup(view,images){
  const text=Object.hasOwn(excerpts,view);
  if(!text&&!['bridge','rowOld','rowNew'].includes(view))return '';
  const first=text&&/[A-D]$/.test(view);
  const src=images[first?0:1].getAttribute('src').replaceAll('&','&amp;').replaceAll('"','&quot;');
  const [w,h]=first?[1762,2047]:[1722,1836];
  const paper=`<image href="${src}" width="${w}" height="${h}"/>`;
  if(text)return lines(view,paper);
  return view==='bridge'?bridge(paper):plate(view,paper);
}
