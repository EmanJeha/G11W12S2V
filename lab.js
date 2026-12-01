/* LabKit: shared shell for the practice labs (missions, tabs, output, messages, demo playback).
   mountLab(root, { fs, height, onChange, saveKey }) -> { el, tasks(), demoStep(), demo(), reset(), state() } */
window.LabKit = (function () {
  const CSS = `
.lk{--ink:#1B1F3B;font-size:var(--lkfs,18px);font-family:Nunito,system-ui,sans-serif;color:var(--ink);display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:.75em;height:var(--lkh,640px)}
.lk *{box-sizing:border-box}
.lk-next{grid-column:1/-1;display:flex;align-items:center;gap:.8em;background:linear-gradient(90deg,#fff2c4,#fff7e0);border:3px solid #FFB020;border-radius:1em;padding:.5em .9em;font-weight:800}
.lk-next .tag{background:#FFB020;color:#fff;border-radius:.6em;padding:.25em .6em;font:900 .8em Nunito;letter-spacing:.1em;flex:none}
.lk-next .txt{flex:1;line-height:1.3}
.lk-btn{border:0;border-radius:.65em;padding:.45em .8em;font:800 .9em Nunito;cursor:pointer;background:#fff;color:var(--ink);box-shadow:0 .2em 0 #dfe3f2;white-space:nowrap}
.lk-btn.p{background:#5B5BF0;color:#fff;box-shadow:0 .2em 0 #3b3bc0}.lk-btn.g{background:#12B886;color:#fff;box-shadow:0 .2em 0 #0b8a63}.lk-btn.o{background:#FFB020;color:#1B1F3B;box-shadow:0 .2em 0 #b87a00}.lk-btn.v{background:#9B5DE5;color:#fff;box-shadow:0 .2em 0 #6d36b0}
.lk-btn:active{transform:translateY(.12em);box-shadow:none}
.lk-main{background:#fff;border-radius:1.1em;box-shadow:0 .35em 0 #e1e7f6;display:flex;flex-direction:column;min-height:0;overflow:hidden}
.lk-tabs{display:flex;gap:.4em;padding:.6em .6em 0;flex-wrap:wrap}
.lk-tab{border:0;border-radius:.7em .7em 0 0;padding:.55em .95em;font:800 .95em Nunito;background:#eef0fb;color:#4a5078;cursor:pointer;display:flex;align-items:center;gap:.4em}
.lk-tab.on{background:#5B5BF0;color:#fff}.lk-tab .d{width:.6em;height:.6em;border-radius:50%;background:#c9cde6}.lk-tab .d.ok{background:#12B886}
.lk-body{flex:1;min-height:0;overflow:auto;padding:.9em 1em;border-top:3px solid #5B5BF0}
.lk-side{display:flex;flex-direction:column;gap:.6em;min-height:0}
.lk-box{background:#fff;border-radius:1em;box-shadow:0 .3em 0 #e1e7f6;padding:.65em .8em}
.lk-box h4{margin:0 0 .4em;font:900 .72em Nunito;letter-spacing:.14em;text-transform:uppercase;color:#5B5BF0}
.lk-ml{display:flex;flex-direction:column;gap:.3em;overflow:auto}
.lk-m{display:flex;align-items:center;gap:.5em;font:800 .84em/1.25 Nunito;color:#7a80a6;padding:.25em .3em;border-radius:.5em}
.lk-m .ck{flex:none;width:1.55em;height:1.55em;border-radius:.45em;background:#e7e9f5;color:#4a5078;display:grid;place-items:center;font-size:.85em}
.lk-m.on{color:#1B1F3B}.lk-m.on .ck{background:#16a34a;color:#fff}.lk-m.cur{background:#fff6da;color:#1B1F3B}.lk-m.cur .ck{background:#FFB020;color:#fff}
.lk-m span:nth-child(2){flex:1}.lk-m .sm{border:0;background:#eef0fb;border-radius:.4em;font:800 .75em Nunito;padding:.2em .5em;cursor:pointer;color:#4a5078}
.lk-out{background:#151936;color:#e9ecff;border-radius:.9em;padding:.6em .8em;font:500 .85em/1.5 'JetBrains Mono',monospace;white-space:pre-wrap;min-height:5.5em;max-height:13em;overflow:auto;flex:none}
.lk-out .k{color:#c4a7ff;font-weight:700}.lk-out .s{color:#ffd27a}.lk-out .ok{color:#7ee2a8}.lk-out .err{color:#ff8f9f}.lk-out .c{color:#8d94c7}
.lk-msg{border-radius:.8em;padding:.55em .75em;font:800 .88em/1.35 Nunito;background:#f4f6ff}
.lk-msg.good{background:#dcfbee;color:#0b6a4a}.lk-msg.bad{background:#ffe3e3;color:#a31f1f}.lk-msg.info{background:#fff2d6;color:#8a5b00}
.lk-row{display:flex;gap:.55em;align-items:center;flex-wrap:wrap}
.lk-in{font:800 1em 'JetBrains Mono',monospace;padding:.35em .5em;border-radius:.55em;border:3px solid #d5e2fb;width:5em;color:var(--ink)}
.lk-sel{font:800 1em 'JetBrains Mono',monospace;padding:.3em .4em;border-radius:.55em;border:3px solid #d5e2fb;background:#fff;color:var(--ink)}
.lk-code{background:#151936;color:#e9ecff;border-radius:.9em;padding:.6em .9em;font:500 .92em/1.55 'JetBrains Mono',monospace;white-space:pre;overflow:auto}
.lk-code .k{color:#c4a7ff;font-weight:700}.lk-code .s{color:#ffd27a}.lk-code .c{color:#6f78a8;font-style:italic}.lk-code .n{color:#ffd36b}
.lk-code .hl{background:rgba(255,211,107,.2);border-radius:.3em;box-shadow:inset .3em 0 #FFB020}
.lk-tile{display:inline-grid;place-items:center;min-width:2.6em;height:2.6em;padding:0 .45em;border-radius:.7em;color:#fff;font:800 1.15em 'Baloo 2',Nunito;box-shadow:0 .2em 0 rgba(0,0,0,.18)}
.lk-frame{border-radius:.7em;padding:.35em .7em;color:#fff;font:700 .92em 'JetBrains Mono',monospace;display:flex;justify-content:space-between;gap:1em;margin:.2em 0}
.lk-h{font:800 1.2em 'Baloo 2',Nunito;margin:.1em 0 .3em}
.lk-p{font:700 .92em/1.4 Nunito;color:#4a5078;margin:.2em 0 .6em}
.lk-opt{display:block;width:100%;text-align:left;border:3px solid #e1e5f5;background:#fff;border-radius:.8em;padding:.5em .8em;font:700 .92em 'JetBrains Mono',monospace;cursor:pointer;margin:.35em 0;color:var(--ink)}
.lk-opt.right{border-color:#12B886;background:#dcfbee}.lk-opt.wrong{border-color:#FF5D73;background:#ffe3e3}
@keyframes lkpop{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}
.lk-pop{animation:lkpop .4s cubic-bezier(.2,.9,.3,1.4) both}`;
  if (!document.getElementById('lk-css')) { const st = document.createElement('style'); st.id = 'lk-css'; st.textContent = CSS; document.head.appendChild(st); }
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hl = (s) => esc(s).replace(/(#.*)$/, '<span class="c">$1</span>').replace(/(&quot;[^&]*?&quot;)/g, '<span class="s">$1</span>').replace(/\b(def|return|if|else|for|in|while|print|range)\b/g, '<span class="k">$1</span>');
  const COL = ['#5B5BF0', '#12B886', '#FF5D73', '#1C9BEF', '#FFB020', '#9B5DE5'];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function shell(root, opts, cfg) {
    const el = document.createElement('div'); el.className = 'lk';
    el.style.setProperty('--lkfs', opts.fs || '18px'); el.style.setProperty('--lkh', opts.height || '640px');
    el.innerHTML = `<div class="lk-next"><span class="tag">NEXT MISSION</span><span class="txt"></span><button class="lk-btn p" data-a="show">▶ Show me</button></div>
      <div class="lk-main"><div class="lk-tabs">${cfg.tabs.map((t, i) => `<button class="lk-tab" data-t="${i}"><span class="d"></span>${t}</button>`).join('')}</div><div class="lk-body"></div></div>
      <div class="lk-side"><div class="lk-box" style="flex:1;min-height:0;display:flex;flex-direction:column"><h4>🎯 Missions</h4><div class="lk-ml"></div></div><div class="lk-msg"></div><div class="lk-out"></div></div>`;
    root.innerHTML = ''; root.appendChild(el);
    const $ = (s) => el.querySelector(s);
    let sticky = new Set();
    try { if (opts.saveKey) JSON.parse(localStorage.getItem(opts.saveKey + '-tasks') || '[]').forEach((x) => sticky.add(x)); } catch (e) { }
    const api = { el, tab: 0, body: $('.lk-body'), busy: false,
      msg(t, k = '') { const m = $('.lk-msg'); m.className = 'lk-msg ' + k; m.innerHTML = t; },
      out(t) { $('.lk-out').innerHTML = t; $('.lk-out').scrollTop = 1e6; },
      hl, esc, COL, sleep,
      done(id) { if (!sticky.has(id)) { sticky.add(id); try { opts.saveKey && localStorage.setItem(opts.saveKey + '-tasks', JSON.stringify([...sticky])); } catch (e) { } } paint(); },
    };
    const tasks = () => cfg.missions.map((m) => [m.t, sticky.has(m.id)]);
    let nextM = null;
    function paint() {
      const ts = tasks(); nextM = cfg.missions.find((m, i) => !ts[i][1]);
      $('.lk-ml').innerHTML = cfg.missions.map((m, i) => `<div class="lk-m ${ts[i][1] ? 'on' : m === nextM ? 'cur' : ''}"><span class="ck">${ts[i][1] ? '✓' : i + 1}</span><span>${m.t}</span><button class="sm" data-m="${i}">show</button></div>`).join('');
      $('.lk-next .txt').innerHTML = nextM ? nextM.t : '🎉 All missions complete! ' + (cfg.bonus || '');
      el.querySelectorAll('.lk-ml [data-m]').forEach((b) => b.onclick = () => play(cfg.missions[+b.dataset.m]));
      el.querySelectorAll('.lk-tab').forEach((b, i) => { b.classList.toggle('on', i === api.tab); const ok = cfg.missions.filter((m) => m.tab === i).every((m) => sticky.has(m.id)); b.querySelector('.d').classList.toggle('ok', ok); });
      opts.onChange && opts.onChange();
    }
    function render() { api.body.innerHTML = ''; cfg.render(api, api.tab); paint(); }
    api.render = render; api.paint = paint;
    api.go = async (t) => { if (api.tab !== t) { api.tab = t; render(); await sleep(450); } };
    async function play(m) { if (api.busy) return; api.busy = true; try { await api.go(m.tab); await cfg.demo(api, m.id); } finally { api.busy = false; } }
    el.querySelectorAll('.lk-tab').forEach((b) => b.onclick = () => { api.tab = +b.dataset.t; render(); });
    $('[data-a="show"]').onclick = () => nextM && play(nextM);
    cfg.init(api); api.msg(cfg.hello || 'Pick a mission and start!'); api.out('Your results appear here.'); render();
    return {
      el, tasks,
      demoStep() { if (api.busy || !nextM) return false; play(nextM); return true; },
      async demo() { for (const m of cfg.missions) if (!sticky.has(m.id)) { await play(m); await sleep(800); } },
      reset() { sticky.clear(); try { opts.saveKey && localStorage.removeItem(opts.saveKey + '-tasks'); } catch (e) { } cfg.init(api); api.tab = 0; api.out('Your results appear here.'); api.msg('Fresh start!'); render(); },
    };
  }
  return { shell };
})();

/* Recursion Lab · Grade 11 · Week 12 · Session 2 · Factorial & Fibonacci, iterative vs recursive */
window.mountLab = function (root, opts = {}) {
  const fact = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const fib = (n) => { let a = 0, b = 1; if (n === 0) return 0; for (let i = 2; i <= n; i++) [a, b] = [b, a + b]; return b; };
  const calls = (n) => n <= 1 ? 1 : 1 + calls(n - 1) + calls(n - 2);
  let S;
  const cfg = {
    tabs: ['🧮 Factorial', '🐚 Fibonacci', '🔧 Fix the bug'],
    hello: 'Welcome to the Recursion Lab! Solve each problem <b>two ways</b>: with a loop and with recursion.',
    bonus: 'Bonus: try F(25) both ways and compare the work!',
    missions: [
      { id: 'fit', tab: 0, t: 'Run factorial_iterative(n) with n ≥ 5' },
      { id: 'frec', tab: 0, t: 'Run factorial_recursive(n) and watch the stack unwind' },
      { id: 'f0', tab: 0, t: 'Find the base case: run factorial with n = 0' },
      { id: 'fpred', tab: 0, t: 'Predict: what is factorial(6)?' },
      { id: 'fibit', tab: 1, t: 'Build Fibonacci with the loop up to F(n), n ≥ 8' },
      { id: 'fibrec', tab: 1, t: 'Count the recursive calls for fibonacci_recursive(10)' },
      { id: 'fibpred', tab: 1, t: 'Predict: what is F(10)?' },
      { id: 'fix1', tab: 2, t: 'Fix factorial: choose the correct base case' },
      { id: 'fix2', tab: 2, t: 'Fix Fibonacci: choose the correct base case' },
    ],
    init() { S = { fn: 5, bn: 10, fixed: {} }; },
    render(L, tab) {
      const B = L.body, h = L.hl;
      if (tab === 0) {
        B.innerHTML = `<div class="lk-h">Factorial two ways · n! = n × (n − 1)!</div>
        <div class="lk-row" style="margin-bottom:.6em"><b>n =</b><input type="range" min="0" max="10" value="${S.fn}" class="fn" style="width:12em;accent-color:#5B5BF0"><b class="fv" style="font:800 1.4em 'Baloo 2'">${S.fn}</b></div>
        <div style="display:grid;grid-template-columns:1fr;gap:.6em">
          <div><div class="lk-code">${['def factorial_iterative(n):', '    result = 1', '    for i in range(1, n + 1):', '        result *= i', '    return result'].map(h).join('\n')}</div><button class="lk-btn p" data-a="it" style="margin-top:.5em">▶ factorial_iterative(<span class="nn">${S.fn}</span>)</button></div>
          <div><div class="lk-code">${['def factorial_recursive(n):', '    if n == 0:     # base case', '        return 1', '    return n * factorial_recursive(n - 1)'].map(h).join('\n')}</div><button class="lk-btn v" data-a="rec" style="margin-top:.5em">▶ factorial_recursive(<span class="nn">${S.fn}</span>)</button></div></div>
        <div class="vis" style="margin-top:.7em;min-height:6em"></div>
        <div class="lk-row" style="margin-top:.6em;background:#fff6da;border-radius:.8em;padding:.5em .7em"><b>🤔 Predict:</b> <code>factorial(6)</code> = <input class="lk-in pr" placeholder="?"><button class="lk-btn o" data-a="pr">Check</button></div>`;
        const r = B.querySelector('.fn'); r.oninput = () => { S.fn = +r.value; B.querySelector('.fv').textContent = S.fn; B.querySelectorAll('.nn').forEach((x) => x.textContent = S.fn); };
        B.querySelector('[data-a="it"]').onclick = () => runIt(); B.querySelector('[data-a="rec"]').onclick = () => runRec();
        B.querySelector('[data-a="pr"]').onclick = () => predict(B.querySelector('.pr').value);
      }
      if (tab === 1) {
        B.innerHTML = `<div class="lk-h">Fibonacci two ways · F(n) = F(n−1) + F(n−2)</div>
        <div class="lk-row" style="margin-bottom:.6em"><b>n =</b><input type="range" min="0" max="20" value="${S.bn}" class="bn" style="width:12em;accent-color:#12B886"><b class="bv" style="font:800 1.4em 'Baloo 2'">${S.bn}</b></div>
        <div style="display:grid;grid-template-columns:1fr;gap:.6em">
          <div><div class="lk-code" style="font-size:.85em">${['def fibonacci_iterative(n):', '    a, b = 0, 1', '    if n == 0:', '        return a', '    for _ in range(2, n + 1):', '        a, b = b, a + b', '    return b'].map(h).join('\n')}</div><button class="lk-btn g" data-a="it" style="margin-top:.5em">▶ loop up to F(<span class="nn">${S.bn}</span>)</button></div>
          <div><div class="lk-code" style="font-size:.85em">${['def fibonacci_recursive(n):', '    if n <= 1:', '        return n', '    return (fibonacci_recursive(n - 1)', '            + fibonacci_recursive(n - 2))'].map(h).join('\n')}</div><button class="lk-btn v" data-a="rec" style="margin-top:.5em">▶ count calls for F(<span class="nn">${S.bn}</span>)</button></div></div>
        <div class="vis" style="margin-top:.7em;min-height:5em"></div>
        <div class="lk-row" style="margin-top:.6em;background:#fff6da;border-radius:.8em;padding:.5em .7em"><b>🤔 Predict:</b> <code>F(10)</code> = <input class="lk-in pr" placeholder="?"><button class="lk-btn o" data-a="pr">Check</button></div>`;
        const r = B.querySelector('.bn'); r.oninput = () => { S.bn = +r.value; B.querySelector('.bv').textContent = S.bn; B.querySelectorAll('.nn').forEach((x) => x.textContent = S.bn); };
        B.querySelector('[data-a="it"]').onclick = () => fibIt(); B.querySelector('[data-a="rec"]').onclick = () => fibRec();
        B.querySelector('[data-a="pr"]').onclick = () => fibPred(B.querySelector('.pr').value);
      }
      if (tab === 2) {
        const F = [['fix1', 'factorial', ['def factorial(n):', '    # ??? missing base case', '    return n * factorial(n - 1)'], ['if n == 0:\n    return 1', 'if n == 0:\n    return 0', 'if n == 1:\n    return 0'], 0, ['✅ 0! = 1, and every call moves n closer to 0. factorial(5) → 120.', '❌ It stops, but every answer becomes 0 (anything × 0 = 0)!', '❌ factorial(0) never reaches n == 1 → RecursionError, and the answers would be 0 anyway.']],
          ['fix2', 'fibonacci', ['def fibonacci(n):', '    # ??? missing base case', '    return fibonacci(n - 1) + fibonacci(n - 2)'], ['if n == 0:\n    return 1', 'if n <= 1:\n    return n', 'if n < 0:\n    return 0'], 1, ['❌ fibonacci(1) still calls fibonacci(-1)… and F(0) must be 0, not 1.', '✅ F(0) = 0 and F(1) = 1. Both base cases in one line! fibonacci(7) → 13.', '❌ It stops, but F(0) and F(1) come out as 0: every answer becomes 0.']]];
        B.innerHTML = `<div class="lk-h">Fix the bug: each function is missing its base case</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:.8em">${F.map(([id, nm, code, op, a], k) => `<div><div class="lk-p"><b>${k + 1}. ${nm}</b> ${S.fixed[id] ? '<b style="color:#12B886">✓ fixed</b>' : ''}</div><div class="lk-code" style="font-size:.85em">${code.map(h).join('\n')}</div>${op.map((o, i) => `<button class="lk-opt ${S.fixed[id] && i === a ? 'right' : ''}" data-f="${k}" data-o="${i}">${esc(o).replace(/\n/g, '<br>')}</button>`).join('')}</div>`).join('')}</div>`;
        function esc(t) { return L.esc(t); }
        B.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { const [id, nm, , , a, why] = F[+b.dataset.f], o = +b.dataset.o; b.classList.add(o === a ? 'right' : 'wrong'); L.msg(why[o], o === a ? 'good' : 'bad'); if (o === a) { S.fixed[id] = true; L.out(id === 'fix1' ? 'factorial(5)\n<span class="ok">120</span>' : 'fibonacci(7)\n<span class="ok">13</span>'); L.done(id); } else L.out(`<span class="err">${o === 0 && id === 'fix1' ? 'factorial(5) → 0  ✗' : id === 'fix1' ? 'RecursionError: maximum recursion depth exceeded' : o === 0 ? 'RecursionError: maximum recursion depth exceeded' : 'fibonacci(7) → 0  ✗'}</span>`); });
      }
    },
    async demo(L, id) {
      const B = L.body, set = async (sel, v) => { const r = B.querySelector(sel); r.value = v; r.dispatchEvent(new Event('input')); await L.sleep(500); };
      if (id === 'fit') { await set('.fn', 5); await runIt(); }
      if (id === 'frec') { await set('.fn', 4); await runRec(); }
      if (id === 'f0') { await set('.fn', 0); await runRec(); }
      if (id === 'fpred') { B.querySelector('.pr').value = '720'; await L.sleep(500); predict('720'); }
      if (id === 'fibit') { await set('.bn', 10); await fibIt(); }
      if (id === 'fibrec') { await set('.bn', 10); await fibRec(); }
      if (id === 'fibpred') { B.querySelector('.pr').value = '55'; await L.sleep(500); fibPred('55'); }
      if (id === 'fix1') B.querySelector('[data-f="0"][data-o="0"]').click();
      if (id === 'fix2') B.querySelector('[data-f="1"][data-o="1"]').click();
    },
  };
  let L;
  async function runIt() {
    const n = S.fn, vis = L.body.querySelector('.vis'); vis.innerHTML = ''; let r = 1, log = `<span class="k">factorial_iterative</span>(${n})\nresult = 1\n`;
    for (let i = 1; i <= n; i++) { r *= i; const t = document.createElement('span'); t.className = 'lk-tile lk-pop'; t.style.background = L.COL[i % 6]; t.style.margin = '.15em'; t.textContent = i; vis.appendChild(t); log += `i = ${i} → result = ${r}\n`; L.out(log); await L.sleep(220); }
    log += `<span class="ok">${n}! = ${r}</span>`; L.out(log);
    if (n === 0) { L.msg('n = 0: the loop never runs, so the result stays <b>1</b>. 0! = 1 ✓', 'good'); L.done('f0'); }
    else if (n >= 5) { L.msg(`✅ The loop multiplied 1 × 2 × … × ${n} = <b>${r}</b>.`, 'good'); L.done('fit'); }
    else L.msg(`${n}! = ${r}. Now try a bigger n (5 or more).`, 'info');
  }
  async function runRec() {
    const n = S.fn, vis = L.body.querySelector('.vis'); vis.innerHTML = ''; const fr = [];
    for (let k = n; k >= 0; k--) { const d = document.createElement('div'); d.className = 'lk-frame lk-pop'; d.style.background = k ? L.COL[(n - k) % 6] : '#1B1F3B'; d.style.marginLeft = (n - k) * .9 + 'em'; d.innerHTML = `<span>factorial(${k})</span><span class="v">${k ? 'waiting…' : 'base case → 1'}</span>`; vis.appendChild(d); fr[k] = d; await L.sleep(300); }
    let v = 1; for (let k = 1; k <= n; k++) { v *= k; fr[k].querySelector('.v').textContent = `${k} × ${v / k} = ${v}`; fr[k].style.background = '#12B886'; await L.sleep(320); }
    L.out(`<span class="k">factorial_recursive</span>(${n})\n${n + 1} calls · the stack unwinds\n<span class="ok">${n}! = ${fact(n)}</span>`);
    if (n === 0) { L.msg('🎯 n == 0 is the <b>base case</b>: it returns 1 straight away. No more calls!', 'good'); L.done('f0'); }
    else { L.msg(`✅ ${n + 1} calls waited on the stack, then unwound to <b>${fact(n)}</b>. Same answer as the loop!`, 'good'); if (n >= 2) L.done('frec'); }
  }
  function predict(v) { if (+v === 720) { L.msg('✅ 6! = 6 × 5 × 4 × 3 × 2 × 1 = <b>720</b>', 'good'); L.out('factorial(6)\n<span class="ok">720</span>'); L.done('fpred'); } else L.msg('Not quite. Multiply 6 × 5 × 4 × 3 × 2 × 1.', 'bad'); }
  async function fibIt() {
    const n = S.bn, vis = L.body.querySelector('.vis'); vis.innerHTML = ''; let a = 0, b = 1; const add = (x, c) => { const t = document.createElement('span'); t.className = 'lk-tile lk-pop'; t.style.background = c; t.style.margin = '.15em'; t.textContent = x; vis.appendChild(t); };
    add(0, '#1C9BEF'); if (n >= 1) add(1, '#1C9BEF');
    for (let i = 2; i <= n; i++) { [a, b] = [b, a + b]; add(b, L.COL[i % 6]); await L.sleep(160); }
    L.out(`<span class="k">fibonacci_iterative</span>(${n})\nloop steps: ${Math.max(0, n - 1)}\n<span class="ok">F(${n}) = ${fib(n)}</span>`);
    if (n >= 8) { L.msg(`✅ a and b moved forward ${n - 1} times. F(${n}) = <b>${fib(n)}</b>.`, 'good'); L.done('fibit'); } else L.msg(`F(${n}) = ${fib(n)}. Build a longer sequence: n ≥ 8.`, 'info');
  }
  async function fibRec() {
    const n = S.bn, c = calls(n), vis = L.body.querySelector('.vis'); vis.innerHTML = `<div class="lk-row"><b>Recursive calls:</b><b class="cc" style="font:800 2em 'Baloo 2';color:#9B5DE5">0</b><b style="margin-left:1em">Loop steps:</b><b style="font:800 2em 'Baloo 2';color:#12B886">${Math.max(0, n - 1)}</b></div><div style="height:1.2em;border-radius:1em;background:#eef0fb;overflow:hidden;margin-top:.4em"><i class="bar" style="display:block;height:100%;width:0;background:#9B5DE5;border-radius:1em"></i></div>`;
    for (let s = 1; s <= 25; s++) { vis.querySelector('.cc').textContent = Math.round(c * s / 25).toLocaleString(); vis.querySelector('.bar').style.width = s * 4 + '%'; await L.sleep(40); }
    L.out(`<span class="k">fibonacci_recursive</span>(${n})\ncalls made: ${c.toLocaleString()}\n<span class="ok">F(${n}) = ${fib(n)}</span>`);
    if (n === 10) { L.msg(`✅ <b>177 calls</b> for F(10), but the loop needs only 9 steps. Recursion repeats work!`, 'good'); L.done('fibrec'); } else L.msg(`F(${n}) needs ${c.toLocaleString()} calls. Set n to exactly 10 for the mission.`, 'info');
  }
  function fibPred(v) { if (+v === 55) { L.msg('✅ 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, <b>55</b>', 'good'); L.out('F(10)\n<span class="ok">55</span>'); L.done('fibpred'); } else L.msg('Not quite. Keep adding the last two: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, …', 'bad'); }
  const api = LabKit.shell(root, opts, Object.assign(cfg, { init(x) { L = x; S = { fn: 5, bn: 10, fixed: {} }; } }));
  return api;
};
