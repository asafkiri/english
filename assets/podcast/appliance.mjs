// Lesson 7. One consistent room, so the change in the fault loop is visible.
// The protective conductor and the pipe each have their own connection to
// the main bonding bar. The blue neutral terminates at the internal load.
const gold='#ffbf56', mint='#54efda', hot='#ff8063', blue='#70bcff';
const arc=(d,c,w=4,attrs='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const shape=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const disc=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const label=(x,y,v,c)=>`<text x="${x}" y="${y}" font-size="30" fill="${c}" text-anchor="middle" direction="ltr" font-weight="700">${v}</text>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const grad=(id,stops,attr='')=>`<linearGradient id="la-${id}" ${attr}>${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`;
const paint=id=>'url(#la-'+id+')';
const defs=`<defs>
  ${grad('wall',['182e42','254359','1e384d'],'x2="0" y2="1"')}
  ${grad('tile',['415f73','2a4157'],'x2="0" y2="1"')}
  ${grad('frame',['9ebdcd','ddeff5','c0d6df'],'x2=".8" y2=".5"')}
  ${grad('ring',['6b839a','f8feff','c2d8e7','446078','243f56'],'x2=".3" y2="1"')}
  ${grad('glass',['1b384e','366783','102a41'],'x2=".4" y2="1"')}
  ${grad('copper',['853e28','e9884c','ffd199','bb6334','673c30'])}
  ${grad('shirt',['398890','28687d','225479'],'x2=".7" y2="1"')}
  ${grad('skin',['ffddab','eca776','c67b57'])}
  <radialGradient id="la-light"><stop stop-color="#ffeeb8"/><stop offset=".5" stop-color="#ff7034" stop-opacity=".76"/><stop offset="1" stop-color="#ff7034" stop-opacity="0"/></radialGradient>
</defs>`;

const room=`
  ${box(22,32,676,364,18,paint('wall'))}
  ${arc('M30 85H691M24 142H695M24 199H695M24 256H695'+many(9,i=>'M'+(66+i*74)+' 35V290'),'#557c91',1,'opacity=".36"')}
  ${box(22,280,676,16,0,'#152d41')}
  ${box(22,282,676,4,0,'#678698')}
  ${box(22,294,676,82,0,paint('tile'))}
  ${arc('M24 324H696M24 356H696'+many(8,i=>`M${80+i*80} 294l${(i-3.5)*14} 81`),'#90b5c4',1.4,'opacity=".4"')}
  ${shape('M22 376H698V396Q698 411 682 411H38Q22 411 22 396Z','#6b5142')}
  ${arc('M22 376H698','#b99674',4)}
  ${many(44,i=>disc(34+i*15,383+(i*13%23),1+i%3,'#4a3e34'))}
  ${box(189,40,206,42,3,'#132c40')}
  ${box(194,44,196,31,2,'#487b98')}
  ${arc('M270 47l-23 25M283 47l-23 25M359 47l-23 25','#6596ad',5)}
  ${arc('M227 45v29M302 45v29M372 45v29','#183348',5)}
  ${box(185,77,213,5,2,'#7397ab')}
  ${arc('M680 53H646Q628 53 628 71V296Q628 309 648 309H684','#0f2333',27)}
  ${arc('M680 50H646Q628 50 628 69V296Q628 306 648 306H684','#c06c3d',20)}
  ${arc('M680 45H640Q623 45 623 68V297Q623 303 649 303H684','#ffcb99',4)}
  ${box(618,65,20,222,0,paint('copper'))}
  ${[81,238].map(y=>box(604,y,48,22,5,'#7795a6')+box(614,y-3,28,28,4,'#bfdae2')+box(616,y,24,20,2,'#8ca9ba')+disc(609,y+10,2,'#233a4c')+disc(647,y+10,2,'#233a4c')).join('')}
  ${box(612,126,32,25,3,paint('copper'))}
  ${arc('M644 137H668','#d38a5b',12)+arc('M666 125V149','#51c7d2',10)}
  ${shape('M119 329L244 363 435 332 330 294Z','#142b40')}
`;

const skin=paint('skin');
function figure(bond) {
  const hand=bond?
    shape('M541 107Q555 109 569 126L589 143 614 156 626 153Q637 153 637 159L635 173Q631 181 620 175L611 171 583 163Q576 161 569 155L537 133Z',skin)+arc('M622 161L634 162M622 167L634 168','#bd7855',1.6):
    shape('M542 123L562 123 570 171Q571 181 567 197L561 222Q564 233 558 241Q551 248 548 240L548 224Q543 229 544 222L549 211 551 178Z',skin);
  return `
    ${bond?'':shape('M406 354Q392 339 440 338Q475 336 496 332T564 336Q624 337 600 351L570 354Q562 367 514 365L474 361Q426 364 406 354Z','#508eaa')+
      arc('M412 351Q418 357 446 355M565 341Q612 338 587 348M517 360Q539 364 553 360','#9dd9de',3)}
    <ellipse cx="514" cy="348" rx="67" ry="12" fill="#152c3f"/>
    ${shape('M483 192L542 193 545 237 555 278 557 337 535 337 525 280 510 236 501 278 493 339 471 339 472 273 476 218Z','#122942')}
    ${shape('M479 191L515 199 508 242 499 278 491 333 470 333 472 270Z','#48708d')}
    ${shape('M513 199L541 191 544 231 554 276 557 333 536 333 525 276 512 236Z','#2e526f')}
    ${arc('M480 267L486 236M477 307l3 -24M537 264l-6 -22','#6b8ba2',3)}
    ${shape('M473 330L492 330 496 344 491 350H449Q443 345 452 342L463 339Z',skin)}
    ${shape('M536 330L556 330 558 342 557 350H518Q511 349 515 343L530 339Z',skin)}
    ${shape('M500 71L525 70 530 98 511 116 492 99Z',skin)}
    ${shape('M492 91Q514 106 529 91L550 103 567 120 553 146 542 139 548 203Q505 211 474 200L477 143 459 151 445 125 468 103Z',paint('shirt'))}
    ${arc('M492 94Q511 114 528 95M475 200Q507 210 547 203M475 139L478 119','#7fc4ce',3)}
    ${shape('M447 122L461 145 434 163 413 171 403 173 395 170 394 163 396 151 402 151 406 156 416 153Z',skin)}
    ${arc('M396 156L400 155M395 162L400 161M395 168L399 167','#ab6645',1.6)}
    ${hand}
    ${shape(bond?'M530 101L548 102 565 117 550 140 535 132Z':'M536 106L558 112 568 127 569 143 545 147Z','#28677d')}
    ${shape('M486 42Q484 53 485 58L480 69 486 71 489 81Q495 90 512 81L525 71 530 44 511 32Z',skin)}
    ${shape('M483 50Q474 40 486 33Q490 23 505 24Q520 20 531 33Q543 39 534 60L525 75 519 69 517 56 507 60 504 47 494 49Z','#233245')}
    ${arc('M483 41Q487 29 502 29T531 38','#557185',3)}
    ${disc(516,62,6,'#e3a173')+disc(490,57,2,'#1c324a')}
    ${arc('M486 74L493 73','#965d48',1.8)}
  `;
}

const face=`
  ${box(0,0,167,190,4,paint('frame'))}
  ${box(2,4,163,36,2,'#e6f5fa')}
  ${box(10,11,48,21,2,'#92afbf')+box(12,12,44,17,1,'#c4dce7')+box(18,15,32,4,2,'#7c97a8')}
  ${disc(79,21,15,'#56738a')+disc(79,21,13,paint('ring'))+disc(79,21,9,'#acd3df')}
  ${arc('M79 19l4 -7','#345169',3)}
  ${box(103,9,55,25,4,'#182f44')}
  ${arc('M4 42H164M4 169H164','#83a2b5',2)}
  ${box(118,175,35,10,3,'#90abbb')}
  ${disc(84,107,59,'#91aabb')+disc(84,104,59,'#435e74')+disc(84,104,56,paint('ring'))+
    disc(84,104,47,'#17334a')+disc(84,104,42,paint('glass'))}
  ${box(126,86,7,32,3,'#91aebb')}
`;
function machine(t,active) {
  const angle=active?(t*46)%360:0;
  return `
    ${[176,238,379].map((x,i)=>box(x-7,[310,342,315][i],17,11,3,'#0d2538')).join('')}
    ${shape('M165 126L332 98 394 129 227 157Z','#e6f4fa')}
    ${shape('M225 127L317 111L346 126 249 144Z','#b9d0df')}
    ${shape('M165 126L227 157V347L165 316Z','#6d91a6')}
    ${shape('M171 150L218 174V303L171 280Z','#162e40')}
    ${arc('M171 299L218 322M171 306L218 329','#395d73',4)}
    <g transform="matrix(1 -.1677 0 1 227 157)">
      ${face}
      ${active?disc(114,21,4,mint)+arc('M126 18H149M126 25H141',mint,3):''}
      <g transform="rotate(${angle} 84 104)">
        ${many(13,i=>`<circle cx="84" cy="68" r="2" transform="rotate(${i*360/13} 84 104)" fill="#7294a7"/>`)}
        ${shape('M63 112Q78 95 89 109T116 113Q115 128 95 136L72 136Q57 126 63 112','#39adae')}
        ${shape('M51 100Q65 91 80 108T107 98Q128 132 79 127L63 121Z','#96d4e4')}
        ${arc('M62 97Q62 107 75 107T93 121','#d5f1f7',4)}
      </g>
      ${arc('M51 96Q56 72 82 70M110 123Q105 131 95 132','#c5f3ff',5,'opacity=".67"')}
    </g>
    <g transform="matrix(1 -.1677 0 1 238 121)">
      ${shape('M0 6L-15 -2V6L0 19Z','#3e777a')+shape('M0 1L-15 -4 77 -4 94 1Z','#80dfd4')}
      ${box(0,0,97,22,8,'#489997')+box(0,1,96,10,5,'#65d4c8')}
      ${shape('M7 -15L-10 -21 79 -21 95 -15Z','#ffe1b6')+shape('M7 -15L-10 -21V-9L7 1Z','#c98758')}
      ${box(6,-16,93,19,8,'#b3835d')+box(6,-15,93,10,6,'#ffd395')}
      ${arc('M17 -13V-1M23 -13V-1','#f2be85',2)}
    </g>
  `;
}

const shell='M165 126L332 98 394 129 394 319 227 347 165 316Z';
const lead='M72 155V106H104',line='M143 106V174H194',neutral='M194 250H72V221';
const fault='M194 174L193 153 205 146';
const hand='M205 146L227 157 394 129V162';
const body='M394 162L416 162 437 151 466 130 487 124 504 136 498 182 493 219 486 272 482 336 475 348';
const earth='M72 250V398';
const pe='M167 294H131V350H176V398';
const protect=d=>arc(d,'#0c2941',12)+arc(d,'#16825f',9)+arc(d,'#ffe866',6,'stroke-dasharray="9 14"');
const clamp=v=>Math.max(0, Math.min(1,v));
// Trace the loop once in stages. Reverse the moving marks together to suggest AC.
const offset=t=>(-45*Math.sin(t*1.4)).toFixed(2);
function pulse(d,c,t,delay=0) {
  const v=clamp((t-delay)/1.3);
  if(!v) return '';
  return `<g opacity="${v}">${arc(d,c,13,'opacity=".25"')}${arc(d,c,5)}
    ${arc(d,'#fff9e4',4,`stroke-dasharray="6 34" stroke-dashoffset="${offset(t)}"`)}</g>`;
}
export function appliance(phase,t) {
  const bond=phase==='bond', touch=phase==='touch', closed=phase!=='off';
  const exposed=['fault','pe','off','touch'].includes(phase);
  const viaPE=phase==='pe', hasPE=viaPE||!closed||phase==='normal'||bond;
  const lineColor=closed?gold:'#8495a3';
  const load=`
    ${arc('M194 174V194M194 230V250',closed?'#b7d6db':'#7794a3',5)}
    ${box(183,194,22,36,3,'#203b4d')+arc('M183 194H205V230H183Z','#eafaff',4)}
  `;
  return defs+room+machine(t,closed)+`
    ${protect(earth)}
    ${arc(lead,gold,7)+arc(line,lineColor,7)+arc(neutral,blue,7)}
    ${arc(closed?'M104 106H143':'M104 106L137 78',lineColor,6)}
    ${disc(104,106,6,gold)+disc(143,106,6,lineColor)}
    ${disc(72,188,35,'#122c40')+arc('M72 155a33 33 0 1 1-.1 0','#efeff1',5)}
    ${arc('M51 188q10 -27 21 0t21 0',mint,4)}
    ${label(73,83,'L',gold)+label(121,230,'N',blue)}
    ${load}
    ${!exposed?pulse('M72 155V106H143V174H194V194',gold,t)+pulse('M194 230V250H72V221',blue,t,.6):''}
    ${exposed?arc(fault,lineColor,6)+arc(shell,closed?hot:'#9db8c8',4):''}
    ${hasPE?protect(pe)+label(101,325,'PE',mint)+disc(167,294,8,mint):''}
    ${bond?protect('M628 265V367H199V350H176')+box(608,257,39,15,5,'#9dc7ca')+disc(628,264,5,mint):''}
    ${hasPE?box(119,342,90,17,3,'#e19252')+many(4,i=>disc(131+22*i,350,5,'#ffda9b')):''}
    ${touch||bond?figure(bond):''}
    ${touch||viaPE ? pulse('M72 155V106H143V174H194L193 153 205 146',gold,t):''}
    ${touch?pulse(hand,hot,t,.7)+pulse(body,hot,t,1.6):''}
    ${viaPE?pulse('M205 146L165 126V294',hot,t,.7)+pulse(pe,mint,t,1.6):''}
    ${touch||viaPE?arc(touch?'M475 348V390Q280 410 72 397':'M176 397Q125 410 72 397',touch?hot:mint,8,`opacity="${clamp((t-2.4)/1.3)}" stroke-dasharray="7 17" stroke-dashoffset="${offset(t)}"`)+pulse('M72 397V250',touch?hot:mint,t,3.3):''}
    ${disc(72,250,6,blue)}
    ${exposed&&closed?`<g transform="translate(205 146)">${disc(0,0,37,paint('light'))}
      ${shape('M0 -21L-15 3H-2L-7 22 16 -3H4L13 -21Z','#fff5ae')}
      <circle r="${22+3*Math.sin(3*t)}" fill="none" stroke="#ffab53" stroke-width="2.5"/>
    </g>`:''}
    ${bond?[ [394,162],[628,165] ].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${16+3*Math.sin(2*t)}" fill="none" stroke="${mint}" stroke-width="4"/>`).join(''):''}
  `;
}
