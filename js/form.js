// ส่วนประกอบฟอร์ม (การ์ดตัวเลือก) และการตรวจสอบข้อมูล
window.App = window.App || {};
(function (App) {
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  // การ์ดตัวเลือก ใช้ input จริงเพื่อให้กดด้วยคีย์บอร์ด/โปรแกรมอ่านหน้าจอได้
  function choice({ type, name, value, checked, body, cls = 'card' }) {
    return `<label class="choice ${cls}">
      <input type="${type}" name="${name}" value="${esc(value)}"${checked ? ' checked' : ''}>
      <span class="choice-body">${body}</span>
      <span class="tick" aria-hidden="true"></span>
    </label>`;
  }

  // เลือกหลายข้อ โดยข้อที่เป็น exclusive จะล้างข้ออื่น
  function toggle(list, value, checked, exclusiveIds = []) {
    if (!checked) return list.filter((v) => v !== value);
    if (exclusiveIds.includes(value)) return [value];
    return list.filter((v) => v !== value && !exclusiveIds.includes(v)).concat(value);
  }

  // คืน { ชื่อช่อง: ข้อความ } ของหน้านั้น; ว่าง = ผ่าน
  function validate(page, s, today = new Date()) {
    const e = {};
    if (page === 'profile') {
      const age = App.data.calcAge(s.profile.birthdate, today);
      if (!s.consent) e.consent = 'กรุณาอ่านและให้ความยินยอมก่อนกรอกข้อมูล';
      if (!s.profile.nickname.trim()) e.nickname = 'บอกชื่อที่อยากให้เราเรียกหน่อยนะ';
      if (!s.profile.birthdate) e.birthdate = 'กรุณาเลือกวันเกิด';
      else if (age === null || age > 110) e.birthdate = 'วันเกิดไม่ถูกต้อง กรุณาตรวจสอบปี (ค.ศ.)';
      else if (age < 20 && !s.guardianConsent) e.guardianConsent = 'อายุต่ำกว่า 20 ปี ต้องมีผู้ปกครองร่วมให้ความยินยอม';
      if (!s.profile.gender) e.gender = 'กรุณาเลือกเพศ หรือเลือก "ไม่ประสงค์ระบุ"';
    }
    if (page === 'goals' && !s.goals.length) e.goals = 'เลือกอย่างน้อย 1 แนวทางนะ';
    if (page === 'coverage' && !App.data.coverageFor(s, window.APP_CONTENT).some((o) => s.coverage.includes(o.id))) {
      e.coverage = 'เลือกอย่างน้อย 1 ข้อ หรือเลือก "ยังไม่แน่ใจ"';
    }
    if (page === 'budget') {
      if (!s.budget) e.budget = 'เลือกช่วงงบประมาณ หรือเลือกขอคำแนะนำก่อน';
      if (!s.existing.length) e.existing = 'เลือกอย่างน้อย 1 ข้อ (ไม่ทราบให้เลือก "ไม่แน่ใจ")';
    }
    return e;
  }

  App.form = { esc, choice, toggle, validate };
  if (typeof module !== 'undefined') module.exports = App.form;
})(window.App);
