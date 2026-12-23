// ลำดับหน้า การข้ามหน้าที่ไม่เกี่ยวข้อง และความคืบหน้า
window.App = window.App || {};
(function (App) {
  const STEPS = [
    { id: 'profile', label: 'ข้อมูลเบื้องต้น' },
    { id: 'goals', label: 'สิ่งที่สำคัญกับคุณ' },
    { id: 'coverage', label: 'ความคุ้มครองที่สนใจ' },
    { id: 'budget', label: 'งบและประกันที่มี' },
    { id: 'summary', label: 'สรุปผล' }
  ];
  const OTHER = ['welcome', 'info'];

  const active = (s) => STEPS.filter((p) => !p.when || p.when(s));

  const firstInvalid = (s) => active(s).find((p) => Object.keys(App.form.validate(p.id, s)).length);

  // ป้องกันการเปิดหน้าลึกโดยตรง: พาไปหน้าแรกที่ยังกรอกไม่ครบ
  function resolve(target, s) {
    if (OTHER.includes(target)) return target;
    const list = active(s);
    const idx = list.findIndex((p) => p.id === target);
    if (idx < 0) return 'welcome';
    const bad = list.slice(0, idx).find((p) => Object.keys(App.form.validate(p.id, s)).length);
    return bad ? bad.id : target;
  }

  function step(from, delta, s) {
    const list = active(s);
    const idx = list.findIndex((p) => p.id === from) + delta;
    if (idx < 0) return 'welcome';
    return list[Math.min(idx, list.length - 1)].id;
  }

  function progress(page, s) {
    const list = active(s);
    const i = list.findIndex((p) => p.id === page);
    if (i < 0) return null;
    return { index: i + 1, total: list.length, label: list[i].label, percent: Math.round(((i + 1) / list.length) * 100) };
  }

  App.nav = { STEPS, active, firstInvalid, resolve, step, progress };
  if (typeof module !== 'undefined') module.exports = App.nav;
})(window.App);
