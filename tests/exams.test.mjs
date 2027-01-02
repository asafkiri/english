import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { examPage } from '../assets/exams.mjs';

const root = new URL('../', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const catalog = read('content/exams/catalog.json');
const katex = createRequire(import.meta.url)('../assets/katex/katex.min.js');
globalThis.fetch = async path => ({ok: true, json: () => read(path)});

test('2026 inventory matches the four published papers, including both periods', () => {
  const sessions = catalog.papers.filter(p => p.year === 2026);
  assert.deepEqual(sessions.map(p => p.id).sort(), ['spring-a', 'spring-b', 'summer-a', 'summer-b']);
  assert.equal(new Set(sessions.map(p => p.source)).size, sessions.length);
  for (const p of sessions) {
    const url = new URL(p.source);
    assert.equal(url.hostname, 'data.labor.gov.il');
    const questions = read(`content/exams/${p.year}/${p.id}.json`);
    assert.deepEqual(questions.map(q => q.number), [1,2,3,4,5,6,7,8]);
  }
});

test('2022 keeps the four exam papers, split questions and official supplements', () => {
  const papers = catalog.papers.filter(p => p.year === 2022);
  assert.deepEqual(papers.map(p => p.id).sort(), ['spring-a', 'spring-b', 'summer-a', 'summer-b']);
  const sourcePages = {
    'spring-b': [[2], [3], [4], [5], [6], [7], [7], [8]],
    'spring-a': [[2], [3], [4], [5], [6], [6], [7], [8]],
    'summer-a': [[2], [3], [4], [5], [6], [7], [8, 12], [9, 10, 12]],
    'summer-b': [[2], [3], [4, 5], [6], [7], [8, 9], [10, 11], [12]],
  };
  for (const paper of papers) {
    assert.deepEqual(paper.codes, [90624]);
    const questions = read(`content/exams/2022/${paper.id}.json`);
    assert.deepEqual(questions.map(q => q.number), [1, 2, 3, 4, 5, 6, 7, 8]);
    assert.deepEqual(questions.map(q => q.original.map(scan => scan.page)), sourcePages[paper.id]);
  }
});

test('2023 keeps all four exams, both published keys and the summer correction', () => {
  const papers = catalog.papers.filter(p => p.year === 2023);
  assert.deepEqual(papers.map(p => p.id).sort(), ['spring-a','spring-b','summer-a','summer-b']);
  for (const paper of papers) {
    assert.deepEqual(paper.codes, [90624]);
    assert.equal(Boolean(paper.solutionSource), paper.id.endsWith('-a'));
    const questions = read(`content/exams/2023/${paper.id}.json`);
    assert.deepEqual(questions.map(q => q.number), [1,2,3,4,5,6,7,8]);
    if (paper.solutionSource) assert.ok(questions.every(q => Number.isInteger(q.keyPage) && q.keyPage > 0));
    if (paper.id === 'spring-b') assert.deepEqual(questions[6].original.map(scan => scan.page), [8,9]);
    if (paper.id === 'summer-b') assert.deepEqual(questions[6].original.map(scan => scan.page), [8,10]);
  }
});

test('2024 and 2025 keep the distinct forms, shared sittings and original pages', () => {
  const years = [
    {year: 2025, variants: ['spring-a-reform', 'spring-b-reform'], questions: 52},
    {year: 2024, variants: ['summer-a-reform', 'summer-b-reform'], questions: 54}
  ];
  for (const {year, variants, questions} of years) {
    const papers = catalog.papers.filter(p => p.year === year);
    const ids = ['spring-a','spring-b','summer-a','summer-b', ...variants];
    assert.deepEqual(papers.map(p => p.id).sort(), ids.sort());
    let count = 0;
    for (const paper of papers) {
      const entries = read(`content/exams/${year}/${paper.id}.json`);
      const shared = year === 2025 && paper.id.startsWith('summer');
      assert.deepEqual(paper.codes, shared ? [90624, 97162] : [paper.id.endsWith('-reform') ? 97162 : 90624]);
      assert.deepEqual(entries.map(q => q.number), Array.from({length: shared ? 8 : 9}, (_, i) => i + 1));
      for (const q of entries) {
        assert.ok(q.original?.length && q.solution?.trim());
        if (paper.solutionSource) assert.ok(Number.isInteger(q.keyPage) && q.keyPage > 0);
      }
      count += entries.length;
    }
    assert.equal(count, questions);
  }
  const q = read('content/exams/2024/spring-a.json')[1];
  assert.deepEqual(q.original.map(scan => scan.page), [3, 4]);
});

for (const [paper, counts, year = 2025] of [
  ['summer-a', [[5, 5], [6, 5], [7, 4], [8, 5]]],
  ['summer-b', [[1, 5], [2, 5], [3, 4], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5]]],
  ['spring-a-reform', [[1, 5], [2, 5], [3, 5], [4, 4], [5, 5], [6, 4], [7, 5], [8, 5], [9, 5]]],
  ['spring-b-reform', [[1, 5], [2, 4], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5]]],
  ['summer-a', [[5, 3], [6, 5], [7, 4], [8, 4]], 2022],
  ['summer-b', [[1, 3], [2, 3], [3, 3], [4, 4], [5, 4], [6, 4], [7, 3], [8, 4]], 2022],
  ['spring-a', [[1, 3], [2, 4], [3, 5], [4, 3], [5, 4], [6, 3], [7, 4], [8, 3]], 2022],
  ['spring-b', [[1, 5], [2, 5], [3, 4], [4, 5], [5, 3], [6, 3], [7, 4], [8, 3]], 2022],
  ['spring-a', [[1, 3], [2, 4], [3, 3], [4, 3], [5, 3], [6, 4], [7, 3], [8, 5]], 2026],
  ['spring-b', [[1, 3], [2, 4], [3, 3], [4, 4], [5, 4], [6, 3], [7, 3], [8, 5]], 2026],
  ['summer-a', [[1, 5], [2, 4], [3, 3], [4, 4], [5, 4], [6, 3], [7, 3], [8, 6]], 2026],
  ['summer-b', [[1, 4], [2, 4], [3, 3], [4, 4], [5, 4], [6, 4], [7, 4], [8, 5]], 2026],
]) {
  test(`${year} ${paper} repeats each boxed answer after its part`, () => {
    const questions = read(`content/exams/${year}/${paper}.json`);
    for (const [number, count] of counts) {
      const {solution} = questions.find(q => q.number === number);
      const [overview, ...parts] = solution.split('<details class="worked-part">');
      const answers = [...overview.matchAll(/<strong>(<span class="worked-answer-text">.*?)<\/strong>/g)];
      assert.equal(answers.length, count);
      assert.equal(parts.length, count);
      parts.forEach((part, index) => {
        const result = part.split('<div class="worked-result">')[1];
        assert.ok(result?.includes(answers[index][1]), 'question ' + number + ', part ' + (index + 1));
      });
    }
  });
}

test('the 2025 network-loss example uses network voltage for the lines and nameplate voltage for the transformer', () => {
  const {solution} = read('content/exams/2025/summer-a.json').find(q => q.number === 7);
  const [intro, power, fault] = solution.split('<details class="worked-part">');
  assert.match(intro, /מתח הרשת[^]*20[^]*לוחית השנאי[^]*22/);
  assert.doesNotMatch(solution, /31\.30|177\.04|174\.01|22 ק״ו/);
  const U = 20000, current = 10e6 / (Math.sqrt(3) * U);
  const capacitance = (0.01 * 15 + 0.2 * 30) * 1e-6;
  const charging = U / Math.sqrt(3) * 2 * Math.PI * 50 * capacitance;
  const P = 3 * 8 + 3 * current ** 2 * 0.15 * 45 / 1e6;
  const Q = 3 * 6 + (3 * current ** 2 * 0.4 * 15 - Math.sqrt(3) * charging * U) / 1e6;
  for (const value of [current.toFixed(6), charging.toFixed(6), P.toFixed(4), Q.toFixed(6), Math.hypot(P, Q).toFixed(2)]) {
    assert.ok(power.includes(value), value);
  }
  assert.ok(fault.includes('\\frac{15\\cdot22^2}{100\\cdot45}'));
});

test('summer A 2025 Q7 distinguishes the total fault current from the residual measured by CTΣ', () => {
  const {solution} = read('content/exams/2025/summer-a.json').find(q => q.number === 7);
  const [, , fault, residual, phases] = solution.split('<details class="worked-part">');
  const U = 20000 / Math.sqrt(3), X = 15 * 22 ** 2 / (100 * 45);
  const capacitive = 3 * U * (0.01 * 15 + 0.2 * 30) * 1e-6 * 2 * Math.PI * 50;
  const currents = [150, Math.sqrt(150 ** 2 - capacitive ** 2)].map(near => {
    const grounding = Math.sqrt((U / near) ** 2 - X ** 2);
    const far = U / Math.hypot(grounding + 0.15 * 14, X);
    assert.ok(fault.includes('R_N\\approx' + grounding.toFixed(6)));
    assert.ok(fault.includes('|I_R|\\approx' + far.toFixed(6)));
    assert.ok(fault.includes('|I_f|\\approx' + Math.hypot(far, capacitive).toFixed(2)));
    return far;
  });
  const primary = currents[0], ratio = 200 / 5;
  assert.ok(residual.includes('I_2\\approx\\frac{' + primary.toFixed(6) + '}{40}\\approx' + (primary / ratio).toFixed(2)));
  assert.match(phases, /בקצר טהור בין L3 ל־L1[^]*−Iₖ \+ 0 \+ Iₖ = 0/);
});

test('summer A 2025 Q8 uses the booklet point formula at both points without rounding the intermediate angles', () => {
  const {solution} = read('content/exams/2025/summer-a.json').find(q => q.number === 8);
  const [, , center, corner] = solution.split('<details class="worked-part">');
  assert.ok(center.includes('\\eta_E=\\frac{\\phi}{P}'));
  assert.ok(center.includes('I_{\\alpha\\mathrm{o}}=\\frac{\\phi}{\\omega}'));
  const flux = 150 * 400, intensity = 4 * flux / (2 * Math.PI);
  assert.ok(center.includes(intensity.toFixed(2)));
  assert.doesNotMatch(center, /4\\cdot9549\.30/);
  for (const [part, point, offsets] of [[center, 'A', [22.5, 7.5, 7.5]], [corner, 'B', [15, Math.hypot(15, 15), Math.hypot(15, 30)]]]) {
    assert.match(part, /פברואר 2026, עמ׳ 19/);
    assert.ok(part.includes('E_P=\\frac{I_\\alpha\\cdot(\\cos\\alpha)^3}{h^2}'));
    let total = 0;
    for (const r of offsets) {
      const angle = Math.atan(r / 8), illuminance = intensity * Math.cos(angle) ** 3 / 8 ** 2;
      total += illuminance;
      assert.ok(part.includes((angle * 180 / Math.PI).toFixed(3)));
      assert.ok(part.includes(illuminance.toFixed(3) + '\\ \\mathrm{lx}'));
    }
    assert.ok(part.includes('E_' + point + '\\approx' + total.toFixed(2) + '\\ \\mathrm{lx}'));
  }
});

test('summer A 2025 Q8 distinguishes the common contactor from each local two-pole breaker', () => {
  const {solution} = read('content/exams/2025/summer-a.json').find(q => q.number === 8);
  const [, protection, , , isolator, control] = solution.split('<details class="worked-part">');
  assert.match(protection, /לא תעלה על [^]*5\sΩ[^]*תקנה 49 בעמ׳ 141 ותקנה 42/);
  assert.match(protection, /תקנה 68\(4\)[^]*תקנות 69–71/);
  assert.match(isolator, /תקנה 31\(א\)–\(ג\)[^]*מא״ז דו־קוטבי QF[^]*08-100/);
  assert.match(isolator, /מוליך ההגנה PE נשאר רציף/);
  const [, branch, contacts] = control.split('<svg');
  for (const [mode, outputs] of [['day', 0], ['night', 2], ['off', 1]]) {
    const state = branch.split('data-layer="' + mode + '"')[1].split('</g>')[0];
    // At night a local disconnect removes lamp voltage while the contactor coil remains energized.
    assert.equal(state.match(/>230 V</g)?.length ?? 0, outputs);
    assert.equal(state.includes('>כבוי<'), mode !== 'night');
  }
  assert.deepEqual(contacts.match(/>K\.\d</g), ['>K.1<', '>K.2<', '>K.3<']);
  assert.equal(contacts.match(/>QF</g).length, 3);
});

test('summer B 2025 Q1 uses only the applicable soil correction and rejects the borderline cable before rounding', () => {
  const {solution} = read('content/exams/2025/summer-b.json').find(q => q.number === 1);
  const [answers, feeder, farm, protection] = solution.split('<details class="worked-part">');
  const load = 65000 / (Math.sqrt(3) * 400), setting = 100;
  const small = 134 * .70, large = 166 * .70;
  assert.equal(load.toFixed(1), small.toFixed(1));
  assert.ok(small < load && load <= setting && setting <= large);
  assert.match(feeder, /טבלה 3[^]*הערה \(4\) בעמ׳ 400[^]*שיטה ל׳/);
  assert.doesNotMatch(feeder, /0\.77|0\.70\\cdot1\.10/);
  for (const [section, current] of [[50, small], [70, large]]) {
    assert.ok(feeder.includes("I'_{z," + section + '}=' + current.toFixed(2)));
  }
  assert.ok(feeder.includes((load - small).toFixed(4)));
  assert.ok(feeder.includes((setting / .70).toFixed(2)));
  assert.ok(feeder.includes((1.3 * setting) + '\\le' + (1.45 * large).toFixed(2)));
  assert.match(answers, /4×70\smm²/);
  assert.match(farm, /20 באפריל 2025[^]*7\(א\)[^]*300\smA[^]*30\smA[^]*100\smA/);
  assert.match(farm, /תקנה 3\(ב\)[^]*עמ׳ 409/);
  assert.equal(protection.match(/<tr><td>[1-5]<\/td>/g).length, 5);
  assert.match(protection, /TN-S[^]*TN-C-S[^]*הארקת יסוד[^]*TN-C-S/);
});

test('summer B 2025 Q1 separates balanced voltage drop, measured fault loop and conditional three-phase maximum', () => {
  const {solution} = read('content/exams/2025/summer-b.json').find(q => q.number === 1);
  const [, feeder, , , barn, fault] = solution.split('<details class="worked-part">');
  for (const part of [feeder, barn]) {
    assert.match(part, /פברואר 2026, עמ׳ 20/);
    assert.ok(part.includes('I_{\\max}=\\frac{P_{\\max}}{\\sqrt3\\cdot U_n\\cdot\\cos\\varphi}=\\frac{S_{\\max}}{\\sqrt3\\cdot U_n}'));
  }
  const r = 150 / (57 * 6), current = 12000 / (Math.sqrt(3) * 400);
  const drop = Math.sqrt(3) * current * r * Math.cos(Math.PI / 6);
  assert.ok(barn.includes('R_L\\cdot\\cos\\varphi+X_L\\cdot\\sin\\varphi'));
  assert.ok(barn.includes(drop.toFixed(6)) && barn.includes((drop / 400 * 100).toFixed(2)));
  const angle = 17 * Math.PI / 180, real = 1.7 * Math.cos(angle), imag = 1.7 * Math.sin(angle);
  const [loop, max] = fault.split('מתי מתקבלת תשובה של כ־120 אמפר?');
  assert.ok(loop.includes('I_{K1ph(L-GND)}=\\frac{U_{ph}}{Z_L+Z_E}'));
  assert.ok(max.includes('I_{k\\max}=\\frac{1.1\\cdot U_n}{\\sqrt3\\cdot Z_k}'));
  assert.match(max, /הנחה נוספת/);
  for (const [part, conductors, factor] of [[loop, 2, 1], [max, 1, 1.1]]) {
    const magnitude = Math.hypot(real + conductors * r, imag);
    const amps = factor * 400 / (Math.sqrt(3) * magnitude);
    const degrees = Math.atan2(imag, real + conductors * r) * 180 / Math.PI;
    assert.ok(part.includes(magnitude.toFixed(5) + '\\angle' + degrees.toFixed(2)));
    assert.ok(part.includes(amps.toFixed(2) + '\\angle(-' + degrees.toFixed(2)));
  }
});

test('all questions are reachable by exam, primary topic and secondary subpart', async () => {
  const topicsIndex = await examPage(['topics']);
  const years = await examPage(['papers']);
  for (const p of catalog.papers) {
    const path = [String(p.year), p.id];
    const questions = read(`content/exams/${p.year}/${p.id}.json`);
    const listing = await examPage(path);
    assert.ok(years.html.includes('#/exams/' + path.join('/')));
    for (const q of questions) {
      const label = path.join('/') + '/' + q.number;
      assert.ok(q.title && (q.prompt || q.original?.length) && q.solution, label);
      if (p.scanOnly) {
        assert.equal(q.page,undefined);
        assert.deepEqual(q.original.map(s=>s.page),[undefined]);
        assert.equal(p.source,`https://asafkiri.github.io/english/content/exams/${p.year}/originals/${p.id}/q${q.number}-original.webp`);
      } else assert.ok(Number.isInteger(q.page) && q.page >= 2, label);
      assert.ok(q.also.every(extra => typeof extra.parts === 'string' && extra.parts.trim()), label);
      const topics = [q.topic, ...q.also.map(extra => extra.topic)];
      assert.equal(new Set(topics).size, topics.length, label);
      assert.ok(listing.html.includes(`href="#/exams/${label}"`));
      const direct = await examPage([...path, String(q.number)]);
      if (p.scanOnly) {
        assert.ok(direct.html.includes(p.source));
        assert.doesNotMatch(direct.html,/undefined|#page=/);
      } else assert.ok(direct.html.includes(`#page=${q.page}`), label);
      assert.match(direct.html, /<details class="card bank-answer">/);
      if (q.original) {
        const beforeAnswer = direct.html.split('<details class="card bank-answer">')[0];
        assert.ok(!beforeAnswer.includes(q.solution), label);
        if (q.prompt) {
          assert.ok(!beforeAnswer.includes(q.prompt) && direct.html.includes(q.prompt), label);
        }
        assert.equal(q.original[0].page, q.page, label);
        if (!p.scanOnly) assert.ok(q.original.every((scan, i) => Number.isInteger(scan.page) && (i === 0 || scan.page > q.original[i - 1].page)), label);
        if (p.continuations) assert.deepEqual(q.original.slice(1).map(scan => scan.page), p.continuations[q.number] || [], label);
        const renderedSources = Array.from(beforeAnswer.matchAll(/<img src="([^"]+)"/g), match => match[1]);
        const expected = p.scanOnly ? [p.source.split('/english/')[1]] : q.original.map(scan => `content/exams/${p.year}/originals/${p.id}/q${q.number}-p${scan.page}.webp`);
        assert.deepEqual(renderedSources, expected, label);
        for (const [i, path] of expected.entries()) {
          const bytes = readFileSync(new URL(path, root));
          assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', path);
          assert.equal(bytes.toString('ascii', 12, 16), 'VP8L', path);
          const dimensions = bytes.readUInt32LE(21);
          assert.equal((dimensions & 0x3fff) + 1, q.original[i].width, path);
          assert.equal(((dimensions >>> 14) & 0x3fff) + 1, q.original[i].height, path);
        }
      } else {
        assert.ok(direct.html.indexOf(q.prompt) < direct.html.indexOf('<details'), label);
      }
      // Removing only the optional concept annotations must restore the
      // complete original solution verbatim, in its original position.
      const plain=direct.html.replaceAll('<i class="concept-slot"></i>', '')
        // Strip the nested self-check before matching its outer disclosure.
        .replace(/<details class="concept-check">[\s\S]*?<\/details>/g,'')
        .replace(/<details class="concept-help">[\s\S]*?<\/details>/g,'');
      assert.ok(plain.indexOf(q.solution) > plain.indexOf('<details'), label);
      for (const topic of topics) {
        assert.ok(catalog.topics[topic], label + ': ' + topic);
        assert.ok(topicsIndex.html.includes(`href="#/exams/topic/${topic}"`), topic);
        const topicPage = await examPage(['topic',topic]);
        assert.equal(topicPage.back.href, '#/exams/topics');
        const url = `#/exams/topic/${topic}/${label}`;
        assert.ok(topicPage.html.includes(`href="${url}"`), url);
        const page = await examPage(url.slice('#/exams/'.length).split('/'));
        assert.equal(page.back.href, '#/exams/topic/' + topic);
      }
      for (const html of [q.prompt, q.solution].filter(Boolean)) {
        assert.doesNotMatch(html, /<script\b|\son\w+=|javascript:|\p{Cf}/iu, label);
        for (const m of html.matchAll(/<(span|div)\b[^>]*class="tex(?:-block)?"[^>]*>([\s\S]*?)<\/\1>/g)) {
          const formula = m[2].replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
          assert.doesNotThrow(() => katex.renderToString(formula, {throwOnError:true,strict:false}), label + ': ' + formula);
        }
      }
    }
  }
  for (const invalid of [['topic','missing'], ['2026','missing'], ['2026','spring-a','0'], ['topic','toString']]) {
    assert.equal(await examPage(invalid), null);
  }
});

test('complex-number steps keep the selected Casio command between the input and the display', async () => {
  const commands = {rect: 'SHIFT → 2 → 4 → =', polar: 'SHIFT → 2 → 3 → ='};
  const seen = new Set();
  for (const paper of catalog.papers) {
    const path = [String(paper.year), paper.id];
    for (const q of read('content/exams/' + path.join('/') + '.json')) {
      const rows = [...q.solution.matchAll(/<span class="calc-conversion" data-to="(\w+)" dir="ltr"><bdi>([\s\S]*?)<\/bdi><kbd>([^<]+)<\/kbd><bdi>([\s\S]*?)<\/bdi><\/span>/g)];
      assert.equal(rows.length, q.solution.split('class="calc-conversion"').length - 1);
      for (const [,direction,input,keys,output] of rows) {
        assert.equal(keys, commands[direction]);
        for (const line of [input,output]) {
          assert.doesNotMatch(line, /<kbd|SHIFT|ENG|MODE|→/);
          const plain = line.replace(/<span class="phasor">[^<>]*<span class="phase-angle"><span>∠<\/span>[+−-]?[\d.]+°<\/span><\/span>/g,'angle');
          assert.doesNotMatch(plain, /<|∠/, line);
        }
        assert.match(input, /\d/);
        assert.match(output, /\d/);
        seen.add(direction);
      }
      const page = await examPage([...path, String(q.number)]);
      assert.equal(page.html.includes('Casio fx-991ES PLUS'), rows.length > 0);
    }
  }
  assert.deepEqual([...seen].sort(), ['polar','rect']);
});

test('exam solutions omit generic key lists and have content and results for each worked part', () => {
  for (const {year, id} of catalog.papers) {
    for (const {number, solution} of read(`content/exams/${year}/${id}.json`)) {
      const label = `${year}/${id}/${number}`;
      assert.doesNotMatch(solution, /worked-keys|<summary>(?:הגדרות ומקשי מחשבון|מקשי המחשבון|מקשי מחשבון)<\/summary>/, label);
      assert.doesNotMatch(solution, /<summary>[^<]*<\/summary>\s*<\/details>/, label);
      const [overview, ...parts] = solution.split('<details class="worked-part">');
      assert.match(overview, /class="worked-final"/, label);
      assert.ok(parts.length > 0, label);
      for (const part of parts) {
        assert.match(part, /class="worked-result"/, label);
      }
    }
  }
});
