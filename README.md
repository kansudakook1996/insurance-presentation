# Interactive Insurance Presentation (ตัวแทนอลิอันซ์ อยุธยา)

เว็บแอปช่วยสำรวจความต้องการประกันชีวิตและสุขภาพของลูกค้า ไม่ใช่ระบบขายประกันหรือคำนวณเบี้ย

## เปิดออนไลน์
https://kansudakook1996.github.io/insurance-presentation/

แก้ไฟล์แล้ว commit และ push ขึ้น `main` หน้าเว็บจะอัปเดตเองในไม่กี่นาที

## วิธีเปิดใช้งานในเครื่อง
- ง่ายที่สุด: ดับเบิลคลิก `index.html`
- หรือใช้ local server (ต้องมี Node.js): `node tools/serve.js` แล้วเปิด http://localhost:5173

## ก่อนใช้กับลูกค้าจริง
1. ชื่อและเลขที่ใบอนุญาตใส่แล้ว ถ้าต้องการเบอร์โทร/LINE/อีเมล ใส่ใน `data/insurance-content.json` ส่วน `agent`
2. รัน `node tools/build-content.js`
3. ส่งให้บริษัทตรวจอนุมัติสื่อการขายตามระเบียบของบริษัท/คปภ.
4. ตรวจลิงก์และเนื้อหากับเอกสารผลิตภัณฑ์ปัจจุบัน แล้วอัปเดต `meta.verifiedOn`

## การแก้เนื้อหา
แก้ที่ `data/insurance-content.json` เท่านั้น แล้วรัน `node tools/build-content.js` (ห้ามแก้ `js/content.js` ตรง ๆ)

## การรับข้อมูลจากลูกค้า
หน้าสรุป > "ส่งข้อมูลให้ตัวแทน" > ติ๊กยินยอม > คัดลอกข้อความ / ดาวน์โหลด JSON / แชร์ (ถ้าอุปกรณ์รองรับ)
หรือ "พิมพ์สรุป / Save as PDF"

## ทดสอบ
`node --test tests/*.test.js`

## โครงสร้าง
```
index.html
css/fonts.css, style.css, responsive.css   (design system, จอใหญ่ และการพิมพ์)
js/content.js     สร้างจาก data/ (อัตโนมัติ)
js/icons.js       ไอคอน
js/data.js        โครงสร้างข้อมูล อายุ Local Storage
js/form.js        การ์ดตัวเลือก และ validation
js/navigation.js  ลำดับหน้า
js/summary.js     สรุปและส่งออก
js/app.js         แสดงผลหน้าและ event
data/insurance-content.json
assets/  tools/  tests/
```
