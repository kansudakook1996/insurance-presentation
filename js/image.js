// วาดสรุปผลเป็นรูปภาพ PNG ด้วย canvas (ไม่ใช้ไลบรารี ไม่ส่งข้อมูลออกจากเครื่อง)
window.App = window.App || {};
(function (App) {
  const W = 1080, PAD = 56, INNER = 36;
  const INK = '#273564', LINK = '#406AB2', PINK = '#F188A7', BG = '#F2F9FD', WHITE = '#FFFFFF';
  const HEAD = '"Noto Serif Thai", "IBM Plex Sans Thai Looped", serif';
  const UI = '"Prompt", "IBM Plex Sans Thai Looped", sans-serif';
  const BODY = '"IBM Plex Sans Thai Looped", "Leelawadee UI", sans-serif';

  // ตัดบรรทัดตามคำ (ภาษาไทยไม่เว้นวรรคระหว่างคำ)
  function wrap(text, maxWidth, measure) {
    const words = typeof Intl !== 'undefined' && Intl.Segmenter
      ? Array.from(new Intl.Segmenter('th', { granularity: 'word' }).segment(text), (s) => s.segment)
      : Array.from(text);
    const lines = [];
    let line = '';
    words.forEach((word) => {
      if (line && measure(line + word) > maxWidth) {
        lines.push(line.trimEnd());
        line = word.trimStart();
      } else line += word;
    });
    if (line.trim()) lines.push(line.trimEnd());
    return lines;
  }

  function loadFonts() {
    if (!document.fonts) return Promise.resolve();
    return Promise.all([`600 40px ${HEAD}`, `500 28px ${UI}`, `400 28px ${BODY}`, `600 28px ${BODY}`]
      .map((font) => document.fonts.load(font, 'กขค abc 123').catch(() => [])));
  }

  // info = { name, date, agent, disclaimers }
  function draw(sections, info) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const ops = [];
    let y = PAD;

    // เก็บคำสั่งวาดไว้ก่อน เพื่อรู้ความสูงรวมของรูป
    function text(str, font, color, x, width, lineHeight) {
      ctx.font = font;
      wrap(String(str), width, (s) => ctx.measureText(s).width).forEach((line) => {
        const top = y;
        ops.push(() => { ctx.font = font; ctx.fillStyle = color; ctx.fillText(line, x, top + lineHeight / 2); });
        y += lineHeight;
      });
    }

    text('สรุปความต้องการความคุ้มครอง', `600 46px ${HEAD}`, INK, PAD, W - PAD * 2, 74);
    text(`ของ ${info.name}`, `600 38px ${HEAD}`, INK, PAD, W - PAD * 2, 60);
    text(`จัดทำเมื่อ ${info.date}`, `400 26px ${BODY}`, LINK, PAD, W - PAD * 2, 42);
    y += 24;

    sections.forEach((sec, i) => {
      const top = y, at = ops.length;
      const x = PAD + INNER, width = W - x * 2;
      y += 24;
      text(`${i + 1}. ${sec.title}`, `500 31px ${UI}`, INK, x, width, 50);
      sec.rows.forEach((row) => {
        y += 8;
        text(row.label, `400 23px ${BODY}`, LINK, x, width, 34);
        const list = Array.isArray(row.value);
        [].concat(row.value).forEach((v) => text(list ? `• ${v}` : v, `600 28px ${BODY}`, INK, x, width, 44));
      });
      y += 28;
      const height = y - top;
      // การ์ดต้องวาดก่อนตัวหนังสือ
      ops.splice(at, 0, () => {
        const card = (dx, fill) => {
          const l = PAD + dx, t = top + dx, r = 24, wd = W - PAD * 2;
          ctx.beginPath();
          ctx.moveTo(l + r, t);
          ctx.arcTo(l + wd, t, l + wd, t + height, r);
          ctx.arcTo(l + wd, t + height, l, t + height, r);
          ctx.arcTo(l, t + height, l, t, r);
          ctx.arcTo(l, t, l + wd, t, r);
          ctx.closePath();
          ctx.fillStyle = fill;
          ctx.fill();
        };
        card(6, INK);
        card(0, WHITE);
        ctx.lineWidth = 3;
        ctx.strokeStyle = INK;
        ctx.stroke();
      });
      y += 26;
    });

    y += 6;
    text(info.agent, `500 28px ${UI}`, INK, PAD, W - PAD * 2, 46);
    y += 10;
    info.disclaimers.forEach((d) => text(`• ${d}`, `400 21px ${BODY}`, INK, PAD, W - PAD * 2, 34));
    y += PAD;

    canvas.width = W;
    canvas.height = Math.ceil(y);
    ctx.textBaseline = 'middle';
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, canvas.height);
    ctx.fillStyle = PINK;
    ctx.fillRect(0, 0, W, 16);
    ops.forEach((op) => op());
    return canvas;
  }

  App.image = { wrap, loadFonts, draw };
  if (typeof module !== 'undefined') module.exports = App.image;
})(window.App);
