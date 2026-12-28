import type { Content } from "./en";

// ภาษาไทย: ศัพท์เทคนิคและชื่อโปรดักต์คงเป็นภาษาอังกฤษไว้ ให้อ่านแบบที่คนในวงการพูดกันจริง
export const th: Content = {
  meta: {
    title: "Somboon Zaiphophu (Kaw) — Full‑stack developer",
    description:
      "Full‑stack developer ในกรุงเทพฯ เคยทำ marketplace วัสดุก่อสร้าง แพลตฟอร์ม HR ที่มีผู้ช่วยสั่งงานด้วยเสียง และเครื่องมือด้านการเงินกับอสังหาฯ ทั้งบนเว็บและมือถือ",
  },
  nav: {
    work: "ผลงาน",
    cases: "เคสสตัดดี้",
    about: "เกี่ยวกับผม",
    experience: "ประสบการณ์",
    cta: "ติดต่อผม",
    lang: "English",
    themeLight: "เปลี่ยนเป็นธีมสว่าง",
    themeDark: "เปลี่ยนเป็นธีมมืด",
  },
  hero: {
    pill: "เปิดรับงาน Full-stack · กรุงเทพฯ",
    h1: "ออกแบบและสร้างเว็บโปรดักต์",
    h1b: "ตั้งแต่ต้นจนจบ",
    intro:
      "ผมชื่อ Somboon \"Kaw\" Zaiphophu ตอนนี้เป็น Full‑stack developer ที่ Techflow Solution เคยทำทั้ง marketplace วัสดุก่อสร้าง แพลตฟอร์ม HR ที่คุยกับผู้ช่วยด้วยเสียงได้ และเครื่องมือด้านการเงินกับอสังหาฯ ทั้งบนเว็บและมือถือ",
    ctaWork: "ดูผลงาน",
    ctaContact: "ติดต่อ",
  },
  worked: { label: "เคยทำงานที่", years: "ทำงานจริงมา 2.5 ปีขึ้นไป" },
  work: {
    title: "ผลงานที่คัดมา",
    sub: "4 โปรดักต์ที่ผมร่วมสร้างจนขึ้นใช้งานจริง ตั้งแต่ระบบค้นหาและ data pipeline ไปจนถึงหน้าจอที่คนใช้ทุกวัน",
  },
  alts: {
    heroDash: "หน้าแดชบอร์ดผู้ดูแลระบบของ Ascend360",
    allkonsSeller: "Allkons Seller Center: หน้าจัดการใบเสนอราคาสำหรับร้านวัสดุก่อสร้าง",
    allkonsBuyer: "Allkons Marketplace: แหล่งรวมวัสดุก่อสร้างที่เดียวจบ จัดส่งครบ 77 จังหวัด",
    ascend: "แดชบอร์ด Ascend360 ที่เปิดหน้าต่างผู้ช่วย AI ของ Ascend ไว้",
    assetme: "แดชบอร์ด Asset Me บนเดสก์ท็อป และแอป Asset Me บนมือถือ 2 เครื่อง",
    dealerPortal: "พอร์ทัลดีลเลอร์",
  },
  projects: {
    allkons: {
      name: "Allkons Marketplace",
      kind: "B2B marketplace · Techflow Solution",
      summary:
        "Marketplace วัสดุก่อสร้างแบบครบจบในที่เดียวของไทย ผู้รับเหมาซื้อปูน เหล็ก ท่อ กระเบื้อง จากหลายร้านได้ในที่เดียว และส่งได้ครบ 77 จังหวัด ฝั่งร้านค้าจัดการสินค้า ใบเสนอราคา และคำสั่งซื้อผ่าน Seller Center ผมเป็นคนนำการแยกระบบเดิมออกเป็น service อิสระ",
      highlights: [
        "2 แอป: Marketplace สำหรับผู้ซื้อ และ Seller Center สำหรับร้านค้า",
        "ค้นหาสินค้าด้วย Elasticsearch บน catalog ขนาดใหญ่มาก",
        "Kafka ทำให้ข้อมูลทุก service ตรงกันเสมอ",
        "ระบบราคาและโปรโมชันชุดเดียวที่ใช้ร่วมกันทั้ง 2 ฝั่ง",
      ],
      tags: ["Next.js", "NestJS", "Elasticsearch", "Kafka", "MySQL"],
      links: [
        { label: "Marketplace", href: "https://mbuyer.allkons.com/login" },
        { label: "Seller Center", href: "https://mseller.allkons.com/login" },
      ],
    },
    ascendhr: {
      name: "Ascend360",
      kind: "แพลตฟอร์ม HR และ talent ที่ขับเคลื่อนด้วย AI",
      summary:
        "แพลตฟอร์ม HR ที่ใช้ AI รองรับหลายองค์กรพร้อมกัน ครอบคลุมการสรรหา การวางแผนทีม และการประเมินแบบให้คะแนนตาม attribute ผมสร้างผู้ช่วยที่กรอกฟอร์ม สร้างข้อมูล และค้นข้อมูลให้ได้ จะพิมพ์สั่งหรือพูดสั่งก็ได้",
      highlights: [
        "ผู้ช่วยคุยด้วยเสียงแบบสองทางบน Gemini Live API",
        "ออกแบบมาให้รองรับหลายองค์กรตั้งแต่แรก",
        "ผู้ช่วยกรอกข้อมูลลงฟอร์มจริงได้ ไม่ใช่แค่ตอบแชต",
      ],
      tags: ["Gemini Live API", "Voice AI", "Multi-tenant"],
      links: [{ label: "ascendhr.asia", href: "https://www.ascendhr.asia/" }],
    },
    assetme: {
      name: "Asset Me",
      kind: "PropTech · มือถือ, เว็บ, landing page",
      summary:
        "แพลตฟอร์มอสังหาฯ สำหรับเจ้าของและผู้เช่า ดูพอร์ตห้องทั้งหมด ค่าเช่าและสัญญา แจ้งซ่อม และแดชบอร์ดรายได้ ผมทำทั้งแอปมือถือ เว็บหลังบ้าน และ landing page",
      links: [{ label: "assetme.net", href: "https://www.assetme.net/" }],
    },
    floorplan: {
      name: "Floor Plan",
      kind: "Fintech · สินเชื่อดีลเลอร์รถยนต์",
      summary:
        "ระบบสินเชื่อสำหรับดีลเลอร์รถใหม่และรถมือสอง ดีลเลอร์และลูกค้ายื่นขอและติดตามสินเชื่อแต่ละรายการได้ ตั้งแต่ยื่นคำขอจนถึงวันที่เงินโอนเข้า",
      links: [],
    },
  },
  cases: {
    title: "เคสสตัดดี้",
    sub: "เจาะลึก 2 โปรเจกต์: ปัญหาคืออะไร ผมแก้อะไรไป และระบบประกอบกันยังไง",
    problem: "โจทย์",
    did: "สิ่งที่ผมทำ",
    outcome: "ผลลัพธ์",
    items: [
      {
        id: "allkons",
        project: "Allkons Marketplace",
        title: "แยกระบบ marketplace เก่าออกเป็นส่วนๆ โดยที่ร้านยังขายได้ตามปกติ",
        problem:
          "Allkons เริ่มจากระบบเดิมที่ทุกส่วนผูกติดกันหมด พอสินค้าและจำนวนร้านค้าเพิ่มขึ้น จะแก้ส่วนหนึ่งก็ไปกระทบส่วนอื่น และรักษาความเร็วของการค้นหาได้ยากขึ้นเรื่อยๆ",
        did: [
          "นำการสร้างระบบใหม่เป็น NestJS service ที่ deploy แยกกันได้",
          "ย้ายการค้นหาสินค้าไปใช้ Elasticsearch ให้ผู้ซื้อค้นหาและกรอง catalog ขนาดใหญ่มากได้",
          "ใช้ Kafka เชื่อมระหว่าง service ให้ข้อมูลตรงกันแบบ real-time",
          "สร้างระบบราคาและโปรโมชันที่ใช้ร่วมกันทั้ง Marketplace และ Seller Center",
        ],
        outcome: [
          "แต่ละ service ขึ้นระบบได้เองผ่าน Bitbucket CI/CD",
          "ค้นหายังเร็วแม้ catalog จะโตขึ้น",
          "ระบบราคาและโปรโมชันชุดเดียวใช้ได้ทั้ง 2 แอป",
        ],
      },
      {
        id: "ascend",
        project: "Ascend360",
        title: "ผู้ช่วย HR ที่คุยด้วยได้ และลงมือทำงานให้จริง",
        problem:
          "งาน HR ส่วนใหญ่คือการกรอกฟอร์ม ทั้งตำแหน่งงาน competency และการประเมิน ผู้ใช้อยากสั่งเป็นภาษาพูดธรรมดา จะพูดหรือพิมพ์ก็ได้ แทนการกดไล่ไปทีละหน้าจอ",
        did: [
          "สร้างผู้ช่วยที่พิมพ์คุยได้และคุยด้วยเสียงแบบสองทางบน Gemini Live API",
          "ให้ผู้ช่วยมี tools สำหรับกรอกฟอร์ม สร้างข้อมูล และค้นข้อมูล ไม่ใช่แค่ตอบในแชต",
          "ออกแบบให้รองรับหลายองค์กรพร้อมกัน แต่ละองค์กรใช้ข้อมูลของตัวเอง",
        ],
        outcome: [
          "สั่งงานได้ทั้งพูดและพิมพ์",
          "ผู้ช่วยกรอกฟอร์มและสร้างข้อมูลจริงให้",
          "ใช้ได้กับหลายองค์กรพร้อมกัน",
        ],
      },
    ],
  },
  diagram: {
    apps: "แอป · Next.js",
    services: "Services · NestJS",
    data: "ข้อมูล",
    buyers: "สำหรับผู้ซื้อ",
    stores: "สำหรับร้านค้า",
    bus: "Kafka · event bus",
    truth: "ข้อมูลหลัก",
    index: "ดัชนีค้นหา",
    talk: "พูดหรือพิมพ์",
    user: "ผู้ใช้ฝ่าย HR",
    voiceOrText: "เสียงหรือข้อความ",
    gemini: "คุยด้วยเสียงสองทาง + ข้อความ",
    fill: "กรอกฟอร์ม",
    create: "สร้างข้อมูล",
    find: "ค้นข้อมูล",
    api: "หลายองค์กร แต่ละองค์กรใช้ข้อมูลของตัวเอง",
    allkonsLabel:
      "สถาปัตยกรรม Allkons: แอป Next.js 2 ตัวทำงานบน NestJS services ที่เชื่อมกันด้วย Kafka event bus โดยมี MySQL และ Elasticsearch",
    ascendLabel: "ผู้ช่วย Ascend360: ผู้ใช้คุยกับ Gemini Live ซึ่งเรียกใช้ tools ของแอปผ่าน Ascend360 API",
  },
  services: {
    title: "สิ่งที่ผมทำ",
    sub: "คนเดียวดูแลได้ทั้งโปรดักต์ ตั้งแต่หน้าจอไปจนถึงข้อมูลเบื้องหลัง",
    eg: "เช่น",
    items: [
      {
        title: "Front end",
        body: "หน้าเว็บที่เร็วและทุกคนใช้งานได้ ด้วย React, Next.js, Vue และ Nuxt ออกแบบใน Figma ก่อนเขียนโค้ด",
        eg: "Allkons Marketplace และ Seller Center",
      },
      {
        title: "Back end & data",
        body: "NestJS services, REST API, MySQL, MongoDB และ Redis เพิ่ม Elasticsearch กับ Kafka เมื่อระบบต้องรองรับสเกลใหญ่",
        eg: "microservices ของ Allkons",
      },
      {
        title: "Mobile",
        body: "แอป React Native และ Flutter ที่ใช้ API และดีไซน์ชุดเดียวกับเว็บ",
        eg: "แอปเจ้าของห้องของ Asset Me",
      },
      {
        title: "AI ในโปรดักต์",
        body: "ผู้ช่วยที่ลงมือทำงานในแอปได้จริง คุยด้วยเสียงผ่าน Gemini Live API และทำงานอัตโนมัติด้วย n8n",
        eg: "ผู้ช่วยของ Ascend360",
      },
    ],
    processTitle: "วิธีทำงานของผม",
    process: [
      { step: "เข้าใจโจทย์", body: "เริ่มจากปัญหาทางธุรกิจ คุยกับ PM และคนที่จะใช้งานจริง" },
      { step: "ออกแบบ", body: "ร่าง flow และหน้าจอใน Figma ก่อนเขียนโค้ด" },
      { step: "ลงมือสร้าง", body: "ทำครบทั้ง front end, API และข้อมูล ทดสอบกับ backend จริง" },
      { step: "ปล่อยงาน", body: "ปล่อยทีละน้อยผ่าน CI/CD และให้ QA ตรวจไปพร้อมกัน" },
      { step: "ปรับปรุง", body: "เฝ้าดูระบบจริงด้วย Grafana และให้ n8n ทำงานจุกจิกแทน" },
    ],
  },
  about: {
    eyebrow: "เกี่ยวกับผม",
    lead: "ผมมาสายซอฟต์แวร์จากพื้นฐานธุรกิจ และมันสะท้อนในวิธีที่ผมสร้างงาน",
    body: [
      "ผมเรียนบริหารธุรกิจมา แล้วค่อยเปลี่ยนมาสร้างซอฟต์แวร์",
      "งานแรกของผมคือ Front-end developer ที่ KNACX พาโปรดักต์ Next.js ตั้งแต่ไอเดียจนขึ้นใช้งานจริง และออกแบบ UX/UI ใน Figma เอง ตอนนี้เป็น Full‑stack developer ที่ Techflow Solution ดูแล marketplace ขนาดใหญ่ และใส่ AI เข้าไปในโปรดักต์",
      "พื้นฐานธุรกิจทำให้ผมถามเสมอว่าฟีเจอร์นี้มีไว้ทำไม ก่อนจะถามว่าสร้างยังไง",
    ],
    facts: [
      { k: "อยู่ที่", v: "กรุงเทพฯ" },
      { k: "พื้นฐาน", v: "บริหารธุรกิจ" },
      { k: "ตอนนี้", v: "Full-stack ที่ Techflow Solution" },
      { k: "สนใจ", v: "ระบบค้นหา ข้อมูล และโปรดักต์ AI" },
    ],
  },
  experience: {
    title: "ประสบการณ์",
    sub: "2 ทีม ทิศทางเดียว: ดูแลโปรดักต์ได้มากขึ้นในทุกบทบาท",
    current: "ปัจจุบัน",
    items: [
      {
        role: "Full Stack Developer",
        company: "Techflow Solution",
        level: "Mid-level",
        period: "พ.ย. 2024 – ปัจจุบัน",
        current: true,
        points: [
          "นำทีมพัฒนา marketplace ขนาดใหญ่ที่แยกเป็น service ซึ่ง deploy แยกกันได้",
          "ใช้ Next.js, React, Vue, Nuxt และ NestJS บน MySQL และ Elasticsearch",
          "ดูแล Bitbucket CI/CD และงานอัตโนมัติด้วย n8n ทำงานใกล้ชิดกับ PM, architect และ QA",
        ],
      },
      {
        role: "Front-End Developer",
        company: "KNACX Corporation",
        level: "",
        period: "พ.ค. 2024 – พ.ย. 2024",
        current: false,
        points: [
          "พาโปรดักต์ Next.js ตั้งแต่ไอเดียจนขึ้นใช้งานจริง",
          "ออกแบบ UX/UI ใน Figma และพัฒนาเชื่อมกับ API จริง",
        ],
      },
    ],
  },
  stack: {
    title: "เครื่องมือที่ใช้",
    sub: "ของที่ผมหยิบมาใช้ทุกวัน",
    groups: [
      { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Vue", "Nuxt"] },
      { group: "Backend", items: ["Node.js", "NestJS", "Express", "REST", "microservices"] },
      { group: "Data", items: ["MySQL", "MongoDB", "Redis", "Elasticsearch", "Kafka"] },
      { group: "Mobile", items: ["React Native", "Flutter"] },
      { group: "Infrastructure", items: ["Bitbucket CI/CD", "Jenkins", "Nginx", "PM2", "Grafana"] },
      { group: "AI และเครื่องมือ", items: ["Gemini Live API", "n8n", "Claude Code", "Figma"] },
    ],
  },
  contact: {
    title: "มาสร้างอะไรดีๆ ด้วยกัน",
    sub: "กำลังหาคนตำแหน่ง Full-stack หรือมีโปรดักต์ในใจอยู่? ปกติผมตอบกลับภายในหนึ่งวันครับ",
    copy: "คัดลอกอีเมล",
    copied: "คัดลอกแล้ว",
    copyFail: "คัดลอกไม่สำเร็จ",
    email: "ส่งอีเมล",
  },
  footer: { location: "กรุงเทพฯ ประเทศไทย" },
  notFound: {
    title: "ไม่พบหน้านี้",
    body: "หน้านี้ไม่มีอยู่ หรืออาจย้ายไปแล้ว",
    back: "กลับหน้าแรก",
  },
};
