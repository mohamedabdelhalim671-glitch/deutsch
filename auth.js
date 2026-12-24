// حسابات المنصة: تتحفظ في متصفح الطالب، وأكواد التفعيل تتحسب من الإيميل والمستوى
(() => {
  const SECRET = '57fd98b8e3f576109af182a2f68a6c4c';
  const KEY = 'dmm-platform-v1';
  const AL = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const LEVELS = [
    { id: 'A1', t: 'المبتدئ', d: '12 امتحان على كتاب Spektrum A1: قواعد وقراءة واستماع وكتابة ومحادثة، بتصحيح تلقائي.', url: 'a1.html', c: '#ffcc00' },
    { id: 'A2', t: 'ما قبل المتوسط', d: '12 امتحان على كتاب Spektrum A2: قواعد وقراءة واستماع وكتابة ومحادثة، بتصحيح تلقائي.', url: 'a2/index.html', c: '#3ddc97' },
    { id: 'B1', t: 'المتوسط', d: '12 امتحان على كتاب Spektrum B1 بنظام Goethe B1، بالاستماع والتصحيح التلقائي، ومعاهم امتحانات نموذجية.', url: 'b1/index.html', c: '#5cb8ff' },
    { id: 'B2', t: 'فوق المتوسط', d: '12 امتحان على كتاب Spektrum B2 بنظام Goethe B2: قواعد وقراءة واستماع وكتابة ومحادثة.', url: 'b2/index.html', c: '#ff6b8b' }
  ];
  let mem = null;
  const load = () => {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.users) return s; } catch (e) {}
    return mem || { users: {}, cur: null };
  };
  const store = s => { mem = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const sha = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
  const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  const normE = e => String(e || '').trim().toLowerCase();
  const normC = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const okEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normE(e));

  async function codeFor(email, lv) {
    const b = await sha(SECRET + '|' + normE(email) + '|' + lv);
    let s = '';
    for (let i = 0; i < 8; i++) s += AL[b[i] % AL.length];
    return s.slice(0, 4) + '-' + s.slice(4);
  }
  async function levelOf(email, code) {
    const c = normC(code);
    if (!c) return null;
    for (const l of LEVELS) if (normC(await codeFor(email, l.id)) === c) return l.id;
    return null;
  }
  const pwHash = async (email, pw) => hex(await sha('pw|' + normE(email) + '|' + pw));

  async function signUp({ name, email, pw, code }) {
    const e = normE(email), s = load();
    if (!String(name || '').trim()) return 'اكتب اسمك.';
    if (!okEmail(e)) return 'الإيميل مكتوب غلط.';
    if (String(pw || '').length < 6) return 'كلمة السر لازم تبقى 6 حروف أو أرقام على الأقل.';
    if (s.users[e]) return 'الإيميل ده عامل حساب قبل كده على الجهاز ده. ادخل من "تسجيل الدخول".';
    const levels = [];
    if (normC(code)) {
      const lv = await levelOf(e, code);
      if (!lv) return 'كود التفعيل مش مظبوط للإيميل ده. اتأكد إنك كاتب نفس الإيميل اللي بعته للأستاذ.';
      levels.push(lv);
    }
    s.users[e] = { name: String(name).trim(), pw: await pwHash(e, pw), levels };
    s.cur = e;
    store(s);
    return null;
  }
  async function signIn(email, pw) {
    const e = normE(email), s = load(), u = s.users[e];
    if (!u) return 'مفيش حساب بالإيميل ده على الجهاز ده. لو أول مرة تدخل من الجهاز ده، اعمل حساب جديد بنفس الإيميل ونفس كود التفعيل.';
    if (u.pw !== await pwHash(e, pw)) return 'كلمة السر غلط.';
    s.cur = e;
    store(s);
    return null;
  }
  async function addCode(code) {
    const s = load(), e = s.cur, u = e && s.users[e];
    if (!u) return { err: 'سجّل دخول الأول.' };
    const lv = await levelOf(e, code);
    if (!lv) return { err: 'الكود ده مش مظبوط للإيميل بتاعك.' };
    if (!u.levels.includes(lv)) u.levels.push(lv);
    store(s);
    return { lv };
  }
  function signOut() { const s = load(); s.cur = null; store(s); }
  function current() {
    const s = load(), u = s.cur && s.users[s.cur];
    return u ? { email: s.cur, name: u.name, levels: u.levels.slice() } : null;
  }
  const has = lv => !!current()?.levels.includes(lv);

  window.DMM = { LEVELS, codeFor, signUp, signIn, signOut, addCode, current, has, okEmail, normE };
})();
