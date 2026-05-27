// Pattayarak HIS — Pharmacy data (drug master, DDI rules, Naranjo)

const DRUGS = [
  { code:'AZI500', generic:'Azithromycin 500mg', trade:'Zithromax', th:'อะซิโทรมัยซิน', form:'tab', shape:'tab-shape',
    name:'Azithromycin 500mg', dose:'500mg PO',
    atc:'J01FA10', price:42, stock:480, lot:'AX-2407', exp:'2026-08',
    inst:'กินก่อน/หลังอาหาร 1 ชม. · ดื่มน้ำตามมากๆ', warn:['QT prolong'] },
  { code:'DOX100', generic:'Doxycycline 100mg', trade:'Vibramycin', th:'ดอกซีไซคลีน', form:'cap', shape:'cap',
    name:'Doxycycline 100mg', dose:'100mg PO BID',
    atc:'J01AA02', price:8, stock:1240, lot:'DX-2410', exp:'2027-02',
    inst:'หลังอาหาร · นั่ง/ยืน 30 นาที · เลี่ยงแสงแดด', warn:['Photosensitivity','ห้ามในหญิงตั้งครรภ์'] },
  { code:'BPN24', generic:'Benzathine Penicillin G 2.4MU', trade:'Bicillin L-A', th:'เบนซาธีน เพนิซิลลิน', form:'inj', shape:'inj',
    name:'Benzathine Penicillin G 2.4MU', dose:'2.4MU IM',
    atc:'J01CE08', price:340, stock:62, lot:'BP-2406', exp:'2026-06',
    inst:'IM ลึกที่สะโพก · สังเกตอาการ 30 นาที', warn:['Penicillin allergy'] },
  { code:'CEF250', generic:'Ceftriaxone 250mg', trade:'Rocephin', th:'เซฟไทรอะโซน', form:'inj', shape:'inj',
    name:'Ceftriaxone 250mg', dose:'500mg IM',
    atc:'J01DD04', price:120, stock:210, lot:'CF-2408', exp:'2026-12',
    inst:'IM single dose', warn:['Cephalosporin allergy'] },
  { code:'MTZ500', generic:'Metronidazole 500mg', trade:'Flagyl', th:'เมโทรนิดาโซล', form:'tab', shape:'tab-shape',
    name:'Metronidazole 500mg', dose:'500mg PO BID',
    atc:'J01XD01', price:5, stock:980, lot:'MT-2412', exp:'2027-01',
    inst:'หลังอาหาร · งดสุรา 24 ชม. หลังหยุดยา', warn:['Disulfiram-like กับ Alcohol'] },
  { code:'TDF300', generic:'Tenofovir/Emtricitabine 300/200mg', trade:'Truvada', th:'ทีโนโฟเวียร์/เอ็มทริซิทาบีน', form:'tab', shape:'tab-shape',
    name:'Tenofovir/Emtricitabine', dose:'1 tab PO OD',
    atc:'J05AR03', price:185, stock:340, lot:'TD-2409', exp:'2026-10',
    inst:'PEP/PrEP · กินทุกวันเวลาเดิม', warn:['Renal monitoring'] },
  { code:'DTG50', generic:'Dolutegravir 50mg', trade:'Tivicay', th:'โดลูเทกราเวียร์', form:'tab', shape:'tab-shape',
    name:'Dolutegravir 50mg', dose:'50mg PO OD',
    atc:'J05AX12', price:220, stock:80, lot:'DT-2407', exp:'2026-09',
    inst:'แยกจาก antacid 2 ชม. · กินเวลาเดิมทุกวัน', warn:['ห้ามใช้ในหญิงตั้งครรภ์ trimester 1'] },
  { code:'ACY400', generic:'Acyclovir 400mg', trade:'Zovirax', th:'อะไซโคลเวียร์', form:'tab', shape:'tab-shape',
    name:'Acyclovir 400mg', dose:'400mg PO TID',
    atc:'J05AB01', price:6, stock:560, lot:'AC-2411', exp:'2026-11',
    inst:'ดื่มน้ำมากๆ · กินตามเวลา', warn:['Renal dose adjustment'] },
  { code:'PARA500', generic:'Paracetamol 500mg', trade:'Tylenol', th:'พาราเซตามอล', form:'tab', shape:'tab-shape',
    name:'Paracetamol 500mg', dose:'500mg PO PRN',
    atc:'N02BE01', price:1, stock:0, lot:'PR-2310', exp:'2025-12',
    inst:'ทุก 4-6 ชม. · ไม่เกิน 8 เม็ด/วัน', warn:['Hepatotoxicity ถ้าเกินขนาด'] },
  { code:'IBU400', generic:'Ibuprofen 400mg', trade:'Brufen', th:'ไอบูโพรเฟน', form:'tab', shape:'tab-shape',
    name:'Ibuprofen 400mg', dose:'400mg PO TID',
    atc:'M01AE01', price:2, stock:740, lot:'IB-2502', exp:'2027-03',
    inst:'หลังอาหารเสมอ', warn:['Peptic ulcer','Renal'] },
];

// Drug-Drug Interaction rules (a + b = problem)
const DDI = [
  { a:'AZI500', b:'WARFARIN', severity:'major', mech:'CYP3A4 inhibition',
    detail:'Azithromycin เพิ่ม anticoagulant effect ของ Warfarin · เสี่ยง bleeding',
    mgmt:'ตรวจ INR เพิ่มก่อนเริ่มและหลัง 3-5 วัน · ลด Warfarin ตาม INR' },
  { a:'AZI500', b:'AMIODARONE', severity:'major', mech:'QT prolongation',
    detail:'Additive QT effect · เสี่ยง torsades de pointes',
    mgmt:'หลีกเลี่ยงร่วม · ถ้าจำเป็นต้อง ECG monitoring' },
  { a:'DOX100', b:'ANTACID', severity:'moderate', mech:'Chelation',
    detail:'Antacid (Al/Mg/Ca) ลดการดูดซึม Doxycycline 30-50%',
    mgmt:'แยกเวลา ≥2 ชม. · กิน Doxy ก่อน Antacid' },
  { a:'DOX100', b:'IRON', severity:'moderate', mech:'Chelation',
    detail:'Iron ลดการดูดซึม Doxycycline',
    mgmt:'แยก ≥2 ชม.' },
  { a:'MTZ500', b:'WARFARIN', severity:'major', mech:'CYP2C9 inhibition',
    detail:'Metronidazole เพิ่มฤทธิ์ Warfarin · เสี่ยง bleeding',
    mgmt:'ลด Warfarin 30-50% · ตรวจ INR' },
  { a:'DTG50', b:'ANTACID', severity:'major', mech:'Chelation (polyvalent cations)',
    detail:'Antacid ลด absorption ของ Dolutegravir อย่างมาก',
    mgmt:'กิน DTG ก่อน 2 ชม. หรือหลัง 6 ชม.' },
  { a:'DTG50', b:'IRON', severity:'major', mech:'Chelation',
    detail:'Iron supplement ลด AUC ของ DTG ~54%',
    mgmt:'แยก ≥2 ชม. หรือกินพร้อมอาหาร' },
  { a:'CEF250', b:'WARFARIN', severity:'moderate', mech:'Vitamin K reduction',
    detail:'Cephalosporins อาจเพิ่มฤทธิ์ Warfarin',
    mgmt:'ตรวจ INR ระหว่างให้ยา' },
  { a:'IBU400', b:'WARFARIN', severity:'major', mech:'Antiplatelet + GI bleed',
    detail:'NSAID + Warfarin เพิ่มความเสี่ยง bleeding มาก',
    mgmt:'หลีกเลี่ยง · ใช้ Paracetamol แทน' },
];

// Naranjo Adverse Drug Reaction Probability Scale (10 questions)
const NARANJO = [
  { id:'q1', q:'มีรายงานการเกิดอาการไม่พึงประสงค์นี้กับยานี้มาก่อนหรือไม่', y:1, n:0, u:0 },
  { id:'q2', q:'เกิดอาการหลังได้รับยาหรือไม่', y:2, n:-1, u:0 },
  { id:'q3', q:'อาการดีขึ้นเมื่อหยุดยา หรือให้ยาแก้ฤทธิ์', y:1, n:0, u:0 },
  { id:'q4', q:'เกิดอาการซ้ำเมื่อให้ยานี้อีก (rechallenge)', y:2, n:-1, u:0 },
  { id:'q5', q:'มีสาเหตุอื่นที่ทำให้เกิดอาการได้หรือไม่', y:-1, n:2, u:0 },
  { id:'q6', q:'อาการเกิดเมื่อให้ placebo หรือไม่', y:-1, n:1, u:0 },
  { id:'q7', q:'พบความเข้มข้นของยาในเลือดสูงผิดปกติ', y:1, n:0, u:0 },
  { id:'q8', q:'อาการรุนแรงขึ้นเมื่อเพิ่มขนาดยา ลดลงเมื่อลดขนาด', y:1, n:0, u:0 },
  { id:'q9', q:'ผู้ป่วยเคยมีปฏิกิริยาต่อยานี้/กลุ่มเดียวกันมาก่อน', y:1, n:0, u:0 },
  { id:'q10', q:'มีหลักฐานทางวัตถุประสงค์ยืนยันการเกิด ADR', y:1, n:0, u:0 },
];

const WHO_UMC = ['Certain', 'Probable', 'Possible', 'Unlikely', 'Conditional', 'Unassessable'];

function naranjoCategory(score) {
  if (score >= 9) return { cat: 'Definite ADR', color: 'var(--warn)', tone: 'warn' };
  if (score >= 5) return { cat: 'Probable ADR', color: 'oklch(50% 0.16 35)', tone: 'warn' };
  if (score >= 1) return { cat: 'Possible ADR', color: 'oklch(45% 0.14 75)', tone: 'amber' };
  return { cat: 'Doubtful', color: 'var(--ink-soft)', tone: 'amber' };
}

Object.assign(window, { DRUGS, DDI, NARANJO, WHO_UMC, naranjoCategory });
