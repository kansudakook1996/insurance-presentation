// รัน: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

global.window = {};
const C = require('../js/content.js');
const data = require('../js/data.js');
const form = require('../js/form.js');
const summary = require('../js/summary.js');
const nav = require('../js/navigation.js');

const today = new Date(2026, 11, 23);
const filled = () => Object.assign(data.emptyState(), {
  consent: true,
  profile: { nickname: 'ทดสอบ', birthdate: '1990-12-24', gender: 'na', family: [] },
  goals: ['both'], coverage: ['death', 'ipd'], budget: 'b3', existing: ['welfare']
});

test('content.js ตรงกับ insurance-content.json', () => {
  const json = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/insurance-content.json'), 'utf8'));
  assert.deepStrictEqual(C, json);
});

test('คำนวณอายุ', () => {
  assert.strictEqual(data.calcAge('1990-12-23', today), 36);
  assert.strictEqual(data.calcAge('1990-12-24', today), 35);
  assert.strictEqual(data.calcAge('2027-01-01', today), null);
  assert.strictEqual(data.calcAge('2001-02-29', today), null);
  assert.strictEqual(data.calcAge('', today), null);
});

test('validation', () => {
  const empty = data.emptyState();
  assert.deepStrictEqual(Object.keys(form.validate('profile', empty, today)).sort(), ['birthdate', 'consent', 'gender', 'nickname']);
  const minor = filled();
  minor.profile.birthdate = '2015-01-01';
  assert.ok(form.validate('profile', minor, today).guardianConsent);
  const budget = filled();
  budget.budget = '';
  budget.existing = [];
  assert.deepStrictEqual(Object.keys(form.validate('budget', budget)).sort(), ['budget', 'existing']);
  nav.STEPS.forEach((s) => assert.deepStrictEqual(form.validate(s.id, filled(), today), {}, s.id));
});

test('ตัวเลือก exclusive', () => {
  assert.deepStrictEqual(form.toggle(['life', 'ipd'], 'none', true, ['none']), ['none']);
  assert.deepStrictEqual(form.toggle(['none'], 'life', true, ['none']), ['life']);
});

test('ลำดับหน้า และกันเปิดหน้าลึก', () => {
  const s = filled();
  assert.strictEqual(nav.active(s).length, 5);
  assert.strictEqual(nav.step('goals', 1, s), 'coverage');
  assert.strictEqual(nav.step('budget', -1, s), 'coverage');
  assert.strictEqual(nav.resolve('summary', data.emptyState()), 'profile');
  assert.strictEqual(nav.resolve('summary', s), 'summary');
  assert.strictEqual(nav.resolve('nope', s), 'welcome');
});

test('สรุป 5 หัวข้อ และไม่เอาคำตอบที่ไม่ตรงเป้าหมาย', () => {
  const s = filled();
  assert.strictEqual(summary.build(s, C, today).length, 5);
  s.goals = ['life'];
  const out = summary.toText(summary.build(s, C, today), C);
  assert.ok(out.includes('35 ปี'));
  assert.ok(!out.includes('IPD ผู้ป่วยใน'));
  assert.deepStrictEqual(summary.toPayload(s, summary.build(s, C, today), C, today).answers.coverage, ['death']);
});

test('เปลี่ยนเป้าหมายแล้วต้องเลือกความคุ้มครองใหม่', () => {
  const s = filled();
  s.coverage = ['ipd'];
  s.goals = ['life'];
  assert.ok(form.validate('coverage', s).coverage);
});

test('ตัดบรรทัดรูปสรุปได้โดยข้อความไม่หาย', () => {
  const image = require('../js/image.js');
  const lines = image.wrap('สรุปความต้องการความคุ้มครอง ของคุณ', 10, (s) => s.length);
  assert.ok(lines.length > 1);
  assert.strictEqual(lines.join('').replace(/ /g, ''), 'สรุปความต้องการความคุ้มครองของคุณ');
});
