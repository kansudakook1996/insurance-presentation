// แสดงผลแต่ละหน้า และจัดการเหตุการณ์ทั้งหมด
(function (App) {
  const C = window.APP_CONTENT;
  const { esc, choice } = App.form;
  const { data, nav, summary, icon } = App;

  const $ = (sel) => document.querySelector(sel);
  const view = $('#view');
  const dialog = $('#dialog');

  let state = data.load(C.settings.draftTtlMinutes);
  let page = 'welcome';
  let editing = false; // มาจากปุ่มแก้ไขในหน้าสรุป

  const persist = () => data.save(state);
  const head = (eyebrow, title, text) => `<header class="page-head">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<h1>${title}</h1>${text ? `<p class="lead">${text}</p>` : ''}</header>`;
  const error = (name) => `<p class="error" data-error="${name}" role="alert" hidden></p>`;
  const unconfirmed = `<p class="note">รายละเอียดเฉพาะแบบประกัน: ${esc(C.meta.fallback)}</p>`;
  const iconBox = (name) => `<span class="icon-box">${icon(name)}</span>`;

  function agentCard() {
    const a = C.agent;
    const lines = [['ตัวแทน', a.name], ['เลขที่ใบอนุญาต', a.licenseNo], ['โทร', a.phone], ['LINE', a.lineId], ['อีเมล', a.email]]
      .filter(([, v]) => v).map(([k, v]) => `<li><b>${k}:</b> ${esc(v)}</li>`).join('');
    return lines ? `<section class="panel agent"><h2>ตัวแทนของคุณ</h2><ul class="plain">${lines}</ul></section>` : '';
  }

  const pages = {
    welcome() {
      return `<section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">สำรวจความต้องการด้านความคุ้มครอง</p>
          <h1>เพราะความห่วงใย...<br>คือสิ่งที่เราอยากดูแล</h1>
          <p class="lead">มาร่วมสำรวจความต้องการด้านความคุ้มครอง เพื่อวางแผนดูแลตัวคุณและคนที่คุณรักในแบบที่เหมาะสม</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary btn-large" data-action="start">เริ่มต้นวางแผนความคุ้มครอง</button>
            <button type="button" class="btn btn-secondary btn-large" data-go="info">ดูข้อมูลเกี่ยวกับประกัน</button>
            ${data.hasData(state) ? '<button type="button" class="btn btn-ghost" data-action="resume">ทำต่อจากที่ค้างไว้</button>' : ''}
          </div>
          <p class="note">ใช้เวลาไม่นาน ไม่มีข้อผูกมัดในการซื้อ ข้อมูลอยู่ในเครื่องนี้และไม่ถูกส่งออกอัตโนมัติ</p>
          ${C.agent.name ? `<p class="note">ตัวแทน: ${esc(C.agent.name)}${C.agent.licenseNo ? ` • เลขที่ใบอนุญาต ${esc(C.agent.licenseNo)}` : ''}</p>` : ''}
        </div>
        <img class="hero-art" src="assets/images/family.svg" alt="ภาพครอบครัวอยู่ใต้ร่มอย่างอบอุ่น" width="480" height="400">
      </section>`;
    },

    info() {
      const rows = [
        ['ดูแลเรื่องอะไร', 'คนข้างหลังและเป้าหมายระยะยาว', 'ค่าใช้จ่ายเมื่อเจ็บป่วยหรือบาดเจ็บ'],
        ['ใครได้ประโยชน์หลัก', 'ผู้รับประโยชน์ (กรณีเสียชีวิต)', 'ผู้เอาประกันภัยเอง'],
        ['ตัวอย่างคำถาม', 'ถ้าเราไม่อยู่ ครอบครัวต้องใช้เงินเท่าไร', 'ถ้าต้องนอนโรงพยาบาล ใครจ่ายส่วนเกินสวัสดิการ']
      ];
      return head('ข้อมูลทั่วไป', 'รู้จักประกันแบบเข้าใจง่าย', 'ส่วนนี้เป็นความรู้ทั่วไป ไม่ใช่ข้อเสนอหรือรายละเอียดของผลิตภัณฑ์ใด') + `
        <div class="grid two">
          ${rows.map(([q, life, health]) => `<section class="panel"><h2>${q}</h2>
            <p><span class="tag">ประกันชีวิต</span> ${life}</p><p><span class="tag pink">ประกันสุขภาพ</span> ${health}</p></section>`).join('')}
          <section class="panel"><h2>สัญญาหลัก กับ สัญญาเพิ่มเติม</h2><p><b>สัญญาหลัก</b> คือกรมธรรม์ที่เป็นฐานของความคุ้มครอง <b>สัญญาเพิ่มเติม (Rider)</b> คือส่วนเสริมที่ต้องซื้อแนบกับสัญญาหลักตามเกณฑ์บริษัท และมีเบี้ยแยกต่างหาก ความคุ้มครองสุขภาพบางแบบเป็นสัญญาเพิ่มเติม บางแบบเป็นกรมธรรม์แยก</p></section>
          ${ipdOpdExplain()}
          <section class="panel"><h2>เรื่องที่ควรถามก่อนตัดสินใจ</h2><ul>
            <li>ระยะเวลารอคอยของแต่ละความคุ้มครอง</li><li>ข้อยกเว้น และโรคหรืออาการที่เป็นมาก่อนทำประกัน</li>
            <li>วงเงินย่อยแต่ละรายการ และส่วนที่ต้องจ่ายเอง</li><li>การต่ออายุและการปรับเบี้ยตามอายุ</li>
            <li>ควรแจ้งข้อมูลสุขภาพตามจริงในใบคำขอ เพราะมีผลต่อความคุ้มครอง</li></ul></section>
        </div>
        <section class="panel official"><h2>ข้อมูลผลิตภัณฑ์จริงจากบริษัท</h2>
          <p>ดูแบบประกันที่เสนอขายปัจจุบันได้จากเว็บไซต์ทางการ (ตรวจลิงก์ล่าสุด ${summary.thaiDate(C.meta.verifiedOn)})</p>
          <ul class="links">${C.official.links.map((l) => `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a></li>`).join('')}</ul>
          <p>${C.official.phones.map((p) => `${esc(p.label)} โทร <a href="tel:${p.number}">${p.number}</a>`).join(' • ')}</p>
          ${unconfirmed}
        </section>
        ${disclaimers()}${agentCard()}
        <div class="center">
          <button type="button" class="btn btn-primary btn-large" data-action="start">เริ่มต้นวางแผนความคุ้มครอง</button>
          <button type="button" class="btn btn-ghost" data-go="welcome">กลับหน้าแรก</button>
        </div>`;
    },

    profile() {
      const p = state.profile;
      return head('เรามารู้จักกันก่อน', 'ข้อมูลเบื้องต้นของคุณ', 'กรอกเท่าที่จำเป็น ช่องที่มี "ไม่บังคับ" ข้ามได้') + `
        <section class="panel consent">
          <h2>${icon('shield')} การเก็บข้อมูลของคุณ</h2>
          <p>เราเก็บชื่อเรียก วันเกิด เพศ และความสนใจด้านประกัน <b>เพื่อสรุปความต้องการและให้ตัวแทนใช้จัดทำข้อเสนอ</b> เท่านั้น ข้อมูลถูกเก็บในเบราว์เซอร์ของเครื่องนี้ (ลบอัตโนมัติเมื่อไม่ใช้งานเกิน ${C.settings.draftTtlMinutes / 60} ชั่วโมง) และจะส่งให้ตัวแทนเมื่อคุณกดยินยอมส่งเท่านั้น คุณกด "ล้างข้อมูล" ได้ทุกเมื่อ แบบสำรวจนี้ไม่ถามประวัติการเจ็บป่วย</p>
          <label class="check"><input type="checkbox" name="consent"${state.consent ? ' checked' : ''}> <span>ฉันอ่านแล้ว และยินยอมให้ใช้ข้อมูลตามวัตถุประสงค์ข้างต้น</span></label>
          ${error('consent')}
        </section>
        <fieldset class="panel fields" id="profile-fields"${state.consent ? '' : ' disabled'}>
          <legend class="sr-only">ข้อมูลส่วนตัว</legend>
          <label class="field">ชื่อเล่นหรือชื่อที่ต้องการให้เรียก
            <input type="text" name="nickname" maxlength="40" autocomplete="off" value="${esc(p.nickname)}" placeholder="เช่น คุณแอน"></label>
          ${error('nickname')}
          <label class="field">วัน / เดือน / ปีเกิด <small>(ปฏิทินอาจแสดงเป็นปี ค.ศ.)</small>
            <input type="date" name="birthdate" min="1910-01-01" max="${todayIso()}" autocomplete="off" value="${esc(p.birthdate)}"></label>
          <p class="age" id="age" aria-live="polite"></p>
          ${error('birthdate')}
          <div id="guardian" hidden><label class="check"><input type="checkbox" name="guardianConsent"${state.guardianConsent ? ' checked' : ''}> <span>ผู้ปกครองรับทราบและร่วมให้ความยินยอมแล้ว</span></label>${error('guardianConsent')}</div>
          <div class="field" role="radiogroup" aria-label="เพศ">เพศ
            <div class="chips">${C.genders.map((g) => choice({ type: 'radio', name: 'gender', value: g.id, checked: p.gender === g.id, cls: 'chip', body: g.label })).join('')}</div></div>
          ${error('gender')}
          <div class="field" role="group" aria-label="สถานะครอบครัว">สถานะครอบครัว <small>(ไม่บังคับ เลือกได้หลายข้อ)</small>
            <div class="chips">${C.family.map((f) => choice({ type: 'checkbox', name: 'family', value: f.id, checked: p.family.includes(f.id), cls: 'chip', body: f.label })).join('')}</div></div>
        </fieldset>`;
    },

    goals() {
      const name = state.profile.nickname.trim();
      return head(name ? `สวัสดี ${esc(name)}` : '', 'ถ้าจะเลือกทำประกัน คุณอยากให้ประกันช่วยดูแลเรื่องไหนมากที่สุด?', 'แตะการ์ดที่ตรงใจ') +
        error('goals') + `<div class="grid three">${C.goals.map((g) => choice({
          type: 'checkbox', name: 'goals', value: g.id, checked: state.goals.includes(g.id), cls: 'card tall',
          body: `${iconBox(g.icon)}<strong>${g.label}</strong><em>“${g.quote}”</em>`
        })).join('')}</div>`;
    },

    coverage() {
      return head('ความคุ้มครองที่สนใจ', 'อยากให้ดูแลส่วนไหนบ้าง?', 'แตะการ์ดที่สนใจ เลือกได้หลายข้อ') + error('coverage') +
        `<div class="grid three">${data.coverageFor(state, C).map((o) => choice({
          type: 'checkbox', name: 'coverage', value: o.id, checked: state.coverage.includes(o.id), cls: 'card',
          body: `${iconBox(o.icon)}<strong>${o.label}</strong><span>${o.desc}</span>`
        })).join('')}</div>` +
        (data.needsHealth(state) ? `<div class="grid two">${ipdOpdExplain()}</div>` : '') +
        `<p class="note">บางรายการเป็นสัญญาเพิ่มเติมที่ต้องซื้อแนบกับสัญญาหลัก และไม่ใช่ทุกแบบประกันจะมีครบ</p>${unconfirmed}`;
    },

    budget() {
      return head('งบและประกันที่มี', 'งบประมาณเบี้ยประกันที่คุณสะดวกจ่าย', 'เลือกตามที่สบายใจ ไม่ต้องฝืน') + error('budget') +
        `<div class="grid four">${C.budgets.map((b) => choice({ type: 'radio', name: 'budget', value: b.id, checked: state.budget === b.id, cls: 'card mini', body: `<strong>${b.label}</strong>` })).join('')}</div>
        <p class="note">งบประมาณเป็นเพียงความสามารถในการจ่ายเบื้องต้น ไม่ใช่การยืนยันราคาเบี้ยประกันจริง</p>
        <section class="panel">
          <h2>ปัจจุบันคุณมีประกันอะไรอยู่แล้วบ้าง?</h2>
          <div class="chips">${C.existing.map((o) => choice({ type: 'checkbox', name: 'existing', value: o.id, checked: state.existing.includes(o.id), cls: 'chip', body: o.label })).join('')}</div>
        </section>${error('existing')}`;
    },

    summary() {
      const sections = summary.build(state, C);
      const value = (v) => Array.isArray(v) ? `<ul>${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : esc(v);
      return head('สรุปผล', `ความต้องการของ ${esc(state.profile.nickname.trim())}`, `จัดทำเมื่อ ${new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })}`) +
        `<div class="grid three summary-grid">${sections.map((s, i) => `<section class="panel summary-card">
          <h2>${iconBox(s.icon)} <span>${i + 1}. ${s.title}</span></h2>
          <dl>${s.rows.map((r) => `<div><dt>${r.label}</dt><dd>${value(r.value)}</dd></div>`).join('')}</dl>
          <button type="button" class="link no-print" data-edit="${s.page}">แก้ไข<span class="sr-only"> ${s.title}</span></button>
        </section>`).join('')}</div>
        <div class="summary-actions no-print">
          <button type="button" class="btn btn-secondary" data-action="prev">ย้อนกลับไปแก้ไข</button>
          <button type="button" class="btn btn-secondary" data-action="reset">เริ่มใหม่</button>
          <button type="button" class="btn btn-primary" data-action="image">บันทึกเป็นรูปภาพ</button>
        </div>
        ${disclaimers()}${agentCard()}`;
    }
  };

  function ipdOpdExplain() {
    return `<section class="panel"><h2>${icon('bed')} IPD คือ "ผู้ป่วยใน"</h2><p>ต้องเข้าพักรักษาตัวในโรงพยาบาลตามเกณฑ์ที่กรมธรรม์กำหนด เช่น ป่วยจนแพทย์ให้นอนโรงพยาบาล หรือผ่าตัด</p></section>
      <section class="panel"><h2>${icon('stethoscope')} OPD คือ "ผู้ป่วยนอก"</h2><p>พบแพทย์ รับยา แล้วกลับบ้านได้ <b>OPD ไม่ได้รวมอยู่ในทุกแผน IPD โดยอัตโนมัติ</b> หลายแบบต้องซื้อเพิ่ม กรุณาตรวจสอบกับตัวแทน</p></section>`;
  }

  function disclaimers() {
    return `<section class="disclaimer"><h2>โปรดทราบ</h2><ul>${C.disclaimers.map((d) => `<li>${d}</li>`).join('')}</ul></section>`;
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // ส่วนที่เปลี่ยนตามคำตอบโดยไม่ต้องวาดหน้าใหม่
  function syncView() {
    if (page === 'profile') {
      const age = data.calcAge(state.profile.birthdate);
      $('#age').textContent = age === null || age > 110 ? '' : `อายุเบื้องต้น ${age} ปี • เกิด ${summary.thaiDate(state.profile.birthdate)}`;
      $('#guardian').hidden = !(age !== null && age < 20);
      $('#profile-fields').disabled = !state.consent;
    }
    const lists = { goals: state.goals, coverage: state.coverage, existing: state.existing, family: state.profile.family };
    Object.entries(lists).forEach(([name, list]) => {
      view.querySelectorAll(`input[name="${name}"]`).forEach((el) => { el.checked = list.includes(el.value); });
    });
  }

  function showErrors(errors) {
    view.querySelectorAll('[data-error]').forEach((el) => {
      const msg = errors[el.dataset.error];
      el.textContent = msg || '';
      el.hidden = !msg;
    });
  }

  function render() {
    view.innerHTML = pages[page]();
    view.className = 'page-' + page;
    void view.offsetWidth; // เริ่ม animation ใหม่
    view.classList.add('enter');

    const prog = nav.progress(page, state);
    $('#progress').hidden = !prog;
    if (prog) {
      $('#progress-label').textContent = prog.label;
      $('#progress-count').textContent = `${prog.index} / ${prog.total}`;
      $('#progress-fill').style.width = prog.percent + '%';
      $('#progress-track').setAttribute('aria-valuenow', prog.percent);
    }
    $('#actions').hidden = !prog || page === 'summary';
    $('[data-action="next"]').textContent = editing && !nav.firstInvalid(state) ? 'กลับไปหน้าสรุป' : page === 'budget' ? 'ดูสรุปผล' : 'ถัดไป';
    syncView();
    window.scrollTo(0, 0);
  }

  function go(target) {
    const next = nav.resolve(target, state);
    if (location.hash === '#' + next) { page = next; render(); } else location.hash = next;
  }

  window.addEventListener('hashchange', () => {
    const wanted = location.hash.slice(1) || 'welcome';
    const next = nav.resolve(wanted, state);
    if (next !== wanted) { location.replace('#' + next); return; }
    page = next;
    if (page === 'summary' || page === 'welcome') editing = false;
    if (dialog.open) dialog.close();
    render();
    view.focus({ preventScroll: true });
  });

  function openDialog(title, bodyHtml, buttons) {
    $('#dialog-title').textContent = title;
    $('#dialog-body').innerHTML = bodyHtml;
    const bar = $('#dialog-actions');
    bar.innerHTML = '';
    buttons.forEach(({ label, cls, id, keepOpen, run }) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn ' + (cls || 'btn-secondary');
      b.textContent = label;
      if (id) b.id = id;
      b.addEventListener('click', () => { if (!keepOpen) dialog.close(); if (run) run(); });
      bar.appendChild(b);
    });
    dialog.showModal();
  }

  function reset(then) {
    data.clear();
    state = data.emptyState();
    editing = false;
    go(then);
  }

  function start() {
    if (!data.hasData(state)) { reset('profile'); return; }
    openDialog('เริ่มแบบสำรวจใหม่?', '<p>มีข้อมูลที่ทำค้างไว้ในเครื่องนี้ การเริ่มใหม่จะลบข้อมูลเดิมทั้งหมด</p>', [
      { label: 'ยกเลิก' },
      { label: 'ลบและเริ่มใหม่', cls: 'btn-primary', run: () => reset('profile') }
    ]);
  }

  function imageDialog() {
    App.image.loadFonts();
    const canShare = !!(navigator.canShare && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] }));
    openDialog('บันทึกเป็นรูปภาพ', `
      <p>บันทึกสรุปนี้เป็นรูป แล้วกดส่งให้ตัวแทนด้วยตัวเอง เช่น ทาง LINE ระบบไม่ส่งข้อมูลออกไปเอง</p>
      <label class="check"><input type="checkbox" id="share-consent"> <span>ฉันยินยอมให้ตัวแทนประกันชีวิตได้รับและใช้ข้อมูลนี้ เพื่อติดต่อและจัดทำข้อเสนอประกัน</span></label>
      <p class="error" id="share-error" role="alert" hidden>กรุณาติ๊กยินยอมก่อน</p>
      <p class="note" id="share-status" role="status"></p>
      <img id="image-preview" class="image-preview" alt="รูปสรุปความต้องการความคุ้มครอง" hidden>`, [
      { label: 'ปิด' },
      { label: 'บันทึกรูป', cls: canShare ? 'btn-secondary' : 'btn-primary', keepOpen: true, run: () => withConsent(saveImage) },
      ...(canShare ? [{ label: 'ส่งรูปให้ตัวแทน', cls: 'btn-primary', keepOpen: true, run: () => withConsent(shareImage) }] : [])
    ]);
  }

  async function makeImage() {
    await App.image.loadFonts();
    const agent = C.agent;
    const canvas = App.image.draw(summary.build(state, C), {
      name: state.profile.nickname.trim(),
      date: summary.thaiDate(todayIso()),
      agent: `ตัวแทน: ${agent.name} • เลขที่ใบอนุญาต ${agent.licenseNo}`,
      disclaimers: C.disclaimers
    });
    const url = canvas.toDataURL('image/png');
    const preview = $('#image-preview');
    preview.src = url;
    preview.hidden = false;
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    return { blob, name: summary.fileName().replace(/json$/, 'png') };
  }

  async function saveImage() {
    try {
      const { blob, name } = await makeImage();
      summary.downloadBlob(name, blob);
      status('บันทึกรูปแล้ว ส่งให้ตัวแทนได้เลย ถ้าไม่พบรูป ให้กดค้างที่รูปด้านล่างแล้วเลือกบันทึก');
    } catch (e) {
      status('สร้างรูปไม่ได้ กรุณาใช้การจับภาพหน้าจอแทน');
    }
  }

  async function shareImage() {
    try {
      const { blob, name } = await makeImage();
      await navigator.share({ files: [new File([blob], name, { type: 'image/png' })] });
      status('เลือกแชทของตัวแทน แล้วกดส่งได้เลย');
    } catch (e) {
      status(e.name === 'AbortError' ? 'ยกเลิกการแชร์' : 'แชร์ไม่ได้ กรุณากดบันทึกรูป');
    }
  }

  function withConsent(fn) {
    const ok = $('#share-consent').checked;
    $('#share-error').hidden = ok;
    if (ok) fn();
  }

  const status = (msg) => { $('#share-status').textContent = msg; };

  const actions = {
    start,
    resume: () => go((nav.firstInvalid(state) || { id: 'summary' }).id),
    home: () => go('welcome'),
    reset: () => openDialog('ล้างข้อมูลทั้งหมด?', '<p>คำตอบทั้งหมดในเครื่องนี้จะถูกลบ และกู้คืนไม่ได้</p>', [
      { label: 'ยกเลิก' },
      { label: 'ล้างข้อมูล', cls: 'btn-primary', run: () => reset('welcome') }
    ]),
    prev: () => go(nav.step(page, -1, state)),
    next() {
      const errors = App.form.validate(page, state);
      showErrors(errors);
      if (Object.keys(errors).length) {
        const first = view.querySelector('[data-error]:not([hidden])');
        if (first) first.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }
      if (editing) {
        const bad = nav.firstInvalid(state);
        go(bad ? bad.id : 'summary');
      } else go(nav.step(page, 1, state));
    },
    image: imageDialog
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.action) actions[btn.dataset.action]();
    else if (btn.dataset.go) go(btn.dataset.go);
    else if (btn.dataset.edit) { editing = true; go(btn.dataset.edit); }
  });

  // ช่องพิมพ์ข้อความ: บันทึกทันที
  view.addEventListener('input', (e) => {
    const { name, value } = e.target;
    if (name !== 'nickname' && name !== 'birthdate') return;
    state.profile[name] = value;
    persist();
    syncView();
  });

  view.addEventListener('change', (e) => {
    const { name, value, checked, type } = e.target;
    if (type !== 'checkbox' && type !== 'radio') return;
    const t = App.form.toggle;
    const exclusive = (list) => list.filter((o) => o.exclusive).map((o) => o.id);
    switch (name) {
      case 'consent': state.consent = checked; state.consentAt = checked ? new Date().toISOString() : ''; break;
      case 'guardianConsent': state.guardianConsent = checked; break;
      case 'gender': state.profile.gender = value; break;
      case 'family': {
        // "โสด" เลือกร่วมกับ "แต่งงาน" ไม่ได้
        let f = t(state.profile.family, value, checked);
        if (checked && value === 'single') f = f.filter((v) => v !== 'married');
        if (checked && value === 'married') f = f.filter((v) => v !== 'single');
        state.profile.family = f;
        break;
      }
      case 'goals':
        state.goals = t(state.goals, value, checked, ['both']);
        break;
      case 'coverage': state.coverage = t(state.coverage, value, checked, exclusive(C.coverage)); break;
      case 'budget': state.budget = value; break;
      case 'existing': state.existing = t(state.existing, value, checked, exclusive(C.existing)); break;
      default: return;
    }
    persist();
    syncView();
    showErrors({});
  });

  // หน้าที่เปิดค้างไว้ก็ต้องลบข้อมูลเมื่อไม่มีการใช้งานเกินเวลา
  function expireIdle() {
    if (data.hasData(state) && Date.now() - state.updatedAt > C.settings.draftTtlMinutes * 60000) {
      if (dialog.open) dialog.close();
      reset("welcome");
    }
  }
  setInterval(expireIdle, 60000);
  document.addEventListener("visibilitychange", expireIdle);

  // เปิดครั้งแรกเริ่มที่หน้าต้อนรับเสมอ เพื่อไม่โชว์ข้อมูลที่ค้างไว้
  history.replaceState(null, '', '#welcome');
  render();
})(window.App);
