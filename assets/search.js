// Shared Hebrew spelling rules for quick links and the full-text index.
globalThis.studySearch = (() => {
  'use strict';
  const FINALS = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
  // Folds text for matching: no niqqud or quote marks, final letters as regular ones,
  // lower case, punctuation as single spaces. map[i] is where text[i] came from in raw.
  function normalize(raw) {
    let text = '';
    const map = [];
    for (let i = 0; i < raw.length; i++) {
      let c = raw[i];
      if (/[֑-ֽֿ-ׇ]/.test(c)) continue;
      if (/['"`׳״]/.test(c)) continue;
      if (/[\s־\-–—_/\\.,:;!?()[\]{}·|]/.test(c)) c = ' ';
      else c = FINALS[c] || c.toLowerCase();
      if (c === ' ' && (text === '' || text.endsWith(' '))) continue;
      text += c;
      map.push(i);
    }
    return { text, map };
  }
  const norm = s => normalize(s).text.trim();
  const lessonExamTopics = [
    [], [['lighting', 'תאורה']], [['lighting', 'תאורה']], [['cables', 'כבלים'], ['protection', 'הגנות']],
    [['protection', 'הגנות'], ['fault', 'קצר ולולאת תקלה'], ['transformers', 'שנאים'], ['cables', 'כבלים'], ['lighting', 'תאורה'], ['earthing', 'הארקות']], [['power-factor', 'שיפור מקדם הספק']],
    [['cables', 'כבלים'], ['voltage', 'מפל מתח'], ['power-factor', 'שיפור מקדם הספק'], ['earthing', 'הארקות']],
    [['earthing', 'הגנה בפני חישמול'], ['neutral', 'נתק באפס'], ['power-factor', 'שיפור מקדם הספק']],
    [['fault', 'זרמי קצר'], ['transformers', 'שנאים'], ['generators', 'גנרטורים'], ['busbars', 'פסי צבירה'], ['power-factor', 'שיפור מקדם הספק']],
    [['busbars', 'פסי צבירה'], ['fault', 'זרמי קצר'], ['protection', 'מבטחים והגנות'], ['power-factor', 'שיפור מקדם ההספק']],
    [['fault', 'זרמי קצר'], ['transformers', 'שנאים']]
  ];

  const aliases = {
    lighting: ['תאורת פנים', 'תאורת חוץ', 'תאורת רחוב', 'תאורה פנימית'],
    cables: ['כבל', 'כבלים', 'חתך כבל', 'העמסת כבלים'],
    protection: ['הגנה', 'הגנות', 'מפסקים', 'מבטח', 'סלקטיביות'],
    fault: ['זרם קצר', 'קצר', 'לולאת תקלה'], earthing: ['הארקה', 'חשמול'],
    voltage: ['מפלי מתח'], 'power-factor': ['קבלים', 'קוסינוס פי', 'תיקון כופל הספק'],
    transformers: ['שנאי'], generators: ['גנרטור'], motors: ['מנוע'], regulations: ['חוק החשמל']
  };
  const courseNames = {
    'technical-drawing': ['אוטוקאד', 'אוטוקד', 'אוטו קאד', 'autocad', 'שרטוט'],
    'power-systems': ['מערכות הספק', 'מתקני חשמל']
  };
  const words = list => new Set(norm(list).split(' '));
  const exams = words('מבחן מבחני מבחנים בחינה בחינות שאלות שאלוני מהט למהט תרגול תרגילים פתרונות');
  const audio = words('פודקאסט פודקאסטים פודקסט פודקסטים שמע האזנה להאזנה קריינות קולי קולית audio podcast podcasts');
  const filler = words('של את על לפי בנושא בנושאי מאגר קודמות קודמים עם איפה יש אפשר למצוא מחפש רוצה ללמוד לשמוע מספר מס');
  const illustrations = words('סרטון סרטונים וידאו המחשה המחשות אנימציה אנימציות הדמיה הדמיות הנפשה הנפשות');
  const lessons = words('שיעור שיעורים שעור שיעורי סיכום סיכומים');
  const matches = (tokens, labels) => {
    const names = norm(labels.filter(Boolean).join(' ')).split(' ');
    return tokens.every(t => names.some(n => n === t || (t.length >= 2 && n.startsWith(t))
      || (t.length >= 4 && /^[בלוה]/.test(t) && n.startsWith(t.slice(1)))));
  };

  function matchesExamGuide(raw, course) {
    const guide = course?.examGuide;
    if (!guide) return false;
    const terms = norm(raw).split(' ').filter(t => t && !filler.has(t));
    const names = [course.title, ...(courseNames[course.id] || []), 'פקודות', 'פעולות'];
    return !matches(terms, names) && matches(terms, [...names, guide.title, ...guide.keywords]);
  }

  function destinations(raw, courses, bank, examLessons = [], examResources = []) {
    const query = norm(raw).replace(/(שיעור|שעור)(\d)/g, '$1 $2');
    if (query.length < 2) return [];
    const tokens = query.split(' ');
    const wantsExam = tokens.some(t => exams.has(t));
    const podcast = tokens.some(t => audio.has(t));
    const narrated = tokens.some(t => ['קולי','קולית','קריינות'].includes(t));
    const lesson = tokens.some(t => lessons.has(t));
    const illustrated = tokens.some(t => illustrations.has(t));
    const number = lesson || podcast || illustrated ? tokens.find(t => /^\d+$/.test(t)) : null;
    const terms = tokens.filter(t => !(podcast && t === 'הסבר') && !filler.has(t) && !exams.has(t) && !audio.has(t) && !lessons.has(t) && t !== number);
    const result = [];
    const add = (href, title, detail) => result.push({href, title, detail});
    for (const course of courses) {
      if (!terms.length || !matchesExamGuide(query, course)) continue;
      const { file, title, definition } = course.examGuide;
      add(file, title, definition);
    }
    const resourceTerms = tokens.filter(t => !filler.has(t) && !exams.has(t));
    const question = query.match(/(?:^| )(?:שאלה|תרגיל) (?:מספר |מס )?(\d{1,2})(?: |$)/)?.[1];
    // A written solution has a regular question URL, even when its old lesson is gone.
    const resources = examResources.filter(resource => {
      if (question && !resource.id.endsWith('/' + question)) return false;
      return resourceTerms.length && matches(resourceTerms,
        [resource.title, resource.summary, resource.definition, ...resource.keywords]);
    });
    const exactKeyword = entry => entry.keywords.some(keyword => norm(keyword) === query);
    resources.sort((a, b) => Number(exactKeyword(b)) - Number(exactKeyword(a)));
    for (const resource of resources) {
      add('#/exams/' + resource.id, resource.title, resource.definition || resource.summary);
    }
    const topicMatches = Object.entries(bank?.topics || {}).filter(([id, name]) =>
      terms.length && matches(terms, [name, ...(aliases[id] || [])]));
    const practice = () => {
      for (const [id, name] of topicMatches) add('#/exams/topic/' + id, 'שאלות מה״ט · ' + name);
      if (wantsExam && !topicMatches.length) {
        add('#/exams', 'מבחני מה״ט לפי שנה ומועד');
        add('#/exams/topics', 'שאלות מה״ט לפי נושא');
      }
    };
    if (/^\d{5,}$/.test(terms.join('')) && !number) {
      add('#/exams/search/' + terms.join(''), 'חיפוש לפי מספר שאלון ' + terms.join(''));
    }
    // A sitting or subject distinguishes an exam walkthrough from a numbered class.
    if ((!podcast || (narrated && question && tokens.some(t => /^20\d{2}$/.test(t)))) && terms.some(t => !['פרטי','שאלה','תרגיל','מועד'].includes(t))) {
      // Prefer a complete keyword such as "טבלה 90.6" over matches in
      // unrelated fields (e.g. table 90.5 and the number of question 6).
      const exact = [], related = [];
      // A digit in a table number (e.g. 90.8) is not a question number.
      for (const guide of examLessons) {
        if (question && !guide.id.endsWith('-'+question)) continue;
        if (matches([...terms, number].filter(Boolean), ['פרטי', guide.title, guide.summary, guide.definition, ...guide.keywords])) {
          const list = exactKeyword(guide) ? exact : related;
          list.push(guide);
        }
      }
      for (const guide of [...exact, ...related]) {
        const [, year, paper, n] = guide.id.match(/^(\d{4})-(.+)-(\d+)$/);
        add(`#/exams/${year}/${paper}/${n}?lesson=1`, 'שיעור פרטי · ' + guide.title, guide.definition);
      }
    }
    // In a narrated exam title, 3 is the question number and 2023 the
    // sitting. Neither should be interpreted as a lesson number.
    if (narrated || tokens.includes(norm('נוסחאון')) || tokens.includes('מקורות') || (tokens.includes('שאלה') && tokens.some(t => /^20\d{2}$/.test(t)))) {
      for (const c of courses) for (const l of c.lessons) {
        const guide = l.narrated;
        if (!guide?.title) continue;
        const subject = tokens.filter(t => !filler.has(t) && !audio.has(t) && !lessons.has(t) && !exams.has(t));
        if (matches(subject, [guide.title, l.title, 'פרטי', 'המחשות', String(l.n), ...(guide.keywords || [])])) {
          add('#/' + c.id + '/' + l.n + '/station-audio', 'שיעור פרטי עם קריינות · ' + guide.title, 'נוסחאות, עמודים בנוסחאון ומקור הנתונים');
        }
      }
    }
    if (wantsExam) practice();
    for (const c of courses) {
      const names = [c.title, c.lecturer, ...(courseNames[c.id] || [])];
      const explicitCourse = terms.length && matches(terms, names);
      if (!number && !podcast && !wantsExam && (explicitCourse || (lesson && !terms.length))) {
        add('#/' + c.id, c.title, 'כל השיעורים');
        continue;
      }
      if (!number && !podcast && !terms.length) continue;
      // Prefer a lesson whose own title matches over a related exam tag.
      const titleTerms = terms.filter(term => term !== 'פרטי');
      const ranked = c.lessons.slice().sort((a, b) =>
        Number(matches(titleTerms, [b.title])) - Number(matches(titleTerms, [a.title])));
      for (const l of ranked) {
        if (number && l.n !== Number(number)) continue;
        if (podcast && ![].concat(l.audio || []).length) continue;
        if (narrated && !l.listening) continue;
        const linked = c.id === 'power-systems' ? lessonExamTopics[l.n] || [] : [];
        const namesForLesson = [l.title, l.topicsLine, ...(l.illustrations ? [...illustrations, ...l.audio.map(p => p.title)] : []), ...(l.listening ? ['הסבר קולי'] : []), ...names, ...linked.flatMap(([id, name]) => [name, bank?.topics[id], ...(aliases[id] || [])])];
        if (!podcast && l.privateLesson && (terms.includes('פרטי') || terms.includes('השאלה') && terms.includes('המלאה'))
            && matches(terms, ['פרטי', 'השאלה המלאה', ...namesForLesson])) {
          add('#/' + c.id + '/' + l.n + '/first-steps', 'שיעור פרטי · שיעור ' + l.n + ' · ' + l.title, c.title);
          continue;
        }
        if (!matches(terms, namesForLesson)) continue;
        if (l.illustrations && illustrated) {
          add('#/' + c.id + '/' + l.n + '/illustrations', 'פודקאסט עם המחשות · שיעור ' + l.n, c.title);
          continue;
        }
        add('#/' + c.id + '/' + l.n + (podcast ? '/podcast' : ''),
          (podcast ? (l.listening ? 'הסבר קולי · ' : 'פודקאסט · ') : '') + 'שיעור ' + l.n + ' · ' + l.title, c.title);
      }
    }
    if (!wantsExam && !podcast && !number) practice();
    return result;
  }
  return { normalize, norm, destinations, lessonExamTopics, matchesExamGuide };
})();
