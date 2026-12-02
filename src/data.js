export const copy = {
  en: {
    brand: 'ELSEWHERE', descriptor: 'THAILAND, THROUGH A DIFFERENT LENS',
    nav: ['Destinations', 'Events', 'Hidden gems', 'Travel alerts', 'Food & café'],
    search: 'Search stories, places, guides…', subscribe: 'Get the newsletter',
    eyebrow: 'THE THAILAND EDIT', heroTitle: 'The quieter side of the Andaman is calling',
    heroText: 'A new season brings calm coves, small island stays and a slower way to see the south.',
    readStory: 'Read the story', trending: 'Trending now', latest: 'The latest stories',
    viewAll: 'View all stories', filters: ['All', 'North', 'South', 'Isan', 'Bangkok', 'Festivals'],
    alertsTitle: 'Before you go', alert: 'Monsoon watch: check local marine advisories before taking a boat to the islands.',
    alertLink: 'Travel updates', newsletterTitle: 'A little more Thailand in your inbox.',
    newsletterText: 'A considered edit of places, people and things worth travelling for. No noise, just good stories.',
    email: 'Your email address', join: 'Sign me up', footerText: 'Stories for the curious traveller. Made with care in Thailand.',
    explore: 'Explore', about: 'About', follow: 'Follow along', legal: 'The fine print',
    footerLinks: [['Our story', 'Meet the team', 'Contact'], ['Travel guides', 'City notes', 'Island life'], ['Instagram', 'YouTube', 'Pinterest'], ['Privacy', 'Terms', 'Editorial policy']],
    saved: 'Saved', save: 'Save story', searchEmpty: 'No stories found. Try another search or region.',
    emailSuccess: 'You’re on the list. See you in your inbox!', emailInvalid: 'Please enter a valid email address.',
    breaking: 'FIELD NOTES', minRead: 'min read', dateLabel: 'Updated'
  },
  th: {
    brand: 'ELSEWHERE', descriptor: 'มองเมืองไทย ในมุมที่ต่างออกไป',
    nav: ['จุดหมายปลายทาง', 'อีเวนต์', 'พิกัดลับ', 'แจ้งเตือนเดินทาง', 'กิน & คาเฟ่'],
    search: 'ค้นหาบทความ สถานที่ และไกด์…', subscribe: 'รับจดหมายข่าว',
    eyebrow: 'THE THAILAND EDIT', heroTitle: 'หลบไปพักใจ ในมุมสงบของทะเลอันดามัน',
    heroText: 'ฤดูกาลใหม่ชวนออกเดินทางไปพบอ่าวเล็ก ๆ ที่พักบนเกาะ และจังหวะชีวิตที่ช้าลง',
    readStory: 'อ่านเรื่องราว', trending: 'กำลังเป็นที่พูดถึง', latest: 'เรื่องราวล่าสุด',
    viewAll: 'ดูทั้งหมด', filters: ['ทั้งหมด', 'ภาคเหนือ', 'ภาคใต้', 'อีสาน', 'กรุงเทพฯ', 'เทศกาล'],
    alertsTitle: 'เช็กก่อนออกเดินทาง', alert: 'ติดตามประกาศมรสุมและคำแนะนำด้านความปลอดภัยทางทะเล ก่อนเดินทางไปเกาะต่าง ๆ',
    alertLink: 'อัปเดตการเดินทาง', newsletterTitle: 'เติมเรื่องราวเมืองไทยลงในกล่องจดหมาย',
    newsletterText: 'คัดสรรสถานที่ ผู้คน และเรื่องน่าออกเดินทาง อ่านสบาย ไม่ส่งอีเมลรบกวน',
    email: 'อีเมลของคุณ', join: 'สมัครรับข่าวสาร', footerText: 'เรื่องเล่าสำหรับนักเดินทางช่างสงสัย จากประเทศไทยด้วยความตั้งใจ',
    explore: 'สำรวจ', about: 'เกี่ยวกับเรา', follow: 'ติดตามเรา', legal: 'ข้อมูลเพิ่มเติม',
    footerLinks: [['เรื่องของเรา', 'ทีมงาน', 'ติดต่อ'], ['ไกด์ท่องเที่ยว', 'บันทึกเมือง', 'ชีวิตบนเกาะ'], ['Instagram', 'YouTube', 'Pinterest'], ['ความเป็นส่วนตัว', 'ข้อกำหนด', 'นโยบายกองบรรณาธิการ']],
    saved: 'บันทึกแล้ว', save: 'บันทึกเรื่องนี้', searchEmpty: 'ไม่พบบทความ ลองค้นหาคำอื่นหรือเลือกภูมิภาคใหม่',
    emailSuccess: 'สมัครเรียบร้อย แล้วพบกันในกล่องจดหมาย', emailInvalid: 'กรุณากรอกอีเมลให้ถูกต้อง',
    breaking: 'บันทึกจากพื้นที่', minRead: 'นาทีในการอ่าน', dateLabel: 'อัปเดต'
  }
}

export const stories = [
  {
    id: 1, region: 'South', category: { en: 'Island life', th: 'ชีวิตบนเกาะ' },
    title: { en: 'The quieter side of the Andaman is calling', th: 'หลบไปพักใจ ในมุมสงบของทะเลอันดามัน' },
    excerpt: { en: 'Small coves, family-run stays and the pleasure of having nowhere else to be.', th: 'อ่าวเล็ก ๆ ที่พักดูแลกันเองโดยคนท้องถิ่น และความสุขของการไม่ต้องรีบไปไหน' },
    date: '02 Dec 2026', read: 6, image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 2, region: 'Bangkok', category: { en: 'City guide', th: 'ไกด์เมือง' },
    title: { en: 'A new wave of neighbourhood cafés in Charoen Krung', th: 'คาเฟ่รุ่นใหม่ในย่านเจริญกรุง ที่อยากชวนให้เดินช้า ๆ' },
    excerpt: { en: 'Independent coffee bars are giving this old riverside quarter a fresh rhythm.', th: 'ร้านกาแฟอิสระกำลังเติมจังหวะใหม่ให้ย่านเก่าริมแม่น้ำที่เต็มไปด้วยเสน่ห์' },
    date: '01 Dec 2026', read: 4, image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 3, region: 'North', category: { en: 'Slow travel', th: 'เที่ยวแบบไม่เร่งรีบ' },
    title: { en: 'Chiang Mai beyond the old town walls', th: 'เชียงใหม่ในมุมที่ไกลกว่าคูเมือง' },
    excerpt: { en: 'A thoughtful weekend of craft studios, forest paths and northern kitchens.', th: 'วันหยุดที่เต็มไปด้วยสตูดิโองานคราฟต์ ทางเดินในป่า และครัวอาหารเหนือ' },
    date: '30 Nov 2026', read: 7, image: 'https://images.unsplash.com/photo-1512553353614-82a7370096a8?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 4, region: 'Isan', category: { en: 'Food culture', th: 'วัฒนธรรมอาหาร' },
    title: { en: 'Isan flavours, told one family recipe at a time', th: 'รสอีสาน ผ่านสูตรลับที่ส่งต่อกันในครอบครัว' },
    excerpt: { en: 'Meet the cooks keeping regional ingredients and generous traditions alive.', th: 'พบกับคนทำอาหารที่รักษาวัตถุดิบท้องถิ่นและวัฒนธรรมการแบ่งปันไว้ในทุกจาน' },
    date: '28 Nov 2026', read: 5, image: 'https://images.unsplash.com/photo-1541518763669-27fef9b35a55?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 5, region: 'South', category: { en: 'Travel update', th: 'อัปเดตเดินทาง' },
    title: { en: 'The islands opening their doors for high season', th: 'เกาะไหนเริ่มเปิดรับนักเดินทางในฤดูกาลนี้' },
    excerpt: { en: 'What to know about seasonal access, park rules and planning ahead.', th: 'รวมข้อมูลการเปิดพื้นที่ กฎอุทยาน และเรื่องที่ควรวางแผนก่อนออกเดินทาง' },
    date: '27 Nov 2026', read: 3, image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 6, region: 'Bangkok', category: { en: 'Design & stay', th: 'ดีไซน์และที่พัก' },
    title: { en: 'A design-minded stay tucked into old Bangkok', th: 'ที่พักดีไซน์เรียบเท่ ซ่อนตัวอยู่ในกรุงเทพฯ ย่านเก่า' },
    excerpt: { en: 'A small address where considered details make the city feel a little slower.', th: 'ที่พักขนาดกะทัดรัดที่ใส่ใจทุกรายละเอียด จนทำให้เมืองใหญ่ดูเนิบช้าลง' },
    date: '25 Nov 2026', read: 5, image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85'
  }
]

export const trends = [
  { id: 'visa', tag: { en: 'TRAVEL BRIEF', th: 'ข่าวเดินทาง' }, title: { en: 'What travellers should know about the latest visa updates', th: 'สรุปเรื่องวีซ่าล่าสุดที่นักเดินทางควรรู้' }, image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=85' },
  { id: 'islands', tag: { en: 'SEASONAL NOTE', th: 'ตามฤดูกาล' }, title: { en: 'Island season: where to go, and when', th: 'ฤดูกาลเที่ยวเกาะ: ไปที่ไหนดี และช่วงไหนเหมาะที่สุด' }, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85' },
  { id: 'market', tag: { en: 'LOCAL CULTURE', th: 'วัฒนธรรมท้องถิ่น' }, title: { en: 'The night markets locals actually love', th: 'ตลาดกลางคืนที่คนท้องถิ่นยังอยากกลับไป' }, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=85' }
]
