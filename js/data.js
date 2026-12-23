// โครงสร้างข้อมูลลูกค้า การคำนวณอายุ และการเก็บใน Local Storage
if (typeof window === 'undefined') global.window = {};
window.App = window.App || {};
(function (App) {
  const KEY = 'ins-assessment-v1';
  let memory = null; // ใช้เมื่อ Local Storage ใช้ไม่ได้ (เช่น โหมดส่วนตัวบางเบราว์เซอร์)

  const emptyState = () => ({
    version: 2,
    updatedAt: 0,
    consent: false,
    consentAt: '',
    guardianConsent: false,
    profile: { nickname: '', birthdate: '', gender: '', family: [] },
    goals: [],
    coverage: [],
    budget: '',
    existing: []
  });

  // คืนอายุเต็มปี หรือ null ถ้าวันที่ไม่ถูกต้อง/อยู่ในอนาคต
  function calcAge(birthdate, today = new Date()) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthdate || '');
    if (!m) return null;
    const [y, mo, d] = [+m[1], +m[2], +m[3]];
    const check = new Date(y, mo - 1, d);
    if (check.getFullYear() !== y || check.getMonth() !== mo - 1 || check.getDate() !== d) return null;
    let age = today.getFullYear() - y;
    if (today.getMonth() + 1 < mo || (today.getMonth() + 1 === mo && today.getDate() < d)) age--;
    return age < 0 ? null : age;
  }

  const needsLife = (s) => s.goals.includes('life') || s.goals.includes('both');
  const needsHealth = (s) => s.goals.includes('health') || s.goals.includes('both');
  // ตัวเลือกความคุ้มครองที่ตรงกับเป้าหมายที่เลือก
  const coverageFor = (s, C) => C.coverage.filter((o) =>
    (needsLife(s) && o.for.includes('life')) || (needsHealth(s) && o.for.includes('health')));
  const hasData = (s) => s.consent || !!s.profile.nickname || s.goals.length > 0;

  function save(state) {
    state.updatedAt = Date.now();
    const raw = JSON.stringify(state);
    memory = raw;
    try { window.localStorage.setItem(KEY, raw); } catch (e) { /* ใช้ memory แทน */ }
  }

  function clear() {
    memory = null;
    try { window.localStorage.removeItem(KEY); } catch (e) { /* ไม่มี storage */ }
  }

  // ข้อมูลที่ค้างเกินเวลาจะถูกลบ เพื่อไม่ให้คนถัดไปเห็นข้อมูลเดิม
  function load(ttlMinutes) {
    let raw = memory;
    try { raw = window.localStorage.getItem(KEY) || raw; } catch (e) { /* ใช้ memory */ }
    if (!raw) return emptyState();
    try {
      const saved = JSON.parse(raw);
      if (saved.version !== 2 || Date.now() - saved.updatedAt > ttlMinutes * 60000) {
        clear();
        return emptyState();
      }
      const base = emptyState();
      return Object.assign(base, saved, {
        profile: Object.assign(base.profile, saved.profile)
      });
    } catch (e) {
      clear();
      return emptyState();
    }
  }

  App.data = { KEY, emptyState, calcAge, needsLife, needsHealth, coverageFor, hasData, save, load, clear };
  if (typeof module !== 'undefined') module.exports = App.data;
})(window.App);
