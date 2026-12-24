// สรุปผล และการส่งออก (PDF ผ่านการพิมพ์, JSON, ข้อความ, แชร์ไฟล์)
window.App = window.App || {};
(function (App) {
  const NONE = '—';

  const pick = (list, ids) => list.filter((o) => ids.includes(o.id)).map((o) => o.label);
  const one = (list, id) => (list.find((o) => o.id === id) || {}).label || '';

  function thaiDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function build(s, C, today = new Date()) {
    const age = App.data.calcAge(s.profile.birthdate, today);
    return [
      { id: 'profile', title: 'ข้อมูลเบื้องต้น', icon: 'user', page: 'profile', rows: [
        ['ชื่อที่เรียก', s.profile.nickname.trim()],
        ['วันเกิด', s.profile.birthdate ? thaiDate(s.profile.birthdate) : ''],
        ['อายุเบื้องต้น', age === null ? '' : `${age} ปี`],
        ['เพศ', one(C.genders, s.profile.gender)],
        ['สถานะครอบครัว', pick(C.family, s.profile.family)]
      ] },
      { id: 'goals', title: 'อยากให้ประกันดูแลเรื่อง', icon: 'shield', page: 'goals', rows: [
        ['แนวทาง', pick(C.goals, s.goals)]
      ] },
      { id: 'coverage', title: 'ความคุ้มครองที่สนใจ', icon: 'heart', page: 'coverage', rows: [
        ['ที่เลือก', pick(App.data.coverageFor(s, C), s.coverage)]
      ] },
      { id: 'budget', title: 'งบประมาณ', icon: 'wallet', page: 'budget', rows: [
        ['งบที่สะดวก', one(C.budgets, s.budget)]
      ] },
      { id: 'existing', title: 'ประกันที่มีอยู่แล้ว', icon: 'doc', page: 'budget', rows: [
        ['สิทธิ / กรมธรรม์', pick(C.existing, s.existing)]
      ] }
    ].map((sec) => Object.assign(sec, {
      rows: sec.rows.map(([label, value]) => ({
        label,
        value: (Array.isArray(value) ? value.length : value) ? value : NONE
      }))
    }));
  }

  function toText(sections, C) {
    const lines = ['สรุปความต้องการความคุ้มครอง', ''];
    sections.forEach((sec, i) => {
      lines.push(`${i + 1}. ${sec.title}`);
      sec.rows.forEach((r) => lines.push(`   ${r.label}: ${[].concat(r.value).join(' / ')}`));
    });
    lines.push('', 'หมายเหตุ');
    C.disclaimers.forEach((d) => lines.push('- ' + d));
    return lines.join('\n');
  }

  function toPayload(s, sections, C, now = new Date()) {
    return {
      schema: 'insurance-needs-assessment/2',
      contentVersion: C.meta.contentVersion,
      exportedAt: now.toISOString(),
      consent: {
        assessment: s.consent, assessmentAt: s.consentAt,
        guardian: s.guardianConsent, shareWithAgent: true, shareAt: now.toISOString()
      },
      summary: sections.map(({ id, title, rows }) => ({ id, title, rows })),
      answers: {
        profile: s.profile, goals: s.goals,
        coverage: App.data.coverageFor(s, C).map((o) => o.id).filter((id) => s.coverage.includes(id)),
        budget: s.budget, existing: s.existing
      }
    };
  }

  function fileName(now = new Date()) {
    const p = (n) => String(n).padStart(2, '0');
    // ไม่ใส่ชื่อลูกค้าในชื่อไฟล์
    return `needs-summary-${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}-${p(now.getHours())}${p(now.getMinutes())}.json`;
  }

  function download(name, text, type) {
    downloadBlob(name, new Blob([text], { type }));
  }

  function downloadBlob(name, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // จุดต่อระบบส่งข้อมูลในอนาคต: ตั้ง settings.submitEndpoint แล้วเรียก App.summary.send
  // เวอร์ชันแรกไม่ส่งข้อมูลออกจากเครื่องเอง
  async function send(payload, C) {
    if (!C.settings.submitEndpoint) return { sent: false };
    const res = await fetch(C.settings.submitEndpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return { sent: true };
  }

  App.summary = { build, toText, toPayload, fileName, download, downloadBlob, send, thaiDate };
  if (typeof module !== 'undefined') module.exports = App.summary;
})(window.App);
