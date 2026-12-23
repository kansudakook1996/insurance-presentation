// สร้าง js/content.js จาก data/insurance-content.json
// (ใช้ไฟล์ .js เพื่อให้เปิด index.html แบบ file:// ได้ โดยไม่ติดข้อจำกัด fetch)
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const json = JSON.parse(fs.readFileSync(path.join(root, 'data', 'insurance-content.json'), 'utf8'));
const out = '// ไฟล์นี้สร้างอัตโนมัติ ห้ามแก้ตรง ๆ: แก้ data/insurance-content.json แล้วรัน node tools/build-content.js\n' +
  'window.APP_CONTENT = ' + JSON.stringify(json, null, 2) + ';\n' +
  "if (typeof module !== 'undefined') module.exports = window.APP_CONTENT;\n";
fs.writeFileSync(path.join(root, 'js', 'content.js'), out.replace('window.APP_CONTENT = ', "if (typeof window === 'undefined') global.window = {};\nwindow.APP_CONTENT = "));
console.log('built js/content.js');
