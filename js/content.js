// ไฟล์นี้สร้างอัตโนมัติ ห้ามแก้ตรง ๆ: แก้ data/insurance-content.json แล้วรัน node tools/build-content.js
if (typeof window === 'undefined') global.window = {};
window.APP_CONTENT = {
  "meta": {
    "contentVersion": "2.0.0",
    "verifiedOn": "2026-12-23",
    "fallback": "กรุณาสอบถามตัวแทนเพื่อยืนยันรายละเอียด"
  },
  "agent": {
    "name": "กัลย์สุดา",
    "licenseNo": "6901062193",
    "phone": "",
    "lineId": "",
    "email": ""
  },
  "settings": {
    "draftTtlMinutes": 120,
    "submitEndpoint": ""
  },
  "genders": [
    {
      "id": "male",
      "label": "ชาย",
      "icon": "user"
    },
    {
      "id": "female",
      "label": "หญิง",
      "icon": "user"
    },
    {
      "id": "na",
      "label": "ไม่ประสงค์ระบุ",
      "icon": "smile"
    }
  ],
  "family": [
    {
      "id": "single",
      "label": "โสด"
    },
    {
      "id": "married",
      "label": "แต่งงาน"
    },
    {
      "id": "children",
      "label": "มีบุตร"
    },
    {
      "id": "other",
      "label": "อื่น ๆ"
    }
  ],
  "goals": [
    {
      "id": "life",
      "label": "เน้นประกันชีวิต",
      "icon": "family",
      "quote": "อยากสร้างหลักประกันให้คนข้างหลัง หากวันหนึ่งเราไม่สามารถดูแลพวกเขาได้"
    },
    {
      "id": "health",
      "label": "เน้นประกันสุขภาพ",
      "icon": "health",
      "quote": "อยากมีตัวช่วยดูแลค่าใช้จ่ายเมื่อเจ็บป่วย ไม่ต้องกังวลเรื่องค่ารักษาพยาบาลมากเกินไป"
    },
    {
      "id": "both",
      "label": "เน้นทั้งชีวิตและสุขภาพ",
      "icon": "shield",
      "quote": "อยากมีหลักประกันให้คนข้างหลัง พร้อมดูแลตัวเองในวันที่เจ็บป่วย"
    }
  ],
  "budgets": [
    {
      "id": "b1",
      "label": "ไม่เกิน 500 บาท / เดือน"
    },
    {
      "id": "b2",
      "label": "501 – 1,000 บาท / เดือน"
    },
    {
      "id": "b3",
      "label": "1,001 – 2,000 บาท / เดือน"
    },
    {
      "id": "b4",
      "label": "2,001 – 3,000 บาท / เดือน"
    },
    {
      "id": "b5",
      "label": "3,001 – 5,000 บาท / เดือน"
    },
    {
      "id": "b6",
      "label": "5,001 – 10,000 บาท / เดือน"
    },
    {
      "id": "b7",
      "label": "มากกว่า 10,000 บาท / เดือน"
    },
    {
      "id": "advise",
      "label": "ยังไม่กำหนดงบประมาณ ขอคำแนะนำก่อน"
    }
  ],
  "existing": [
    {
      "id": "life",
      "label": "ประกันชีวิต"
    },
    {
      "id": "health",
      "label": "ประกันสุขภาพ"
    },
    {
      "id": "ci-pa",
      "label": "ประกันโรคร้ายแรง / อุบัติเหตุ"
    },
    {
      "id": "welfare",
      "label": "สวัสดิการบริษัท / ประกันสังคม / บัตรทอง"
    },
    {
      "id": "none",
      "label": "ไม่มีประกัน",
      "exclusive": true
    },
    {
      "id": "unsure",
      "label": "ไม่แน่ใจ",
      "exclusive": true
    }
  ],
  "disclaimers": [
    "ข้อมูลนี้เป็นข้อมูลทั่วไปเพื่อสำรวจความต้องการ ไม่ใช่ใบเสนอราคา และไม่ใช่สัญญาประกันภัย",
    "ความคุ้มครอง ข้อจำกัด เงื่อนไข ระยะเวลารอคอย และข้อยกเว้น เป็นไปตามกรมธรรม์ของแต่ละแบบประกัน ไม่ใช่ทุกกรมธรรม์ที่มีความคุ้มครองเหมือนกัน",
    "การรับประกันภัยและการอนุมัติกรมธรรม์ขึ้นอยู่กับหลักเกณฑ์การพิจารณาของบริษัท ไม่มีการรับประกันผลล่วงหน้า",
    "เบี้ยประกันจริงขึ้นอยู่กับอายุ เพศ แบบประกัน ความคุ้มครอง และหลักเกณฑ์การพิจารณารับประกันภัย",
    "ผู้ซื้อควรทำความเข้าใจในรายละเอียดความคุ้มครองและเงื่อนไขก่อนตัดสินใจทำประกันภัยทุกครั้ง"
  ],
  "official": {
    "links": [
      {
        "label": "หน้าหลัก อลิอันซ์ อยุธยา",
        "url": "https://www.allianz.co.th/th_TH.html"
      },
      {
        "label": "ประกันชีวิต",
        "url": "https://www.azay.co.th/th_TH/life-insurance.html"
      },
      {
        "label": "ประกันสุขภาพ",
        "url": "https://www.allianz.co.th/th_TH/health.html"
      },
      {
        "label": "ประกันโรคร้ายแรง",
        "url": "https://www.allianz.co.th/th_TH/health/critical-illness.html"
      },
      {
        "label": "ประกันอุบัติเหตุ",
        "url": "https://www.allianz.co.th/th_TH/life/personal-accident.html"
      },
      {
        "label": "คำชี้แจงเกี่ยวกับข้อมูลส่วนบุคคล",
        "url": "https://www.allianz.co.th/th_TH/privacy-notice.html"
      }
    ],
    "phones": [
      {
        "label": "ประกันชีวิต",
        "number": "1373"
      },
      {
        "label": "ประกันภัย",
        "number": "1292"
      }
    ],
    "products": []
  },
  "coverage": [
    {
      "id": "death",
      "for": [
        "life"
      ],
      "label": "เสียชีวิต / คุ้มครองระยะยาว",
      "icon": "family",
      "desc": "เงินผลประโยชน์ให้คนข้างหลังกรณีเสียชีวิต และความคุ้มครองชีวิตระยะยาว ตามเงื่อนไขกรมธรรม์"
    },
    {
      "id": "saving",
      "for": [
        "life"
      ],
      "label": "ออมทรัพย์ / สะสมทรัพย์",
      "icon": "piggy",
      "desc": "ประกันชีวิตที่มีองค์ประกอบด้านการออม ผลประโยชน์ตามเงื่อนไขกรมธรรม์"
    },
    {
      "id": "ipd",
      "for": [
        "health"
      ],
      "label": "IPD ผู้ป่วยใน",
      "icon": "bed",
      "desc": "ค่ารักษาเมื่อต้องนอนโรงพยาบาล เช่น ค่าห้อง ค่าแพทย์ ค่าผ่าตัด ค่ายา"
    },
    {
      "id": "opd",
      "for": [
        "health"
      ],
      "label": "OPD ผู้ป่วยนอก",
      "icon": "stethoscope",
      "desc": "ค่าตรวจและค่ายาเมื่อไม่ต้องนอนโรงพยาบาล (ไม่ได้รวมอยู่ในทุกแผน IPD)"
    },
    {
      "id": "ci",
      "for": [
        "life",
        "health"
      ],
      "label": "โรคร้ายแรง",
      "icon": "heart",
      "desc": "ความคุ้มครองตามรายชื่อและนิยามโรคร้ายแรงที่แต่ละกรมธรรม์กำหนด"
    },
    {
      "id": "pa",
      "for": [
        "life",
        "health"
      ],
      "label": "อุบัติเหตุ",
      "icon": "bandage",
      "desc": "ค่ารักษา การเสียชีวิต หรือทุพพลภาพจากอุบัติเหตุ ตามเงื่อนไขของแบบประกัน"
    },
    {
      "id": "unsure",
      "for": [
        "life",
        "health"
      ],
      "label": "ยังไม่แน่ใจ",
      "icon": "chat",
      "desc": "อยากให้ตัวแทนช่วยแนะนำ",
      "exclusive": true
    }
  ]
};
if (typeof module !== 'undefined') module.exports = window.APP_CONTENT;
