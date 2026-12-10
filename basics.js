/* Divisland — basic-skill questions for each AMC 8 book chapter (2026-12-02).
 *
 * Not contest problems: short questions that practise the rules and formulas the chapter is built on.
 * Every armory round = one skill: a rule card (the formula) + 3 quick questions, easy → a bit harder.
 * Numbers are random each time but kept small (2026-12-09: times-table sized, squares only up to 12 × 12),
 * so a question takes seconds of thinking, not long arithmetic. Every wrong option is a common mistake and carries a hint.
 * Shape matches questions.js problems, so the game engine is unchanged:
 *   { id, quiz: true, title, stem (the rule), steps: [{ prompt, options: {A,B,C: {text, hint?}}, correct, takeaway }] }
 * Text is { en, zh }. Fractions use [[a/b]] and powers ^{n}, like the rest of the game.
 */
(() => {
  'use strict';
  const T = (en, zh) => ({ en, zh: zh == null ? en : zh });
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const lcm = (a, b) => a / gcd(a, b) * b;
  const minus = n => (n < 0 ? '−' + Math.abs(n) : String(n));
  const digitSum = n => String(n).split('').reduce((s, d) => s + Number(d), 0);
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const nFactors = n => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c; };
  const isSquare = n => Number.isInteger(Math.sqrt(n));

  // values -------------------------------------------------------------
  const num = n => ({ v: 'n' + n, text: T(minus(n)) });
  function frac(n, d) {                      // reduced fraction value
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d) || 1; n /= g; d /= g;
    const sign = n < 0 ? '−' : '', a = Math.abs(n);
    return { v: 'f' + n + '/' + d, text: T(d === 1 ? sign + a : `${sign}[[${a}/${d}]]`), n, d };
  }
  const word = (en, zh, key) => ({ v: 'w' + (key || en), text: T(en, zh) });
  const pow = (base, e) => (e === 1 ? String(base) : `${base}^{${e}}`);
  function factorText(f) {                     // {2: 3, 3: 2} → 2^{3} × 3^{2}
    return Object.keys(f).map(Number).sort((a, b) => a - b).filter(p => f[p] > 0).map(p => pow(p, f[p])).join(' × ');
  }
  const factorValue = f => Object.keys(f).reduce((v, p) => v * Math.pow(Number(p), f[p]), 1);
  // a wrong option: value + why it is wrong
  const W = (val, en, zh) => ({ val, hint: T(en, zh) });

  // build A/B/C: the right value plus the first two distinct wrong values
  function choices(right, wrongs, fallback) {
    const seen = new Set([right.v]), ws = [];
    for (const w of wrongs) { if (w && w.val && !seen.has(w.val.v) && ws.length < 2) { seen.add(w.val.v); ws.push(w); } }
    for (const w of (fallback || [])) { if (w && w.val && !seen.has(w.val.v) && ws.length < 2) { seen.add(w.val.v); ws.push(w); } }
    if (ws.length < 2) return null;
    const keys = ['A', 'B', 'C'], at = rnd(0, 2), options = {};
    let wi = 0;
    keys.forEach((k, i) => {
      if (i === at) options[k] = { text: right.text };
      else { const w = ws[wi++]; options[k] = { text: w.val.text, hint: w.hint }; }
    });
    return { options, correct: keys[at] };
  }
  // numeric neighbours as a last resort
  const near = (n, en, zh) => [W(num(n + 1), en || 'Close! Check your arithmetic once more.', zh || '很接近！再检查一次计算。'),
    W(num(n - 1), en || 'Close! Check your arithmetic once more.', zh || '很接近！再检查一次计算。'),
    W(num(n + 2), en || 'Check your arithmetic once more.', zh || '再检查一次计算。')];

  // =====================================================================
  // Chapter skills. Each skill: { key, title, rule, q(lv) } and q returns { prompt, right, wrongs, takeaway, fallback? }
  // lv = 0 easy, 1 medium, 2 a bit harder.
  // =====================================================================
  const SKILLS = {};

  // ---------------------------------------------------------------- 1.1 Order of operations & clever computation
  SKILLS['1.1'] = [
    {
      key: 'order', title: T('Order of operations', '运算顺序'),
      rule: T('Rule: parentheses first, then × and ÷, then + and −. Same level? Go left to right.',
        '方法：先算括号，再算 × ÷，最后算 + −。同一级的运算从左往右算。'),
      q(lv) {
        if (lv === 0) {
          const a = rnd(2, 12), b = rnd(2, 6), c = rnd(2, 6), r = a + b * c;
          return { prompt: T(`${a} + ${b} × ${c} = ?`), right: num(r), takeaway: T(`${a} + ${b} × ${c} = ${a} + ${b * c} = ${r}`),
            wrongs: [W(num((a + b) * c), `You added first. Do ${b} × ${c} before adding.`, `你先算了加法。要先算 ${b} × ${c}。`),
              W(num(a * b + c), `It is ${b} × ${c} that gets multiplied, not ${a} × ${b}.`, `要乘的是 ${b} × ${c}，不是 ${a} × ${b}。`)],
            fallback: near(r) };
        }
        if (lv === 1) {
          const b = rnd(2, 5), c = rnd(2, 5), a = b * c + rnd(2, 12), d = rnd(2, 9), r = a - b * c + d;
          return { prompt: T(`${a} − ${b} × ${c} + ${d} = ?`), right: num(r), takeaway: T(`${a} − ${b * c} + ${d} = ${a - b * c} + ${d} = ${r}`),
            wrongs: [W(num(a - (b * c + d)), `− and + are the same level: go left to right. Subtract first, then add ${d}.`, `− 和 + 同级，要从左往右：先减，再加 ${d}。`),
              W(num((a - b) * c + d), `Multiply ${b} × ${c} before subtracting.`, `要先算 ${b} × ${c}，再做减法。`)],
            fallback: near(r) };
        }
        if (Math.random() < 0.5) {
          const b = rnd(2, 5), c = rnd(2, 4), m = rnd(2, 3), a = b * c * m, r = (a / b) * c;
          return { prompt: T(`${a} ÷ ${b} × ${c} = ?`), right: num(r), takeaway: T(`${a} ÷ ${b} = ${a / b}, then × ${c} = ${r}`),
            wrongs: [W(num(m), `÷ and × are the same level: go left to right. Divide by ${b} first.`, `÷ 和 × 同级，要从左往右：先除以 ${b}。`),
              W(num(a * c), `Don't skip the ÷ ${b}.`, `别漏掉 ÷ ${b}。`)],
            fallback: near(r) };
        }
        let a, b, c, d, e, r;
        do { a = rnd(2, 6); b = rnd(2, 6); c = rnd(2, 4); d = rnd(2, 4); e = rnd(2, 3); r = (a + b) * c - d * e; } while (r <= 0);
        return { prompt: T(`(${a} + ${b}) × ${c} − ${d} × ${e} = ?`), right: num(r), takeaway: T(`${a + b} × ${c} − ${d * e} = ${(a + b) * c} − ${d * e} = ${r}`),
          wrongs: [W(num(a + b * c - d * e), 'Parentheses first: add inside them before multiplying.', '先算括号里的加法，再乘。'),
            W(num(((a + b) * c - d) * e), `Do ${d} × ${e} before subtracting.`, `要先算 ${d} × ${e}，再减。`)],
          fallback: near(r) };
      },
    },
    {
      key: 'pairs', title: T('Make 100 or 1000', '凑整：凑成 100 或 1000'),
      rule: T('Rule: look for partners. 25 × 4 = 100, 125 × 8 = 1000, 5 × 2 = 10. Multiply those first.',
        '方法：找“好朋友”先乘：25 × 4 = 100，125 × 8 = 1000，5 × 2 = 10。'),
      q(lv) {
        if (lv === 0) {
          const k = rnd(2, 12), r = 100 * k;
          return { prompt: T(`25 × ${k} × 4 = ?`), right: num(r), takeaway: T(`25 × 4 = 100, so 100 × ${k} = ${r}`, `25 × 4 = 100，所以 100 × ${k} = ${r}`),
            wrongs: [W(num(10 * k), '25 × 4 is 100, not 10.', '25 × 4 = 100，不是 10。'), W(num(1000 * k), '25 × 4 is 100, not 1000.', '25 × 4 = 100，不是 1000。')] };
        }
        if (lv === 1) {
          const k = rnd(2, 9), r = 1000 * k;
          return { prompt: T(`125 × ${k} × 8 = ?`), right: num(r), takeaway: T(`125 × 8 = 1000, so 1000 × ${k} = ${r}`, `125 × 8 = 1000，所以 1000 × ${k} = ${r}`),
            wrongs: [W(num(100 * k), '125 × 8 is 1000, not 100.', '125 × 8 = 1000，不是 100。'), W(num(10000 * k), '125 × 8 is 1000, not 10000.', '125 × 8 = 1000，不是 10000。')] };
        }
        const k = rnd(2, 9), n = 4 * k, r = 25 * n;
        return { prompt: T(`25 × ${n} = ?`), right: num(r), takeaway: T(`${n} = 4 × ${k}, so 25 × 4 × ${k} = 100 × ${k} = ${r}`, `${n} = 4 × ${k}，所以 25 × 4 × ${k} = 100 × ${k} = ${r}`),
          wrongs: [W(num(r * 10), `25 × 4 × ${k} = 100 × ${k}: that is ${r}.`, `25 × 4 × ${k} = 100 × ${k} = ${r}。`),
            W(num(20 * n), '25 is not 20. Split it: 25 × 4 = 100.', '25 不是 20。拆开算：25 × 4 = 100。')] };
      },
    },
    {
      key: 'dist', title: T('Distributive law', '乘法分配律'),
      rule: T('Rule: a × b + a × c = a × (b + c). Pull out the common number.',
        '方法：a × b + a × c = a × (b + c)。把相同的数提出来。'),
      q(lv) {
        if (lv === 0) {
          const a = rnd(11, 25), b = rnd(1, 9), c = 10 - b, r = 10 * a;
          return { prompt: T(`${a} × ${b} + ${a} × ${c} = ?`), right: num(r), takeaway: T(`${a} × (${b} + ${c}) = ${a} × 10 = ${r}`),
            wrongs: [W(num(a * b * c), `Add ${b} + ${c}; don't multiply them.`, `把 ${b} + ${c} 相加，不是相乘。`),
              W(num(a + 10), `It's ${a} × 10, not ${a} + 10.`, `是 ${a} × 10，不是 ${a} + 10。`)], fallback: near(r) };
        }
        if (lv === 1) {
          const a = rnd(2, 9), b = rnd(11, 89), c = 100 - b, r = 100 * a;
          return { prompt: T(`${a} × ${b} + ${a} × ${c} = ?`), right: num(r), takeaway: T(`${a} × (${b} + ${c}) = ${a} × 100 = ${r}`),
            wrongs: [W(num(10 * a), `${b} + ${c} = 100, so it is ${a} × 100.`, `${b} + ${c} = 100，所以是 ${a} × 100。`),
              W(num(100 * a + a), `${b} + ${c} is exactly 100.`, `${b} + ${c} 正好等于 100。`)] };
        }
        const a = rnd(11, 30), r = 100 * a;
        return { prompt: T(`${a} × 99 + ${a} = ?`), right: num(r), takeaway: T(`${a} × 99 + ${a} × 1 = ${a} × 100 = ${r}`),
          wrongs: [W(num(99 * a), `Don't forget the + ${a}: it is one more ${a}.`, `别忘了 + ${a}：再加一个 ${a}。`),
            W(num(101 * a), `${a} = ${a} × 1, and 99 + 1 = 100.`, `${a} = ${a} × 1，99 + 1 = 100。`)] };
      },
    },
    {
      key: 'near100', title: T('Numbers near 100', '接近 100 的数'),
      rule: T('Rule: 99 × n = 100 × n − n, and 101 × n = 100 × n + n.',
        '方法：99 × n = 100 × n − n，101 × n = 100 × n + n。'),
      q(lv) {
        if (lv === 0) {
          const n = rnd(2, 9), r = 99 * n;
          return { prompt: T(`99 × ${n} = ?`), right: num(r), takeaway: T(`100 × ${n} − ${n} = ${100 * n} − ${n} = ${r}`),
            wrongs: [W(num(100 * n), `99 is 1 less than 100, so take away one ${n}.`, `99 比 100 少 1，所以要减去一个 ${n}。`),
              W(num(101 * n), `99 is LESS than 100: subtract ${n}, don't add.`, `99 比 100 小：要减 ${n}，不是加。`)] };
        }
        if (lv === 1) {
          const n = rnd(11, 25), r = 101 * n;
          return { prompt: T(`101 × ${n} = ?`), right: num(r), takeaway: T(`100 × ${n} + ${n} = ${100 * n} + ${n} = ${r}`),
            wrongs: [W(num(100 * n + 1), `101 × ${n} = 100 × ${n} + ${n}, not + 1.`, `101 × ${n} = 100 × ${n} + ${n}，不是 + 1。`),
              W(num(99 * n), '101 is MORE than 100: add, don\'t subtract.', '101 比 100 大：要加，不是减。')] };
        }
        const n = rnd(2, 9), r = 98 * n;
        return { prompt: T(`98 × ${n} = ?`), right: num(r), takeaway: T(`100 × ${n} − 2 × ${n} = ${100 * n} − ${2 * n} = ${r}`),
          wrongs: [W(num(100 * n - 2), `98 is 2 less than 100, so subtract 2 × ${n}, not just 2.`, `98 比 100 少 2，要减 2 × ${n}，不是只减 2。`),
            W(num(99 * n), `98 = 100 − 2, so take away two ${n}s.`, `98 = 100 − 2，所以要减去两个 ${n}。`)] };
      },
    },
    {
      key: 'gauss', title: T('Adding 1 to n', '1 加到 n'),
      rule: T('Rule: 1 + 2 + … + n = n × (n + 1) ÷ 2. Pair the first and last numbers.',
        '方法：1 + 2 + … + n = n × (n + 1) ÷ 2。首尾配对相加。'),
      q(lv) {
        if (lv < 2) {
          const n = lv === 0 ? rnd(4, 12) : pick([14, 16, 20, 24]), r = n * (n + 1) / 2;
          return { prompt: T(`1 + 2 + 3 + … + ${n} = ?`), right: num(r), takeaway: T(`${n} × ${n + 1} ÷ 2 = ${r}`),
            wrongs: [W(num(n * (n + 1)), 'Each pair is counted twice: divide by 2.', '每一对算了两次：要除以 2。'),
              W(num(n * n / 2 | 0), `It's ${n} × (${n} + 1) ÷ 2, not ${n} × ${n} ÷ 2.`, `是 ${n} × (${n} + 1) ÷ 2，不是 ${n} × ${n} ÷ 2。`)], fallback: near(r) };
        }
        const n = rnd(4, 10), r = n * (n + 1);
        return { prompt: T(`2 + 4 + 6 + … + ${2 * n} = ?`), right: num(r), takeaway: T(`2 × (1 + 2 + … + ${n}) = 2 × ${n * (n + 1) / 2} = ${r}`),
          wrongs: [W(num(n * (n + 1) / 2), 'Every number is doubled, so double the sum 1 + … + n.', '每个数都翻倍了，所以 1 + … + n 的和也要翻倍。'),
            W(num(2 * n * (2 * n + 1) / 2), `Only the even numbers are added, not all numbers up to ${2 * n}.`, `只加偶数，不是 1 到 ${2 * n} 的所有数。`)], fallback: near(r) };
      },
    },
    {
      key: 'signs', title: T('Plus-minus pairs', '加减配对'),
      rule: T('Rule: group the numbers in pairs. In 1 − 2 + 3 − 4 + …, every pair (1 − 2), (3 − 4), … equals −1.',
        '方法：两个两个配对。1 − 2 + 3 − 4 + … 中，每一对 (1 − 2)、(3 − 4)… 都等于 −1。'),
      q(lv) {
        if (lv < 2) {
          const n = lv === 0 ? pick([4, 6, 8, 10, 12, 14]) : pick([20, 30, 40, 50]), r = -n / 2;
          return { prompt: T(`1 − 2 + 3 − 4 + … + ${n - 1} − ${n} = ?`), right: num(r), takeaway: T(`${n / 2} pairs, each −1: ${minus(r)}`, `${n / 2} 对，每对 −1：${minus(r)}`),
            wrongs: [W(num(n / 2), 'Each pair like 1 − 2 is NEGATIVE one.', '像 1 − 2 这样的每一对都是负 1。'),
              W(num(-1), `There are ${n / 2} pairs, not just one.`, `一共有 ${n / 2} 对，不是只有一对。`)] };
        }
        const n = pick([20, 30, 40]), r = n / 2;
        return { prompt: T(`${n} − ${n - 1} + ${n - 2} − ${n - 3} + … + 2 − 1 = ?`), right: num(r), takeaway: T(`${n / 2} pairs, each +1: ${r}`, `${n / 2} 对，每对 +1：${r}`),
          wrongs: [W(num(-r), `Each pair like ${n} − ${n - 1} is +1.`, `像 ${n} − ${n - 1} 这样的每一对都是 +1。`),
            W(num(n), `There are ${n / 2} pairs, each worth 1.`, `一共 ${n / 2} 对，每对是 1。`)] };
      },
    },
  ];

  // ---------------------------------------------------------------- 1.2 Fractions & decimals
  const DEN = [2, 3, 4, 5, 6, 8, 10], DEN_SMALL = [2, 3, 4, 5, 6];
  const topFor = d => { let p; do { p = rnd(1, d - 1); } while (gcd(p, d) !== 1); return p; };   // fractions in questions are in lowest terms
  SKILLS['1.2'] = [
    {
      key: 'add', title: T('Adding and subtracting fractions', '分数加减'),
      rule: T('Rule: make the bottoms (denominators) the same first, then add or subtract the tops. Simplify at the end.',
        '方法：先通分（让分母相同），再把分子相加减，最后约分。'),
      q(lv) {
        let a, b, p, q2, sub = lv === 2;
        if (lv === 0) [a, b] = pick([[2, 4], [2, 3], [3, 6], [2, 6], [4, 8], [2, 8], [2, 5], [5, 10], [2, 10], [3, 9]]).sort(() => Math.random() - 0.5);   // one bottom divides the other, or both tiny
        else do { a = pick(DEN_SMALL); b = pick(DEN_SMALL); } while (a === b);
        p = lv === 0 ? 1 : topFor(a); q2 = lv === 0 ? 1 : topFor(b);
        if (sub && p / a < q2 / b) { [a, b] = [b, a]; [p, q2] = [q2, p]; }
        if (sub && p * b === q2 * a) { p = a - 1 > 0 ? p : p; }
        const op = sub ? '−' : '+', top = sub ? p * b - q2 * a : p * b + q2 * a, right = frac(top, a * b);
        if (sub && top <= 0) return SKILLS['1.2'][0].q(1);
        return { prompt: T(`[[${p}/${a}]] ${op} [[${q2}/${b}]] = ?`), right,
          takeaway: T(`Common bottom ${lcm(a, b)}: ${right.text.en}`, `通分到 ${lcm(a, b)}：${right.text.en}`),
          wrongs: [W(frac(sub ? p - q2 : p + q2, sub ? Math.abs(a - b) || 1 : a + b), 'You added the tops and the bottoms. Make the bottoms the same first.', '你把分子分母分别相加减了。要先通分。'),
            W(frac(sub ? p - q2 : p + q2, a * b), 'When you change the bottom, change the top too.', '分母变了，分子也要跟着变。')],
          fallback: [W(frac(top + a * b, a * b), 'Check the tops after making the bottoms the same.', '通分后再检查一下分子。')] };
      },
    },
    {
      key: 'mul', title: T('Multiplying fractions', '分数乘法'),
      rule: T('Rule: top × top and bottom × bottom. Cancel common factors first to keep numbers small.',
        '方法：分子乘分子，分母乘分母。先约分，数字更小更好算。'),
      q(lv) {
        let p, a, q2, b;
        if (lv === 2) {          // fractions in lowest terms that still cancel across, like [[3/4]] × [[8/9]]
          do { a = rnd(3, 9); b = rnd(3, 9); p = rnd(2, a - 1); q2 = rnd(2, b - 1); }
          while (gcd(p, a) !== 1 || gcd(q2, b) !== 1 || (gcd(p, b) === 1 && gcd(q2, a) === 1));
        }
        else { a = pick(DEN.slice(0, 5)); b = pick(DEN.slice(0, 5)); p = topFor(a); q2 = topFor(b); }
        const right = frac(p * q2, a * b);
        return { prompt: T(`[[${p}/${a}]] × [[${q2}/${b}]] = ?`), right, takeaway: T(`(${p} × ${q2}) / (${a} × ${b}) = ${right.text.en}`),
          wrongs: [W(frac(p * b, a * q2), 'That is dividing. For ×, multiply straight across: top × top, bottom × bottom.', '那是除法。乘法是分子乘分子、分母乘分母。'),
            W(frac(p + q2, a + b), 'Multiply the tops and the bottoms; don\'t add them.', '分子、分母要相乘，不是相加。')],
          fallback: [W(frac(p * q2 + 1, a * b), 'Check top × top again.', '再检查一下分子乘分子。')] };
      },
    },
    {
      key: 'div', title: T('Dividing by a fraction', '除以分数'),
      rule: T('Rule: dividing by a fraction = multiplying by its flip. ÷ [[2/3]] is the same as × [[3/2]].',
        '方法：除以一个分数，等于乘它的倒数。÷ [[2/3]] 就是 × [[3/2]]。'),
      q(lv) {
        if (lv === 0) {
          const n = rnd(2, 9), d = rnd(2, 5), right = num(n * d);
          return { prompt: T(`${n} ÷ [[1/${d}]] = ?`), right, takeaway: T(`${n} × ${d} = ${n * d}`),
            wrongs: [W(frac(n, d), `÷ [[1/${d}]] means × ${d}, so the answer gets bigger.`, `÷ [[1/${d}]] 就是 × ${d}，答案会变大。`),
              W(frac(1, n * d), 'Flip only the fraction you divide by, not the answer.', '只把除数倒过来，不要把答案倒过来。')] };
        }
        const a = pick(DEN.slice(0, 5)), p = topFor(a), b = pick(DEN.slice(0, 5)), q2 = topFor(b);
        const right = frac(p * b, a * q2);
        return { prompt: T(`[[${p}/${a}]] ÷ [[${q2}/${b}]] = ?`), right, takeaway: T(`[[${p}/${a}]] × [[${b}/${q2}]] = ${right.text.en}`),
          wrongs: [W(frac(p * q2, a * b), 'Flip the second fraction before multiplying.', '先把第二个分数倒过来，再相乘。'),
            W(frac(a * q2, p * b), 'Flip the SECOND fraction, not the first.', '要倒过来的是第二个分数，不是第一个。')],
          fallback: [W(frac(p * b + 1, a * q2), 'Check top × top again.', '再检查一下分子相乘。')] };
      },
    },
    {
      key: 'of', title: T('A fraction of a number', '求一个数的几分之几'),
      rule: T('Rule: [[3/4]] of 20 = 20 ÷ 4 × 3. Divide by the bottom, then multiply by the top.',
        '方法：20 的 [[3/4]] = 20 ÷ 4 × 3。先除以分母，再乘分子。'),
      q(lv) {
        const d = pick([3, 4, 5, 6, 8]), k = rnd(2, 6), N = d * k;
        if (lv === 0) return { prompt: T(`What is [[1/${d}]] of ${N}?`, `${N} 的 [[1/${d}]] 是多少？`), right: num(k), takeaway: T(`${N} ÷ ${d} = ${k}`),
          wrongs: [W(num(N * d), `"Of" with [[1/${d}]] makes it smaller: divide by ${d}.`, `求几分之一会变小：要除以 ${d}。`), W(num(N - d), `Divide by ${d}; don't subtract.`, `是除以 ${d}，不是减去 ${d}。`)] };
        let p; do { p = rnd(2, d - 1); } while (gcd(p, d) !== 1);   // keep the fraction in lowest terms
        if (lv === 1) return { prompt: T(`What is [[${p}/${d}]] of ${N}?`, `${N} 的 [[${p}/${d}]] 是多少？`), right: num(k * p), takeaway: T(`${N} ÷ ${d} × ${p} = ${k} × ${p} = ${k * p}`),
          wrongs: [W(num(k), `That's [[1/${d}]]. Now multiply by ${p}.`, `那只是 [[1/${d}]]，还要乘 ${p}。`), W(num(N * p), `Divide by ${d} too.`, `还要除以 ${d}。`)] };
        const M = k * p;
        return { prompt: T(`[[${p}/${d}]] of a number is ${M}. What is the number?`, `一个数的 [[${p}/${d}]] 是 ${M}。这个数是多少？`), right: num(N),
          takeaway: T(`${M} ÷ ${p} × ${d} = ${k} × ${d} = ${N}`),
          wrongs: [W(frac(M * p, d), `${M} is the part. Go backwards: ÷ ${p} × ${d}.`, `${M} 是部分，要倒着算：÷ ${p} × ${d}。`), W(num(k), `${M} ÷ ${p} = ${k} is one piece. There are ${d} pieces.`, `${M} ÷ ${p} = ${k} 只是一份，一共有 ${d} 份。`)] };
      },
    },
    {
      key: 'dec', title: T('Decimals, fractions and percents', '小数、分数和百分数'),
      rule: T('Rule: know these by heart: 0.5 = [[1/2]], 0.25 = [[1/4]], 0.2 = [[1/5]], 0.125 = [[1/8]]. Percent means ÷ 100.',
        '方法：记住：0.5 = [[1/2]]，0.25 = [[1/4]]，0.2 = [[1/5]]，0.125 = [[1/8]]。百分之几就是 ÷ 100。'),
      q(lv) {
        const PAIRS = [['0.25', 1, 4], ['0.75', 3, 4], ['0.2', 1, 5], ['0.4', 2, 5], ['0.6', 3, 5], ['0.8', 4, 5], ['0.125', 1, 8], ['0.375', 3, 8], ['0.625', 5, 8], ['0.05', 1, 20], ['0.35', 7, 20]];
        if (lv === 0) {
          const [d, n, den] = pick(PAIRS.slice(0, 6)), places = d.split('.')[1].length, digits = Number(d.split('.')[1]), ten = Math.pow(10, places);
          const unitEn = ['', 'tenths', 'hundredths', 'thousandths'][places], unitZh = ['', '十分之', '百分之', '千分之'][places];
          return { prompt: T(`Write ${d} as a fraction.`, `把 ${d} 写成分数。`), right: frac(n, den), takeaway: T(`${d} = [[${digits}/${ten}]] = [[${n}/${den}]]`),
            wrongs: [W(frac(1, digits), `${d} means ${digits} ${unitEn} = [[${digits}/${ten}]], not 1 over ${digits}.`, `${d} 是${unitZh}${digits}，即 [[${digits}/${ten}]]，不是 ${digits} 分之一。`),
              W(frac(den, n === den ? 1 : n), 'That fraction is flipped. Smaller than 1 means the top is smaller.', '分数倒过来了。小于 1 的分数，分子比分母小。')],
            fallback: [W(frac(n + 1, den), 'Check: top ÷ bottom should give the decimal.', '检查：分子 ÷ 分母应等于这个小数。')] };
        }
        if (lv === 1) {
          const [d, n, den] = pick([['0.5', 1, 2], ['0.25', 1, 4], ['0.75', 3, 4], ['0.2', 1, 5], ['0.4', 2, 5], ['0.125', 1, 8]]);
          return { prompt: T(`Write [[${n}/${den}]] as a decimal.`, `把 [[${n}/${den}]] 写成小数。`), right: word(d, d), takeaway: T(`${n} ÷ ${den} = ${d}`),
            wrongs: [W(word(`${n}.${den}`, `${n}.${den}`), `[[${n}/${den}]] means ${n} ÷ ${den}, not ${n}.${den}.`, `[[${n}/${den}]] 是 ${n} ÷ ${den}，不是 ${n}.${den}。`),
              W(word(String(den / n).slice(0, 5), String(den / n).slice(0, 5)), 'That is bottom ÷ top. Divide the top by the bottom.', '那是分母 ÷ 分子。应该是分子 ÷ 分母。')],
            fallback: [W(word('0.' + den, '0.' + den), `Divide: ${n} ÷ ${den}.`, `做除法：${n} ÷ ${den}。`)] };
        }
        const pc = pick([10, 20, 25, 50, 75]), base = pick([20, 40, 60, 80, 100, 200]), r = pc * base / 100;
        if (!Number.isInteger(r)) return SKILLS['1.2'][4].q(2);
        return { prompt: T(`What is ${pc}% of ${base}?`, `${base} 的 ${pc}% 是多少？`), right: num(r), takeaway: T(`${base} × ${pc} ÷ 100 = ${r}`),
          wrongs: [W(num(pc * base / 10), `${pc}% = ${pc} ÷ 100, not ÷ 10.`, `${pc}% = ${pc} ÷ 100，不是 ÷ 10。`), W(num(base - pc), `Percent means "per 100": multiply, then ÷ 100.`, `百分数要先乘，再 ÷ 100，不是相减。`)],
          fallback: near(r) };
      },
    },
    {
      key: 'compare', title: T('Comparing fractions', '比较分数大小'),
      rule: T('Rule: to compare [[a/b]] and [[c/d]], cross-multiply: compare a × d with c × b. The bigger product wins.',
        '方法：比较 [[a/b]] 和 [[c/d]]，交叉相乘：比较 a × d 和 c × b，乘积大的那个分数大。'),
      q(lv) {
        let a, b, c, d;
        do {
          if (lv === 0) { b = rnd(3, 7); d = rnd(3, 7); a = b - 1; c = d - 1; }
          else if (lv === 1) { b = rnd(3, 8); d = rnd(3, 8); a = rnd(1, b - 1); c = rnd(1, d - 1); }
          else { b = rnd(5, 10); d = rnd(5, 10); a = b - rnd(2, 3); c = d - rnd(2, 3); }
        } while (b === d || a * d === c * b || gcd(a, b) > 1 || gcd(c, d) > 1);
        const big = a * d > c * b ? [a, b] : [c, d], small = a * d > c * b ? [c, d] : [a, b];
        return { prompt: T(`Which is bigger: [[${a}/${b}]] or [[${c}/${d}]]?`, `哪个大：[[${a}/${b}]] 还是 [[${c}/${d}]]？`), right: frac(big[0], big[1]),
          takeaway: T(`${a} × ${d} = ${a * d} and ${c} × ${b} = ${c * b}, so [[${big[0]}/${big[1]}]] is bigger.`, `${a} × ${d} = ${a * d}，${c} × ${b} = ${c * b}，所以 [[${big[0]}/${big[1]}]] 更大。`),
          wrongs: [W(frac(small[0], small[1]), `Cross-multiply: ${a} × ${d} = ${a * d}, ${c} × ${b} = ${c * b}.`, `交叉相乘：${a} × ${d} = ${a * d}，${c} × ${b} = ${c * b}。`),
            W(word('They are equal', '一样大', 'eq'), `${a * d} ≠ ${c * b}, so they are not equal.`, `${a * d} ≠ ${c * b}，所以不相等。`)] };
      },
    },
  ];

  // ---------------------------------------------------------------- 4.1 Divisibility & prime factors
  function numWithDigitSum(digits, ok) {          // random number with `digits` digits whose digit sum passes ok()
    for (let t = 0; t < 500; t++) {
      let n = rnd(Math.pow(10, digits - 1), Math.pow(10, digits) - 1);
      if (ok(n)) return n;
    }
    return null;
  }
  SKILLS['4.1'] = [
    {
      key: 'div39', title: T('Divisible by 3 and 9', '被 3 和 9 整除'),
      rule: T('Rule: add the digits. If the digit sum is divisible by 3, so is the number. Same for 9.',
        '方法：把各位数字相加。数字和能被 3 整除，这个数就能被 3 整除；9 也一样。'),
      q(lv) {
        if (lv === 2) {
          const known = [rnd(1, 9), rnd(0, 9), rnd(0, 9)], s = known.reduce((x, y) => x + y, 0);
          let dd = (9 - s % 9) % 9; if (dd === 0) return SKILLS['4.1'][0].q(2);
          const shown = `${known[0]}${known[1]}□${known[2]}`, w1 = (dd + 3) % 10, w2 = s % 9;
          return { prompt: T(`Which digit in the box makes ${shown} divisible by 9?`, `方框里填几，${shown} 能被 9 整除？`), right: num(dd),
            takeaway: T(`${known.join(' + ')} = ${s}; ${s} + ${dd} = ${s + dd}, a multiple of 9.`, `${known.join(' + ')} = ${s}；${s} + ${dd} = ${s + dd}，是 9 的倍数。`),
            wrongs: [W(num(w1), `Digit sum would be ${s + w1}: not a multiple of 9.`, `数字和会是 ${s + w1}，不是 9 的倍数。`),
              W(num(w2), `Digit sum would be ${s + w2}: not a multiple of 9.`, `数字和会是 ${s + w2}，不是 9 的倍数。`)],
            fallback: [0, 1, 2, 4, 5, 6, 7, 8, 9].filter(x => x !== dd).map(x => W(num(x), `Digit sum would be ${s + x}: not a multiple of 9.`, `数字和会是 ${s + x}，不是 9 的倍数。`)) };
        }
        const by = lv === 0 ? 3 : 9, dg = 3;
        const good = numWithDigitSum(dg, n => digitSum(n) % by === 0);
        const bad1 = numWithDigitSum(dg, n => digitSum(n) % by !== 0 && (by === 9 ? digitSum(n) % 3 === 0 : true));
        const bad2 = numWithDigitSum(dg, n => n % 10 === by && digitSum(n) % by !== 0);
        return { prompt: T(`Which number is divisible by ${by}?`, `哪个数能被 ${by} 整除？`), right: num(good),
          takeaway: T(`Digit sum of ${good} is ${digitSum(good)}, a multiple of ${by}.`, `${good} 的数字和是 ${digitSum(good)}，是 ${by} 的倍数。`),
          wrongs: [W(num(bad1), `Digit sum is ${digitSum(bad1)}: not a multiple of ${by}.`, `数字和是 ${digitSum(bad1)}，不是 ${by} 的倍数。`),
            W(num(bad2), `Ending in ${by} doesn't matter. Digit sum is ${digitSum(bad2)}.`, `个位是 ${by} 没有用。数字和是 ${digitSum(bad2)}。`)] };
      },
    },
    {
      key: 'div4', title: T('Divisible by 4 and 8', '被 4 和 8 整除'),
      rule: T('Rule: for 4, check only the last two digits. For 8, check the last three digits.',
        '方法：看能否被 4 整除，只看末两位；看能否被 8 整除，只看末三位。'),
      q(lv) {
        const by = lv === 2 ? 8 : 4, tail = by === 4 ? 100 : 1000;
        const head = () => rnd(1, 9) * tail * (lv === 1 ? rnd(1, 9) : 1);
        const good = head() + pick(Array.from({ length: tail / by }, (_, i) => i * by).filter(x => x >= 10 && x < 200));   // small endings: easy to check
        const evenBad = head() + pick(Array.from({ length: tail / 2 }, (_, i) => i * 2).filter(x => x % by !== 0 && x >= 10 && x < 200));
        const endFour = head() + pick(by === 4 ? [14, 34, 54, 74, 94] : [14, 34, 54, 74, 94, 114, 134]);
        const t = n => String(n % tail).padStart(by === 4 ? 2 : 3, '0');
        return { prompt: T(`Which number is divisible by ${by}?`, `哪个数能被 ${by} 整除？`), right: num(good),
          takeaway: T(`Last ${by === 4 ? 'two' : 'three'} digits of ${good}: ${t(good)} = ${by} × ${(good % tail) / by}.`, `${good} 的末${by === 4 ? '两' : '三'}位 ${t(good)} = ${by} × ${(good % tail) / by}。`),
          wrongs: [W(num(evenBad), `It's even, but ${t(evenBad)} is not a multiple of ${by}.`, `它是偶数，但 ${t(evenBad)} 不是 ${by} 的倍数。`),
            W(num(endFour), `Ending in 4 isn't enough: ${t(endFour)} ÷ ${by} is not whole.`, `个位是 4 还不够：${t(endFour)} ÷ ${by} 除不尽。`)] };
      },
    },
    {
      key: 'div6', title: T('Divisible by 6 and 12', '被 6 和 12 整除'),
      rule: T('Rule: 6 = 2 × 3, so the number must be even AND have a digit sum divisible by 3. For 12, check 4 and 3.',
        '方法：6 = 2 × 3，所以要是偶数，而且数字和能被 3 整除。看 12，就检查 4 和 3。'),
      q(lv) {
        const dg = 3, by = lv === 2 ? 12 : 6;
        const good = numWithDigitSum(dg, n => n % by === 0);
        const odd3 = numWithDigitSum(dg, n => n % 2 === 1 && digitSum(n) % 3 === 0);
        const evenNot3 = numWithDigitSum(dg, n => (by === 6 ? n % 2 === 0 : n % 4 === 0) && digitSum(n) % 3 !== 0);
        const even2not4 = numWithDigitSum(dg, n => n % 2 === 0 && n % 4 !== 0 && digitSum(n) % 3 === 0);
        return { prompt: T(`Which number is divisible by ${by}?`, `哪个数能被 ${by} 整除？`), right: num(good),
          takeaway: T(`${good}: ${by === 6 ? 'even' : 'last two digits divisible by 4'}, and digit sum ${digitSum(good)} is a multiple of 3.`, `${good}：${by === 6 ? '是偶数' : '末两位能被 4 整除'}，数字和 ${digitSum(good)} 是 3 的倍数。`),
          wrongs: [by === 6 ? W(num(odd3), 'Its digit sum works, but it is odd, so not divisible by 2.', '数字和可以，但它是奇数，不能被 2 整除。')
            : W(num(even2not4), `Divisible by 6, but its last two digits aren't a multiple of 4.`, '能被 6 整除，但末两位不是 4 的倍数。'),
            W(num(evenNot3), `Digit sum is ${digitSum(evenNot3)}: not a multiple of 3.`, `数字和是 ${digitSum(evenNot3)}，不是 3 的倍数。`)],
          fallback: [W(num(odd3), 'It is odd, so not divisible by 2.', '它是奇数，不能被 2 整除。')] };
      },
    },
    {
      key: 'prime', title: T('Spotting primes', '找质数'),
      rule: T('Rule: a prime has exactly two factors, 1 and itself. To test n, try dividing by 2, 3, 5, 7, … up to √n.',
        '方法：质数只有 1 和它本身两个因数。检验 n 时，用 2、3、5、7…去除，试到 √n 为止。'),
      q(lv) {
        const SETS = [
          { primes: [11, 13, 17, 19, 23, 29, 31], tricks: [[15, '3 × 5'], [21, '3 × 7'], [25, '5 × 5'], [27, '3 × 9'], [33, '3 × 11'], [35, '5 × 7'], [39, '3 × 13']] },
          { primes: [37, 41, 43, 47, 53, 59, 61], tricks: [[49, '7 × 7'], [51, '3 × 17'], [57, '3 × 19'], [45, '5 × 9'], [39, '3 × 13'], [55, '5 × 11'], [63, '7 × 9']] },
          { primes: [67, 71, 73, 79, 83, 89, 97], tricks: [[77, '7 × 11'], [87, '3 × 29'], [91, '7 × 13'], [69, '3 × 23'], [93, '3 × 31'], [81, '9 × 9'], [63, '7 × 9']] },
        ][lv];
        const p = pick(SETS.primes), tr = SETS.tricks.slice().sort(() => Math.random() - 0.5);
        return { prompt: T('Which number is prime?', '哪个数是质数？'), right: num(p),
          takeaway: T(`${p} has no factor between 2 and √${p}, so it is prime.`, `${p} 在 2 到 √${p} 之间没有因数，所以是质数。`),
          wrongs: tr.slice(0, 2).map(([n, f]) => W(num(n), `${n} = ${f}, so it is not prime.`, `${n} = ${f}，不是质数。`)) };
      },
    },
    {
      key: 'pfact', title: T('Prime factorization', '分解质因数'),
      rule: T('Rule: keep dividing by the smallest prime that works (2, 3, 5, 7, …) and write the result with powers.',
        '方法：一直用能整除的最小质数（2、3、5、7…）去除，再用乘方写出结果。'),
      q(lv) {
        let f;
        do {
          f = lv === 0 ? { 2: rnd(1, 3), 3: rnd(0, 2), 5: rnd(0, 1) } : lv === 1 ? { 2: rnd(1, 4), 3: rnd(0, 2), 5: rnd(1, 2) } : { 2: rnd(1, 4), 3: rnd(1, 3), 7: rnd(0, 1), 5: rnd(0, 1) };
        } while (factorValue(f) > (lv === 0 ? 60 : lv === 1 ? 120 : 200) || Object.values(f).filter(e => e > 0).length < 2);
        const N = factorValue(f), right = { v: 'p' + factorText(f), text: T(factorText(f)) };
        const swap = Object.assign({}, f); swap[2] = f[2] + 1;
        const swap2 = Object.assign({}, f); const big = Object.keys(f).map(Number).filter(p => f[p] > 0).pop(); swap2[big] = f[big] + 1; swap2[2] = Math.max(0, f[2] - 1);
        const nonPrime = { v: 'q' + N, text: T(`${N / 4 === Math.floor(N / 4) ? '4 × ' + factorText(Object.assign({}, f, { 2: f[2] - 2 })) : '6 × ' + factorText(Object.assign({}, f, { 2: f[2] - 1, 3: f[3] - 1 }))}`) };
        const nonPrimeOk = (N % 4 === 0 && f[2] >= 2) || (f[2] >= 1 && f[3] >= 1);
        return { prompt: T(`Prime factorization of ${N}?`, `${N} 分解质因数？`), right, takeaway: T(`${N} = ${factorText(f)}`),
          wrongs: [W({ v: 'p' + factorText(swap), text: T(factorText(swap)) }, `That equals ${factorValue(swap)}, not ${N}.`, `那等于 ${factorValue(swap)}，不是 ${N}。`),
            nonPrimeOk ? W(nonPrime, `${N % 4 === 0 && f[2] >= 2 ? 4 : 6} is not prime. Break it down further.`, `${N % 4 === 0 && f[2] >= 2 ? 4 : 6} 不是质数，还要继续分解。`) : null,
            W({ v: 'p' + factorText(swap2), text: T(factorText(swap2)) }, `That equals ${factorValue(swap2)}, not ${N}.`, `那等于 ${factorValue(swap2)}，不是 ${N}。`)] };
      },
    },
    {
      key: 'rem9', title: T('Remainders with digit sums', '用数字和求余数'),
      rule: T('Rule: a number and its digit sum have the same remainder when divided by 9 (or by 3).',
        '方法：一个数除以 9（或 3）的余数，等于它的数字和除以 9（或 3）的余数。'),
      q(lv) {
        const by = lv === 0 ? 3 : 9, dg = lv === 2 ? 4 : 3;
        const N = numWithDigitSum(dg, n => n % by !== 0 && digitSum(n) >= by && n % 10 !== n % by), s = digitSum(N), r = N % by;
        return { prompt: T(`Remainder when ${N} is divided by ${by}?`, `${N} 除以 ${by} 的余数是多少？`), right: num(r),
          takeaway: T(`Digit sum ${s}; ${s} ÷ ${by} leaves ${r}.`, `数字和 ${s}；${s} ÷ ${by} 余 ${r}。`),
          wrongs: [W(num(s), `${s} is the digit sum. Now divide it by ${by}: the remainder is smaller than ${by}.`, `${s} 是数字和，还要再除以 ${by}：余数要比 ${by} 小。`),
            W(num(N % 10), `That's the last digit, which gives the remainder by 10, not ${by}.`, `那是个位数字，是除以 10 的余数，不是除以 ${by}。`)],
          fallback: [W(num((r + 1) % by), `Check: digit sum ${s} ÷ ${by}.`, `检查：数字和 ${s} ÷ ${by}。`), W(num((r + 2) % by), `Check: digit sum ${s} ÷ ${by}.`, `检查：数字和 ${s} ÷ ${by}。`)] };
      },
    },
  ];

  // ---------------------------------------------------------------- 4.2 Common factors & multiples
  function pairWithGcd(lv) {
    const g = lv === 0 ? rnd(2, 5) : lv === 1 ? rnd(2, 8) : rnd(3, 10);
    let m, n;
    do { m = rnd(2, lv === 2 ? 6 : 5); n = rnd(2, lv === 2 ? 6 : 5); } while (m === n || gcd(m, n) !== 1);
    return { a: g * m, b: g * n, g, l: g * m * n };
  }
  const smallCommon = g => { for (let p = 2; p < g; p++) if (g % p === 0) return p; return 1; };
  SKILLS['4.2'] = [
    {
      key: 'gcf', title: T('Greatest common factor (GCF)', '最大公因数'),
      rule: T('Rule: GCF = the biggest number that divides both. Use primes: take the common primes, each with the SMALLER power.',
        '方法：最大公因数 = 能同时整除两个数的最大的数。用质因数：取公共的质因数，指数取较小的。'),
      q(lv) {
        const { a, b, g, l } = pairWithGcd(lv);
        return { prompt: T(`GCF of ${a} and ${b}?`, `${a} 和 ${b} 的最大公因数？`), right: num(g), takeaway: T(`${a} = ${g} × ${a / g}, ${b} = ${g} × ${b / g}: GCF ${g}`, `${a} = ${g} × ${a / g}，${b} = ${g} × ${b / g}：最大公因数 ${g}`),
          wrongs: [W(num(smallCommon(g)), `${smallCommon(g)} divides both, but it isn't the GREATEST common factor.`, `${smallCommon(g)} 是公因数，但不是最大的。`),
            W(num(l), `${l} is the LCM (least common MULTIPLE).`, `${l} 是最小公倍数。`)],
          fallback: [W(num(g * 2), `${g * 2} doesn't divide both numbers.`, `${g * 2} 不能同时整除这两个数。`)] };
      },
    },
    {
      key: 'lcm', title: T('Least common multiple (LCM)', '最小公倍数'),
      rule: T('Rule: LCM = the smallest number both divide into. Use primes: take every prime, each with the LARGER power.',
        '方法：最小公倍数 = 两个数都能整除的最小的数。用质因数：所有质因数都取，指数取较大的。'),
      q(lv) {
        const { a, b, g, l } = pairWithGcd(lv);
        return { prompt: T(`LCM of ${a} and ${b}?`, `${a} 和 ${b} 的最小公倍数？`), right: num(l), takeaway: T(`${a} × ${b} ÷ GCF ${g} = ${l}`, `${a} × ${b} ÷ 最大公因数 ${g} = ${l}`),
          wrongs: [W(num(a * b), `${a} × ${b} is a common multiple, but not the LEAST one.`, `${a} × ${b} 是公倍数，但不是最小的。`),
            W(num(g), `${g} is the GCF (greatest common FACTOR).`, `${g} 是最大公因数。`)],
          fallback: [W(num(l * 2), 'A common multiple, but not the smallest.', '是公倍数，但不是最小的。')] };
      },
    },
    {
      key: 'gl', title: T('GCF × LCM = a × b', '最大公因数 × 最小公倍数 = 两数之积'),
      rule: T('Rule: for two numbers a and b, GCF × LCM = a × b. So LCM = a × b ÷ GCF.',
        '方法：对两个数 a、b，最大公因数 × 最小公倍数 = a × b。所以最小公倍数 = a × b ÷ 最大公因数。'),
      q(lv) {
        let { a, b, g, l } = pairWithGcd(Math.min(lv + 1, 2));
        if (lv === 2) { g = pick([2, 3, 5, 10]); let m, n; do { m = rnd(2, 5); n = rnd(2, 5); } while (m === n || gcd(m, n) !== 1); a = g * m; b = g * n; l = g * m * n; }   // divide by an easy GCF
        if (lv === 2) return { prompt: T(`Two numbers multiply to ${a * b}. Their GCF is ${g}. What is their LCM?`, `两个数的积是 ${a * b}，最大公因数是 ${g}。最小公倍数是多少？`), right: num(l),
          takeaway: T(`${a * b} ÷ ${g} = ${l}`), wrongs: [W(num(a * b * g), `Divide by the GCF; don't multiply.`, `要除以最大公因数，不是乘。`), W(num(a * b / g / g), `Divide by ${g} only once.`, `只除以 ${g} 一次。`)] };
        return { prompt: T(`GCF of ${a} and ${b} is ${g}. What is their LCM?`, `${a} 和 ${b} 的最大公因数是 ${g}，最小公倍数是多少？`), right: num(l),
          takeaway: T(`${a} × ${b} ÷ ${g} = ${a * b} ÷ ${g} = ${l}`),
          wrongs: [W(num(a * b), `${a} × ${b} still needs ÷ ${g}.`, `${a} × ${b} 还要 ÷ ${g}。`), W(num(l / g), `Divide ${a} × ${b} by ${g} once, not twice.`, `${a} × ${b} 只除以 ${g} 一次。`)] };
      },
    },
    {
      key: 'together', title: T('"Together again" means LCM', '“再次同时”用最小公倍数'),
      rule: T('Rule: if two things repeat every a and every b, they happen together again after LCM(a, b).',
        '方法：两件事分别每隔 a、每隔 b 发生一次，下一次同时发生要过最小公倍数 (a, b)。'),
      q(lv) {
        const { a, b, l } = pairWithGcd(lv === 0 ? 0 : 1);
        const story = pick([
          T(`Light A flashes every ${a} seconds, light B every ${b} seconds. They flash together now. In how many seconds will they flash together again?`,
            `A 灯每 ${a} 秒闪一次，B 灯每 ${b} 秒闪一次。现在同时闪，再过多少秒会再次同时闪？`),
          T(`Bus A leaves every ${a} minutes, bus B every ${b} minutes. Both leave now. When do they next leave together (minutes)?`,
            `A 车每 ${a} 分钟发一班，B 车每 ${b} 分钟发一班。现在同时发车，再过几分钟会再次同时发车？`),
        ]);
        return { prompt: story, right: num(l), takeaway: T(`LCM(${a}, ${b}) = ${l}`, `最小公倍数 (${a}, ${b}) = ${l}`),
          wrongs: [W(num(a * b), `${a} × ${b} works, but they meet earlier, at the LEAST common multiple.`, `${a} × ${b} 也行，但它们会更早相遇，要求最小公倍数。`),
            W(num(a + b), 'Adding the times doesn\'t give a common multiple.', '把时间相加得不到公倍数。')], fallback: [W(num(l * 2), 'A common multiple, but not the first one.', '是公倍数，但不是第一次。')] };
      },
    },
    {
      key: 'groups', title: T('"Equal groups" means GCF', '“平均分组”用最大公因数'),
      rule: T('Rule: to split a and b into the most identical groups with nothing left over, use GCF(a, b).',
        '方法：把 a 个和 b 个东西分成尽量多的相同小组，没有剩余，用最大公因数 (a, b)。'),
      q(lv) {
        const { a, b, g, l } = pairWithGcd(lv === 0 ? 0 : 1);
        return { prompt: T(`${a} red and ${b} blue beads go into identical bags, with no beads left over. What is the most bags?`,
          `${a} 颗红珠子和 ${b} 颗蓝珠子装进完全相同的袋子，不能有剩余。最多能装几袋？`), right: num(g),
          takeaway: T(`GCF(${a}, ${b}) = ${g} bags, each with ${a / g} red and ${b / g} blue.`, `最大公因数 (${a}, ${b}) = ${g} 袋，每袋 ${a / g} 颗红、${b / g} 颗蓝。`),
          wrongs: [W(num(l), `${l} is the LCM: you can't make more bags than beads.`, `${l} 是最小公倍数：袋子数不能比珠子还多。`),
            W(num(smallCommon(g)), `${smallCommon(g)} bags work, but you can make more.`, `${smallCommon(g)} 袋可以，但还能分更多袋。`)],
          fallback: [W(num(g + 1), `${g + 1} doesn't divide both ${a} and ${b}.`, `${g + 1} 不能同时整除 ${a} 和 ${b}。`)] };
      },
    },
    {
      key: 'count', title: T('Counting multiples', '数倍数的个数'),
      rule: T('Rule: from 1 to N there are N ÷ k multiples of k (drop the remainder). Multiples of both a and b are multiples of LCM(a, b).',
        '方法：1 到 N 中，k 的倍数有 N ÷ k 个（舍去余数）。同时是 a 和 b 的倍数，就是最小公倍数 (a, b) 的倍数。'),
      q(lv) {
        if (lv < 2) {
          const k = lv === 0 ? rnd(3, 9) : rnd(6, 12), N = lv === 0 ? pick([50, 100]) : pick([100, 200]), q = Math.floor(N / k);
          if (N % k === 0) return SKILLS['4.2'][5].q(lv);
          return { prompt: T(`How many multiples of ${k} are there from 1 to ${N}?`, `1 到 ${N} 中有多少个 ${k} 的倍数？`), right: num(q),
            takeaway: T(`${N} ÷ ${k} = ${q} remainder ${N % k}, so ${q}.`, `${N} ÷ ${k} = ${q} 余 ${N % k}，所以有 ${q} 个。`),
            wrongs: [W(num(q + 1), `${k} × ${q + 1} = ${k * (q + 1)} is more than ${N}.`, `${k} × ${q + 1} = ${k * (q + 1)}，超过 ${N} 了。`), W(num(q - 1), `${k} × ${q} = ${k * q} still counts.`, `${k} × ${q} = ${k * q} 也要算进去。`)] };
        }
        let a, b; do { a = rnd(2, 6); b = rnd(3, 10); } while (a === b || gcd(a, b) === 1 || a % b === 0 || b % a === 0);
        const N = pick([100, 120, 200]), L = lcm(a, b), q = Math.floor(N / L);
        return { prompt: T(`How many numbers from 1 to ${N} are multiples of both ${a} and ${b}?`, `1 到 ${N} 中，有多少个数同时是 ${a} 和 ${b} 的倍数？`), right: num(q),
          takeaway: T(`LCM(${a}, ${b}) = ${L}; ${N} ÷ ${L} = ${q}.`, `最小公倍数 (${a}, ${b}) = ${L}；${N} ÷ ${L} = ${q}。`),
          wrongs: [W(num(Math.floor(N / (a * b))), `Use the LCM ${L}, not ${a} × ${b} = ${a * b}.`, `要用最小公倍数 ${L}，不是 ${a} × ${b} = ${a * b}。`),
            W(num(Math.floor(N / a) + Math.floor(N / b)), 'That counts multiples of EITHER number. "Both" means multiples of the LCM.', '那是数“其中一个”的倍数。“同时”要用最小公倍数。')],
          fallback: near(q) };
      },
    },
  ];

  // ---------------------------------------------------------------- 4.3 Factor pairs & perfect powers
  SKILLS['4.3'] = [
    {
      key: 'pairs', title: T('Counting factors in pairs', '成对数因数'),
      rule: T('Rule: factors come in pairs a × b = n. List pairs from 1 up to √n. A perfect square has one pair like 6 × 6: count it once.',
        '方法：因数成对出现：a × b = n。从 1 开始找，找到 √n 为止。完全平方数有一对像 6 × 6，只算一次。'),
      q(lv) {
        const n = pick(lv === 0 ? [12, 18, 20, 28, 16, 25, 10, 14, 15, 9, 21] : lv === 1 ? [24, 30, 36, 40, 32, 49] : [48, 60, 64, 72, 100]);
        const d = nFactors(n), sq = isSquare(n);
        return { prompt: T(`How many factors does ${n} have?`, `${n} 有几个因数？`), right: num(d),
          takeaway: T(`Pairs: ${(() => { const p = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) p.push(`${i} × ${n / i}`); return p.join(', '); })()} → ${d}`, null),
          wrongs: [sq ? W(num(d + 1), `${Math.sqrt(n)} × ${Math.sqrt(n)} is one factor, not two.`, `${Math.sqrt(n)} × ${Math.sqrt(n)} 只算一个因数。`)
            : W(num(Math.floor(d / 2)), 'That is the number of PAIRS. Each pair gives two factors.', '那是“对”数。每一对有两个因数。'),
            W(num(d - 1), `Don't forget 1 and ${n} itself.`, `别忘了 1 和 ${n} 本身。`)],
          fallback: near(d) };
      },
    },
    {
      key: 'formula', title: T('Number of factors from primes', '用质因数算因数个数'),
      rule: T('Rule: if n = p^{a} × q^{b}, then n has (a + 1) × (b + 1) factors. Add 1 to each power, then multiply.',
        '方法：若 n = p^{a} × q^{b}，则 n 有 (a + 1) × (b + 1) 个因数。每个指数加 1，再相乘。'),
      q(lv) {
        const f = lv < 2 ? { 2: rnd(1, lv === 0 ? 3 : 5), 3: rnd(1, lv === 0 ? 2 : 4) } : { 2: rnd(1, 4), 3: rnd(1, 3), 5: rnd(1, 2) };
        const es = Object.values(f), r = es.reduce((x, e) => x * (e + 1), 1), prod = es.reduce((x, e) => x * e, 1), sum = es.reduce((x, e) => x + e, 0);
        return { prompt: T(`How many factors does ${factorText(f)} have?`, `${factorText(f)} 有几个因数？`), right: num(r),
          takeaway: T(es.map(e => `(${e} + 1)`).join(' × ') + ` = ${r}`),
          wrongs: [W(num(prod), 'Add 1 to each power first: the power 0 counts too.', '先给每个指数加 1：指数 0 也算一种。'),
            W(num(sum + 1), 'Multiply the (power + 1) numbers; don\'t add them.', '是把 (指数 + 1) 相乘，不是相加。')],
          fallback: near(r) };
      },
    },
    {
      key: 'square', title: T('Perfect squares and cubes', '完全平方数和立方数'),
      rule: T('Rule: in a perfect square every prime power is even (like 2^{4} × 3^{2}). In a perfect cube every power is a multiple of 3.',
        '方法：完全平方数的每个质因数指数都是偶数（如 2^{4} × 3^{2}）；完全立方数的每个指数都是 3 的倍数。'),
      q(lv) {
        if (lv === 0) {
          const k = rnd(4, 12), sq = k * k;
          return { prompt: T('Which is a perfect square?', '哪个是完全平方数？'), right: num(sq), takeaway: T(`${sq} = ${k} × ${k}`),
            wrongs: [W(num(sq + k), `${k}² = ${sq} and ${k + 1}² = ${(k + 1) * (k + 1)}: nothing whole squares to ${sq + k}.`, `${k}² = ${sq}，${k + 1}² = ${(k + 1) * (k + 1)}：没有整数的平方是 ${sq + k}。`),
              W(num(sq - 2), `${k - 1}² = ${(k - 1) * (k - 1)} and ${k}² = ${sq}: ${sq - 2} is in between.`, `${k - 1}² = ${(k - 1) * (k - 1)}，${k}² = ${sq}：${sq - 2} 夹在中间。`)] };
        }
        const m = lv === 1 ? 2 : 3, word2 = lv === 1 ? T('perfect square', '完全平方数') : T('perfect cube', '完全立方数');
        const a = m * rnd(1, 2), b = m * rnd(1, 2);
        const good = { 2: a, 3: b }, bad1 = { 2: a + 1, 3: b }, bad2 = { 2: a, 3: b + 1, 5: 1 };
        const t = f => ({ v: 'p' + factorText(f), text: T(factorText(f)) });
        return { prompt: T(`Which is a ${word2.en}?`, `哪个是${word2.zh}？`), right: t(good),
          takeaway: T(`Every power in ${factorText(good)} is a multiple of ${m}.`, `${factorText(good)} 的每个指数都是 ${m} 的倍数。`),
          wrongs: [W(t(bad1), `The power ${a + 1} on 2 is not a multiple of ${m}.`, `2 的指数 ${a + 1} 不是 ${m} 的倍数。`),
            W(t(bad2), `5 = 5^{1}, and 1 is not a multiple of ${m}.`, `5 = 5^{1}，指数 1 不是 ${m} 的倍数。`)] };
      },
    },
    {
      key: 'make', title: T('Making a perfect square', '凑成完全平方数'),
      rule: T('Rule: to make n × k a perfect square, multiply by the primes whose powers are odd, so every power becomes even.',
        '方法：要让 n × k 成为完全平方数，就乘上指数是奇数的那些质因数，让每个指数都变成偶数。'),
      q(lv) {
        let f;
        do { f = lv === 0 ? { 2: rnd(1, 3), 3: rnd(0, 1) } : { 2: rnd(1, 4), 3: rnd(0, 3), 5: rnd(0, lv === 2 ? 2 : 1) }; }
        while (Object.values(f).every(e => e % 2 === 0) || factorValue(f) > (lv === 0 ? 30 : lv === 1 ? 100 : 200));
        const n = factorValue(f), k = Object.keys(f).reduce((x, p) => x * (f[p] % 2 ? Number(p) : 1), 1);
        const odd = Object.keys(f).filter(p => f[p] % 2);
        return { prompt: T(`Smallest whole number k so that ${n} × k is a perfect square?`, `使 ${n} × k 成为完全平方数的最小正整数 k 是多少？`), right: num(k),
          takeaway: T(`${n} = ${factorText(f)}; odd powers on ${odd.join(' and ')}, so k = ${k}.`, `${n} = ${factorText(f)}；${odd.join('、')} 的指数是奇数，所以 k = ${k}。`),
          wrongs: [W(num(n), `${n} × ${n} works, but a smaller k is enough.`, `${n} × ${n} 也可以，但有更小的 k。`),
            W(num(k === 2 ? 3 : 2), `Check ${n} = ${factorText(f)}: which powers are odd?`, `看 ${n} = ${factorText(f)}：哪些指数是奇数？`)],
          fallback: [W(num(k * 4), 'That works, but it is not the smallest.', '可以，但不是最小的。')] };
      },
    },
    {
      key: 'powers', title: T('Powers', '乘方'),
      rule: T('Rule: 2^{5} = 2 × 2 × 2 × 2 × 2. When you multiply powers of the same base, ADD the exponents: 2^{3} × 2^{4} = 2^{7}.',
        '方法：2^{5} = 2 × 2 × 2 × 2 × 2。同底数的幂相乘，指数相加：2^{3} × 2^{4} = 2^{7}。'),
      q(lv) {
        if (lv === 0) {
          const [b, e] = pick([[2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [5, 2], [4, 3], [10, 3], [2, 6]]), r = Math.pow(b, e);
          return { prompt: T(`${pow(b, e)} = ?`), right: num(r), takeaway: T(`${Array(e).fill(b).join(' × ')} = ${r}`),
            wrongs: [W(num(b * e), `${pow(b, e)} means ${e} ${b}s multiplied, not ${b} × ${e}.`, `${pow(b, e)} 是 ${e} 个 ${b} 相乘，不是 ${b} × ${e}。`),
              W(num(Math.pow(e, b)), `That is ${pow(e, b)}: the base and power are swapped.`, `那是 ${pow(e, b)}：底数和指数弄反了。`)], fallback: near(r) };
        }
        const b = pick([2, 3, 5]), m = rnd(2, 5);
        let n; do { n = rnd(2, 5); } while (n === m);   // equal powers would make two wrong choices the same value
        const pv = e => ({ v: 'e' + b + '^' + e, text: T(pow(b, e)) });
        if (lv === 1) return { prompt: T(`${pow(b, m)} × ${pow(b, n)} = ?`), right: pv(m + n), takeaway: T(`Add the exponents: ${m} + ${n} = ${m + n}`, `指数相加：${m} + ${n} = ${m + n}`),
          wrongs: [W(pv(m * n), 'Multiplying powers: ADD the exponents, don\'t multiply them.', '同底数幂相乘：指数相加，不是相乘。'),
            W({ v: 'x', text: T(pow(b * b, m + n)) }, `The base stays ${b}.`, `底数还是 ${b}。`)] };
        return { prompt: T(`(${pow(b, m)})^{${n}} = ?`), right: pv(m * n), takeaway: T(`A power of a power: multiply the exponents, ${m} × ${n} = ${m * n}`, `幂的乘方：指数相乘，${m} × ${n} = ${m * n}`),
          wrongs: [W(pv(m + n), 'A power of a power MULTIPLIES the exponents.', '幂的乘方，指数要相乘。'),
            W(pv(Math.pow(m, n)), `It's ${m} × ${n}, not ${m} to the power ${n}.`, `是 ${m} × ${n}，不是 ${m} 的 ${n} 次方。`)], fallback: [W(pv(m * n + 1), 'Multiply the exponents.', '指数相乘。')] };
      },
    },
    {
      key: 'roots', title: T('Square roots', '平方根'),
      rule: T('Rule: √n is the number that times itself gives n. Know the squares up to 12 × 12 = 144. √(a × b) = √a × √b.',
        '方法：√n 是自己乘自己等于 n 的数。记住 1² 到 12² = 144。√(a × b) = √a × √b。'),
      q(lv) {
        if (lv < 2) {
          const k = lv === 0 ? rnd(3, 9) : rnd(6, 12), n = k * k;
          return { prompt: T(`√${n} = ?`), right: num(k), takeaway: T(`${k} × ${k} = ${n}`),
            wrongs: [W(num(n / 2), '√ is not ÷ 2. Find the number that times itself gives ' + n + '.', '√ 不是 ÷ 2。要找自己乘自己等于 ' + n + ' 的数。'),
              W(num(k + 1), `${k + 1} × ${k + 1} = ${(k + 1) * (k + 1)}, not ${n}.`, `${k + 1} × ${k + 1} = ${(k + 1) * (k + 1)}，不是 ${n}。`)] };
        }
        const a = pick([4, 9, 16, 25]), b = pick([4, 9, 16, 25].filter(x => x !== a)), r = Math.sqrt(a) * Math.sqrt(b);
        return { prompt: T(`√(${a} × ${b}) = ?`), right: num(r), takeaway: T(`√${a} × √${b} = ${Math.sqrt(a)} × ${Math.sqrt(b)} = ${r}`),
          wrongs: [W(num(Math.sqrt(a) + Math.sqrt(b)), 'Multiply the roots; don\'t add them.', '平方根要相乘，不是相加。'), W(num(a * b / 2), '√ is not ÷ 2.', '√ 不是 ÷ 2。')], fallback: near(r) };
      },
    },
    {
      key: 'odd', title: T('Odd number of factors', '因数个数是奇数'),
      rule: T('Rule: only perfect squares have an odd number of factors, because their middle pair (like 7 × 7) counts once.',
        '方法：只有完全平方数的因数个数是奇数，因为中间那一对（像 7 × 7）只算一次。'),
      q(lv) {
        const k = lv === 0 ? rnd(2, 7) : lv === 1 ? rnd(5, 9) : rnd(8, 12), sq = k * k;
        return { prompt: T('Which number has an odd number of factors?', '哪个数的因数个数是奇数？'), right: num(sq),
          takeaway: T(`${sq} = ${k} × ${k} is a perfect square: ${nFactors(sq)} factors.`, `${sq} = ${k} × ${k} 是完全平方数：有 ${nFactors(sq)} 个因数。`),
          wrongs: [W(num(sq - 1), `${sq - 1} is not a perfect square: its factors pair up evenly (${nFactors(sq - 1)}).`, `${sq - 1} 不是完全平方数，因数成对出现（${nFactors(sq - 1)} 个）。`),
            W(num(sq + 1), `${sq + 1} is not a perfect square: its factors pair up evenly (${nFactors(sq + 1)}).`, `${sq + 1} 不是完全平方数，因数成对出现（${nFactors(sq + 1)} 个）。`)] };
      },
    },
  ];

  // =====================================================================
  // Building rounds
  // =====================================================================
  const LV = { easy: [0, 0, 1], normal: [0, 1, 2], hard: [1, 2, 2] };
  let counter = 0;

  function makeQuestion(skill, lv) {
    for (let tries = 0; tries < 40; tries++) {
      let q;
      try { q = skill.q(lv); } catch (e) { q = null; }
      if (!q) continue;
      const ch = choices(q.right, q.wrongs, q.fallback);
      if (!ch) continue;
      return { prompt: q.prompt, options: ch.options, correct: ch.correct, takeaway: q.takeaway, lv };
    }
    throw new Error('Could not build a question for ' + skill.key);
  }

  // One armory round: a rule card + 3 questions of one skill, easy → a bit harder.
  function makeSet(secId, diff, skillIndex) {
    const skills = SKILLS[secId] || SKILLS['1.1'];
    const skill = skills[((skillIndex % skills.length) + skills.length) % skills.length];
    const lvs = LV[diff] || LV.normal;
    return { id: `basic:${secId}:${skill.key}:${++counter}`, quiz: true, skillKey: skill.key, title: skill.title, stem: skill.rule,
      steps: lvs.map(lv => makeQuestion(skill, lv)) };
  }
  // One clash question: a single medium question from a random skill of the chapter.
  function makeClash(secId, diff) {
    const skills = SKILLS[secId] || SKILLS['1.1'], skill = pick(skills);
    const lv = diff === 'easy' ? 0 : diff === 'hard' ? 2 : 1;
    return { id: `basic:${secId}:${skill.key}:${++counter}`, quiz: true, skillKey: skill.key, title: skill.title, stem: skill.rule, steps: [makeQuestion(skill, lv)] };
  }

  const findSkill = (secId, key) => (SKILLS[secId] || []).find(s => s.key === key) || null;
  // A fresh question of the same skill and level, different from the one just missed (the second try after a wrong answer).
  function remake(secId, skillKey, lv, oldPrompt) {
    const skill = findSkill(secId, skillKey);
    if (!skill) return null;
    let q;
    for (let i = 0; i < 20; i++) { q = makeQuestion(skill, lv); if (q.prompt.en !== oldPrompt) break; }
    return q;
  }
  const qKey = q => q.prompt.en + '|' + q.options[q.correct].text.en;   // same wording can still be a new question
  // Practice after a wrong answer: the easiest level of that skill (or of any skill in the chapter, for real AMC problems).
  // `avoid` holds prompts already asked, so the ten practice questions differ where the skill allows.
  function practice(secId, skillKey, avoid) {
    const skill = (skillKey && findSkill(secId, skillKey)) || pick(SKILLS[secId] || SKILLS['1.1']);
    let q;
    for (let i = 0; i < 25; i++) { q = makeQuestion(skill, 0); if (!avoid || !avoid.has(qKey(q))) break; }
    return q;
  }

  window.ARENA_BASICS = { SKILLS, makeSet, makeClash, remake, practice, qKey, count: secId => (SKILLS[secId] || []).length };
})();
