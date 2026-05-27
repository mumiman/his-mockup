// All 8 screens for Pattayarak HIS hi-fi prototype
const { useState: uS, useEffect: uE, useRef: uR, useMemo: uM } = React;

// ============ ICD-10 sample data ============
const ICD10 = [
{ code: 'A54.0', name: 'Gonococcal infection, lower genitourinary tract', th: 'หนองในแท้ บริเวณอวัยวะเพศและทางเดินปัสสาวะส่วนล่าง' },
{ code: 'A54.2', name: 'Gonococcal pelviperitonitis', th: 'หนองในแท้ ในช่องเชิงกราน' },
{ code: 'A56.0', name: 'Chlamydial infection, lower genitourinary tract', th: 'การติดเชื้อคลามัยเดีย บริเวณอวัยวะเพศและทางเดินปัสสาวะ' },
{ code: 'A60.0', name: 'Herpesviral infection of genitalia', th: 'เริมที่อวัยวะเพศ' },
{ code: 'A63.0', name: 'Anogenital (venereal) warts', th: 'หูดหงอนไก่' },
{ code: 'B20', name: 'Human immunodeficiency virus [HIV]', th: 'การติดเชื้อ HIV' },
{ code: 'N72', name: 'Inflammatory disease of cervix uteri', th: 'ปากมดลูกอักเสบ' },
{ code: 'N76.0', name: 'Acute vaginitis', th: 'ช่องคลอดอักเสบเฉียบพลัน' },
{ code: 'A51.0', name: 'Primary genital syphilis', th: 'ซิฟิลิสระยะแรก' },
{ code: 'A53.9', name: 'Syphilis, unspecified', th: 'ซิฟิลิส ไม่ระบุระยะ' },
{ code: 'Z11.3', name: 'Encounter for screening for STI', th: 'ตรวจคัดกรองโรคติดต่อทางเพศ' }];

// ===== Drug Master (เพิ่ม: ราคา, stock, ATC, generic/trade, instructions, warnings) =====
const DRUGS = [
{ code: 'AZI500', name: 'Azithromycin 500mg tab', generic: 'Azithromycin', trade: 'Zithromax®', form: 'tab', dose: '1g PO single dose', shape: 'tab-shape', th: 'อะซิโทรมัยซิน', atc: 'J01FA10', price: 18, stock: 240, lot: 'AZ24107', exp: '2027-04', warn: ['QT prolongation'], inst: 'กินหลังอาหาร 1 ชม. หรือก่อน 2 ชม. · กลืนน้ำเปล่า' },
{ code: 'CEF250', name: 'Ceftriaxone 250mg/vial', generic: 'Ceftriaxone', trade: 'Rocephin®', form: 'inj', dose: '500mg IM single dose', shape: 'inj', th: 'เซฟไทรอะโซน', atc: 'J01DD04', price: 62, stock: 48, lot: 'CT24-31', exp: '2026-09', warn: ['Penicillin cross-allergy'], inst: 'ผสม Lidocaine 1% · ฉีดเข้ากล้าม Glutaeus' },
{ code: 'DOX100', name: 'Doxycycline 100mg cap', generic: 'Doxycycline', trade: 'Vibramycin®', form: 'cap', dose: '100mg PO BID × 7d', shape: 'cap', th: 'ด็อกซีซัยคลีน', atc: 'J01AA02', price: 4, stock: 1820, lot: 'DX25-04', exp: '2027-12', warn: ['Photosensitivity', 'Pregnancy: avoid'], inst: 'กินพร้อมอาหาร · ห้ามกินร่วมยาธาตุ/นม · ห้ามนอนทันทีหลังกิน' },
{ code: 'MTZ500', name: 'Metronidazole 500mg tab', generic: 'Metronidazole', trade: 'Flagyl®', form: 'tab', dose: '500mg PO BID × 7d', shape: 'tab-shape', th: 'เมโทรนิดาโซล', atc: 'J01XD01', price: 3, stock: 980, lot: 'MT24-99', exp: '2026-11', warn: ['Disulfiram-like + Alcohol', 'Avoid 1st trimester'], inst: 'กินพร้อมอาหาร · งดแอลกอฮอล์ตลอดและ 48 ชม. หลังหยุดยา' },
{ code: 'BPN24', name: 'Benzathine Penicillin G 2.4MU', generic: 'Benzathine Penicillin', trade: 'Bicillin LA®', form: 'inj', dose: '2.4MU IM single dose', shape: 'inj', th: 'เบนซาทีน เพนิซิลลิน', atc: 'J01CE08', price: 240, stock: 32, lot: 'BP25-02', exp: '2026-08', warn: ['Anaphylaxis risk', 'Skin test required'], inst: 'IM ตำแหน่ง gluteal · ทำ skin test ก่อนทุกราย' },
{ code: 'ACY400', name: 'Acyclovir 400mg tab', generic: 'Acyclovir', trade: 'Zovirax®', form: 'tab', dose: '400mg PO TID × 7d', shape: 'tab-shape', th: 'อะไซโคลเวียร์', atc: 'J05AB01', price: 6, stock: 560, lot: 'AC25-09', exp: '2027-03', warn: ['Renal adjust if CrCl<30'], inst: 'กินได้ทั้งก่อน/หลังอาหาร · ดื่มน้ำมาก' },
{ code: 'FLU150', name: 'Fluconazole 150mg cap', generic: 'Fluconazole', trade: 'Diflucan®', form: 'cap', dose: '150mg PO single dose', shape: 'cap', th: 'ฟลูโคนาโซล', atc: 'J02AC01', price: 25, stock: 124, lot: 'FL24-18', exp: '2026-12', warn: ['CYP3A4 interactions'], inst: 'กินครั้งเดียว · ดูดซึมไม่เกี่ยวอาหาร' },
{ code: 'TDF300', name: 'Tenofovir/FTC 300/200mg tab', generic: 'TDF/FTC', trade: 'Truvada®', form: 'tab', dose: '1 tab PO OD × 28d (PEP)', shape: 'tab-shape', th: 'TDF/FTC', atc: 'J05AR03', price: 78, stock: 84, lot: 'TR25-06', exp: '2027-02', warn: ['Renal/Bone monitoring', 'HIV+ resistance risk if mono-Tx'], inst: 'กินวันละครั้ง เวลาเดียวกันทุกวัน' },
{ code: 'DTG50', name: 'Dolutegravir 50mg tab', generic: 'Dolutegravir', trade: 'Tivicay®', form: 'tab', dose: '50mg PO OD × 28d', shape: 'tab-shape', th: 'โดลูเทกราเวียร์', atc: 'J05AX12', price: 96, stock: 62, lot: 'DT25-03', exp: '2026-10', warn: ['Antacid spacing', 'Neural tube defects (1st tri)'], inst: 'กินวันละครั้ง · ห้ามกินยาธาตุภายใน 2 ชม.' },
{ code: 'TET200', name: 'Tetracycline 250mg cap', generic: 'Tetracycline', trade: '—', form: 'cap', dose: '500mg QID × 7d', shape: 'cap', th: 'เตตราซัยคลีน', atc: 'J01AA07', price: 3, stock: 0, lot: 'TT24-01', exp: '2025-12', warn: ['Out of stock', 'Photosensitivity'], inst: 'กินขณะท้องว่าง 1 ชม. ก่อนอาหาร' }];


// ===== Drug-Drug Interaction matrix (mock) =====
// severity: 'major' (red) · 'moderate' (amber) · 'minor' (gray)
const DDI = [
{ a: 'MTZ500', b: 'WARFARIN', severity: 'major', mech: 'INR ↑', detail: 'Metronidazole inhibits CYP2C9 → warfarin level rises. ตรวจ INR ใน 2-3 วัน', mgmt: 'ลดโดส warfarin 25-50% และตรวจ INR' },
{ a: 'AZI500', b: 'WARFARIN', severity: 'moderate', mech: 'INR ↑', detail: 'Macrolide ↑ INR · ผลไม่มากเท่า erythromycin', mgmt: 'ตรวจ INR ภายใน 5-7 วัน' },
{ a: 'AZI500', b: 'AMIODARONE', severity: 'major', mech: 'QT prolongation', detail: 'Additive QT prolongation อาจเสี่ยง torsades', mgmt: 'หลีกเลี่ยง · ใช้ doxycycline แทน' },
{ a: 'DOX100', b: 'ANTACID', severity: 'moderate', mech: 'Chelation ↓ absorption', detail: 'Ca/Mg/Al chelate doxycycline ลดการดูดซึม 50%+', mgmt: 'แยกเวลากิน 2 ชม.' },
{ a: 'DOX100', b: 'IRON', severity: 'moderate', mech: 'Chelation ↓ absorption', detail: 'Iron salts จับ doxycycline', mgmt: 'แยกเวลากิน 2-3 ชม.' },
{ a: 'DTG50', b: 'ANTACID', severity: 'major', mech: 'Chelation ↓ AUC 74%', detail: 'Polyvalent cations ลด dolutegravir อย่างมาก', mgmt: 'กิน DTG ก่อน antacid 2 ชม. หรือหลัง 6 ชม.' },
{ a: 'FLU150', b: 'WARFARIN', severity: 'major', mech: 'INR ↑↑', detail: 'CYP2C9 inhibition strong', mgmt: 'ตรวจ INR · ลดโดส warfarin' }];


// ===== Naranjo ADR Probability Scale (simplified 10 items) =====
const NARANJO = [
{ id: 'q1', q: 'มีรายงาน ADR ของยานี้ในวรรณกรรม?', y: 1, n: 0, u: 0 },
{ id: 'q2', q: 'อาการเกิดหลังให้ยา (timing สอดคล้อง)?', y: 2, n: -1, u: 0 },
{ id: 'q3', q: 'อาการดีขึ้นเมื่อหยุดยา / ให้ antagonist?', y: 1, n: 0, u: 0 },
{ id: 'q4', q: 'อาการกลับมาเมื่อให้ยาซ้ำ (rechallenge)?', y: 2, n: -1, u: 0 },
{ id: 'q5', q: 'มีสาเหตุอื่นที่อธิบายอาการได้?', y: -1, n: 2, u: 0 },
{ id: 'q6', q: 'อาการเกิดเมื่อให้ placebo?', y: -1, n: 1, u: 0 },
{ id: 'q7', q: 'ตรวจพบยาในเลือดในระดับเป็นพิษ?', y: 1, n: 0, u: 0 },
{ id: 'q8', q: 'อาการรุนแรงขึ้นเมื่อเพิ่มโดส / ลดเมื่อลดโดส?', y: 1, n: 0, u: 0 },
{ id: 'q9', q: 'ผู้ป่วยเคยมี ADR แบบนี้กับยานี้/ยากลุ่มเดียวกัน?', y: 1, n: 0, u: 0 },
{ id: 'q10', q: 'ยืนยัน ADR ด้วย objective evidence?', y: 1, n: 0, u: 0 }];

// score → 9+ Definite · 5-8 Probable · 1-4 Possible · ≤0 Doubtful
const naranjoCategory = (score) => {
  if (score >= 9) return { cat: 'Definite · ชัดเจน', color: 'var(--warn)', tone: 'warn' };
  if (score >= 5) return { cat: 'Probable · น่าจะใช่', color: 'oklch(50% 0.18 25)', tone: 'warn' };
  if (score >= 1) return { cat: 'Possible · เป็นไปได้', color: 'oklch(60% 0.16 75)', tone: 'amber' };
  return { cat: 'Doubtful · ยังสงสัย', color: 'var(--ink-soft)', tone: '' };
};

// WHO-UMC categories (simpler text label form, mapped from Naranjo for prototype)
const WHO_UMC = ['Certain', 'Probable', 'Possible', 'Unlikely', 'Conditional', 'Unassessable'];

// ============ Utility components ============
function Highlight({ text, q }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length)}</>;
}

function Autocomplete({ items, getLabel, getCode, getHint, placeholder, onPick }) {
  const [q, setQ] = uS('');
  const [open, setOpen] = uS(false);
  const filtered = uM(() => {
    if (!q.trim()) return items.slice(0, 6);
    const s = q.toLowerCase();
    return items.filter((it) => getLabel(it).toLowerCase().includes(s) || getCode(it).toLowerCase().includes(s) || (getHint(it) || '').toLowerCase().includes(s)).slice(0, 8);
  }, [q, items]);
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'relative' }}>
        <input className="input" style={{ width: '100%', paddingLeft: 36 }} placeholder={placeholder}
        value={q} onChange={(e) => {setQ(e.target.value);setOpen(true);}}
        onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 180)} />
        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-faint)' }}>
          <Icon name="search" size={14} />
        </span>
      </div>
      {open && filtered.length > 0 &&
      <div className="dropdown">
          {filtered.map((it) =>
        <div key={getCode(it)} className="dropdown-item" onMouseDown={() => {onPick(it);setQ('');setOpen(false);}}>
              <span className="code">{getCode(it)}</span>
              <div className="desc">
                <div><Highlight text={getLabel(it)} q={q} /></div>
                {getHint(it) && <div className="hint"><Highlight text={getHint(it)} q={q} /></div>}
              </div>
              <Icon name="arrowRight" size={14} color="var(--ink-faint)" />
            </div>
        )}
        </div>
      }
    </div>);

}

function StageBar({ stage, size = 'md' }) {
  const idx = STAGES.findIndex((s) => s.k === stage);
  return (
    <div className="stage-bar" style={{ width: size === 'sm' ? 90 : 130 }}>
      {STAGES.map((s, i) =>
      <div key={s.k} className={`seg ${i < idx ? 'done' : i === idx ? 'current' : ''}`} title={s.k} />
      )}
    </div>);

}

// ============ 1. RECORDS ============
function RecordsScreen() {
  const { patients, currentPatient, setCurrentPatientId, advancePatient, pushToast, anonymous, setModal } = useHIS();
  const [smartCardLoaded, setSC] = uS(false);
  const [scanning, setScanning] = uS(false);
  const [photo, setPhoto] = uS(null);
  const [form, setForm] = uS({
    title: '', firstName: '', lastName: '', titleEn: '', firstEn: '', lastEn: '',
    nickname: '', hn: '', dobBE: '', dobCE: '', age: '', sex: '', bloodType: '', rh: '', phone: '', email: '',
    nationality: 'ไทย', religion: '', occupation: '', maritalStatus: '',
    citizen: '', passport: '', scheme: '', schemeNo: '',
    // Address 1: ตามทะเบียนบ้าน
    addr1_house: '', addr1_moo: '', addr1_soi: '', addr1_road: '',
    addr1_subdistrict: '', addr1_district: '', addr1_province: '', addr1_zip: '',
    sameAsAddr1: false,
    // Address 2: ที่อยู่ปัจจุบัน
    addr2_house: '', addr2_moo: '', addr2_soi: '', addr2_road: '',
    addr2_subdistrict: '', addr2_district: '', addr2_province: '', addr2_zip: '',
    // Emergency contact
    ec_name: '', ec_relation: '', ec_phone: ''
  });

  // BE → CE auto-conversion
  const updateDOB = (be) => {
    const cleaned = be.replace(/\D/g, '').slice(0, 8); // DDMMYYYY (BE)
    let f = { ...form, dobBE: cleaned };
    if (cleaned.length === 8) {
      const dd = cleaned.slice(0, 2),mm = cleaned.slice(2, 4),yyBE = parseInt(cleaned.slice(4, 8));
      const yyCE = yyBE - 543;
      f.dobCE = `${dd}/${mm}/${yyCE}`;
      // Calculate age
      const today = new Date(2026, 4, 7); // 7 พ.ค. 2569
      const dob = new Date(yyCE, parseInt(mm) - 1, parseInt(dd));
      const age = Math.floor((today - dob) / (365.25 * 24 * 3600 * 1000));
      f.age = String(age);
    } else {
      f.dobCE = '';f.age = '';
    }
    setForm(f);
  };

  const copyAddr1To2 = (checked) => {
    if (checked) {
      setForm((f) => ({ ...f, sameAsAddr1: true,
        addr2_house: f.addr1_house, addr2_moo: f.addr1_moo, addr2_soi: f.addr1_soi, addr2_road: f.addr1_road,
        addr2_subdistrict: f.addr1_subdistrict, addr2_district: f.addr1_district,
        addr2_province: f.addr1_province, addr2_zip: f.addr1_zip
      }));
    } else {
      setForm((f) => ({ ...f, sameAsAddr1: false }));
    }
  };

  const tapCard = () => {
    setScanning(true);
    setTimeout(() => {
      setForm((f) => ({ ...f,
        title: 'นาย', firstName: 'ชยุตม์', lastName: 'ภักดี',
        titleEn: 'Mr.', firstEn: 'Chayut', lastEn: 'Phakdi',
        hn: '710892', dobBE: '08082537', dobCE: '08/08/1994', age: '31', sex: 'M', bloodType: 'O', rh: 'positive',
        phone: '08x-xxx-3380', email: '',
        nationality: 'ไทย', religion: 'พุทธ',
        citizen: '1-2098-xxxxx-37-1', scheme: 'บัตรทอง (UC)', schemeNo: 'รพ.ชลบุรี',
        addr1_house: '45/2', addr1_moo: '6', addr1_road: 'สุขุมวิท',
        addr1_subdistrict: 'บางพระ', addr1_district: 'ศรีราชา', addr1_province: 'ชลบุรี', addr1_zip: '20210'
      }));
      setPhoto('loaded');
      setSC(true);setScanning(false);
      pushToast('Smart Card อ่านสำเร็จ · ดึงข้อมูล + รูปจาก ThaID API', 'ok');
    }, 1400);
  };

  const printSticker = () => setModal({
    kind: 'plain', dismissable: true,
    content:
    <>
        <div className="modal-header">
          <div className="icon-bubble" style={{ background: 'var(--pink-50)', color: 'var(--pink-600)' }}><Icon name="printer" size={22} /></div>
          <div><h2>พิมพ์สติกเกอร์ผู้ป่วย</h2><div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>50 × 25mm · roll label</div></div>
          <div style={{ flex: 1 }} />
          <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
        </div>
        <div className="modal-body" style={{ display: 'flex', justifyContent: 'center', padding: 24 }}>
          <div style={{ width: 280, padding: 14, background: 'white', border: '1.5px dashed var(--line-strong)', borderRadius: 6, fontFamily: 'IBM Plex Sans Thai, sans-serif' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <Icon name="qr" size={50} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 800 }}>{form.title}{form.firstName} {form.lastName}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>HN: {form.hn} · {form.sex}/{form.age}y</div>
                <div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>Visit: V-2569-04211</div>
                <div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>{new Date().toLocaleDateString('th-TH')}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={() => setModal(null)}>ปิด</button>
          <button className="btn primary" onClick={() => {setModal(null);pushToast('พิมพ์สติกเกอร์แล้ว', 'ok');}}><Icon name="printer" size={14} /> พิมพ์ 4 ดวง</button>
        </div>
      </>

  });

  const printCert = () => setModal({
    kind: 'plain', dismissable: true,
    content:
    <>
        <div className="modal-header">
          <div className="icon-bubble" style={{ background: 'var(--teal-50)', color: 'var(--teal-600)' }}><Icon name="document" size={22} /></div>
          <div><h2>ใบรับรองแพทย์</h2><div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>เลือกประเภทใบรับรอง</div></div>
          <div style={{ flex: 1 }} />
          <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
        </div>
        <div className="modal-body">
          {[
        { l: 'ใบรับรองแพทย์ทั่วไป', s: 'General medical certificate · ลางาน, ลาเรียน' },
        { l: 'ใบรับรองสุขภาพ', s: 'Health certificate · สมัครงาน' },
        { l: 'ใบรับรองตรวจ STI', s: 'STI screening certificate · ขอเป็นพิเศษ' },
        { l: 'ใบรับรองการได้รับวัคซีน', s: 'Vaccination certificate' }].
        map((c) =>
        <div key={c.l} onClick={() => {setModal(null);pushToast(`พิมพ์ ${c.l} แล้ว`, 'ok');}}
        style={{ padding: 14, border: '1px solid var(--line)', borderRadius: 10, marginBottom: 8, cursor: 'pointer', display: 'flex', gap: 10, alignItems: 'center' }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--surface-2)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
              <Icon name="document" size={18} color="var(--teal-600)" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{c.l}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{c.s}</div>
              </div>
              <Icon name="chevronRight" size={14} color="var(--ink-faint)" />
            </div>
        )}
        </div>
      </>

  });

  const makeAppointment = () => setModal({
    kind: 'plain', dismissable: true,
    content:
    <>
        <div className="modal-header">
          <div className="icon-bubble" style={{ background: 'var(--info-soft)', color: 'var(--info)' }}><Icon name="calendar" size={22} /></div>
          <div><h2>นัดหมายติดตาม</h2><div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>ตั้งเวลานัด · SMS แจ้งเตือนอัตโนมัติ</div></div>
          <div style={{ flex: 1 }} />
          <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="field"><span className="field-label">วันที่นัด</span>
            <input className="input" defaultValue="14 พ.ค. 2569 (พฤ)" /></div>
          <div className="field"><span className="field-label">ช่วงเวลา</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
              {['09:00', '10:30', '13:00', '14:30'].map((t, i) => <button key={t} className={`btn sm ${i === 1 ? 'primary' : ''}`}>{t}</button>)}
            </div>
          </div>
          <div className="field"><span className="field-label">เหตุผล</span>
            <select className="select" defaultValue="follow"><option value="follow">ติดตามผลตรวจ STI</option><option>ฉีดวัคซีน</option><option>ปรึกษาเพิ่มเติม</option></select></div>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13 }}><input type="checkbox" defaultChecked /> ส่ง SMS เตือนล่วงหน้า 1 วัน</label>
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={() => setModal(null)}>ยกเลิก</button>
          <button className="btn primary" onClick={() => {setModal(null);pushToast('สร้างนัดหมาย 14 พ.ค. 10:30 แล้ว', 'ok');}}><Icon name="check" size={14} /> ยืนยันนัด</button>
        </div>
      </>

  });

  const referOut = () => setModal({
    kind: 'plain', dismissable: true,
    content:
    <>
        <div className="modal-header">
          <div className="icon-bubble" style={{ background: 'var(--warn-soft)', color: 'var(--warn)' }}><Icon name="share" size={22} /></div>
          <div><h2>ส่งต่อผู้ป่วย · Refer Out</h2><div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>ส่งไปยังโรงพยาบาลปลายทาง</div></div>
          <div style={{ flex: 1 }} />
          <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="field"><span className="field-label">โรงพยาบาลปลายทาง</span>
            <select className="select"><option>โรงพยาบาลชลบุรี</option><option>โรงพยาบาลพัทยาเมโมเรียล</option><option>โรงพยาบาลกรุงเทพพัทยา</option></select></div>
          <div className="field"><span className="field-label">แผนก</span>
            <select className="select"><option>OPD ผิวหนัง · Dermatology</option><option>คลินิกสุขภาพชาย</option><option>HIV Clinic</option></select></div>
          <div className="field"><span className="field-label">เหตุผลในการส่งต่อ</span>
            <textarea className="input" rows={3} placeholder="ระบุอาการ การวินิจฉัย และข้อมูลที่จำเป็น" /></div>
          <div className="field"><span className="field-label">ระดับความเร่งด่วน</span>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Routine', 'Urgent', 'Emergency'].map((l, i) => <button key={l} className={`btn sm ${i === 0 ? 'primary' : ''}`}>{l}</button>)}
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={() => setModal(null)}>ยกเลิก</button>
          <button className="btn primary" onClick={() => {setModal(null);pushToast('ส่ง Refer ไป รพ.ชลบุรี · พิมพ์เอกสารแนบ', 'ok');}}><Icon name="share" size={14} /> ยืนยันส่งต่อ</button>
        </div>
      </>

  });

  return (
    <div className="content scroll-y">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* TOP: Smart card panel (horizontal: scanner left, form right) */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3>ลงทะเบียนผู้ป่วยใหม่</h3>
              <div className="sub">Smart Card / ThaID API · กรอกครั้งเดียว ใช้ทั้งระบบ</div>
            </div>
            <span className="chip teal"><Icon name="shield" size={12} /> Encrypted</span>
          </div>
          <div className="card-body" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 18, alignItems: 'start' }} data-comment-anchor="acbca128d0-div-333-11">
            {/* LEFT: Photo + Smart card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Patient photo */}
              <div style={{
                aspectRatio: '3/4', borderRadius: 12, overflow: 'hidden',
                background: photo ? 'linear-gradient(135deg, #d4c4a8, #a89070)' : 'var(--surface-2)',
                border: '1px solid var(--line)', position: 'relative',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {photo ?
                <>
                    {/* Mock portrait silhouette */}
                    <svg viewBox="0 0 100 130" style={{ width: '70%', height: '70%' }}>
                      <circle cx="50" cy="42" r="22" fill="rgba(60,40,30,0.7)" />
                      <path d="M 18 130 Q 18 78 50 78 Q 82 78 82 130 Z" fill="rgba(60,40,30,0.7)" />
                    </svg>
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '6px 10px', background: 'rgba(0,0,0,0.6)', color: 'white', fontSize: 10, display: 'flex', justifyContent: 'space-between' }}>
                      <span>ThaID Photo</span><span>verified ✓</span>
                    </div>
                  </> :

                <div style={{ textAlign: 'center', color: 'var(--ink-faint)' }}>
                    <Icon name="user" size={48} />
                    <div style={{ fontSize: 11, marginTop: 6 }}>ยังไม่มีรูปผู้ป่วย</div>
                  </div>
                }
                <button className="icon-btn" style={{ position: 'absolute', top: 6, right: 6, background: 'rgba(255,255,255,0.9)' }} title="อัปโหลดรูป">
                  <Icon name="upload" size={12} />
                </button>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="btn sm" style={{ flex: 1 }}><Icon name="camera" size={12} /> ถ่ายรูป</button>
                <button className="btn sm" style={{ flex: 1 }}><Icon name="upload" size={12} /> อัปโหลด</button>
              </div>

              {/* Smart card scanner */}
              <div onClick={tapCard} style={{
                cursor: smartCardLoaded ? 'default' : 'pointer',
                border: '2px dashed var(--teal-300)', borderRadius: 12,
                background: smartCardLoaded ? 'var(--teal-50)' : 'linear-gradient(135deg, var(--pink-50), var(--teal-50))',
                padding: 16, textAlign: 'center', transition: 'all 200ms ease'
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: smartCardLoaded ? 'var(--ok)' : 'var(--surface)',
                  color: smartCardLoaded ? 'white' : 'var(--teal-600)',
                  margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: 'var(--sh-1)',
                  animation: scanning ? 'pulse 1.2s ease infinite' : 'none'
                }}>
                  <Icon name={smartCardLoaded ? 'check' : 'smartCard'} size={22} />
                </div>
                <div style={{ fontWeight: 700, fontSize: 13 }}>
                  {scanning ? 'กำลังอ่าน...' : smartCardLoaded ? 'อ่านสำเร็จ' : 'แตะบัตรประชาชน'}
                </div>
                <div style={{ fontSize: 10, color: 'var(--ink-faint)', marginTop: 2 }}>ThaID API</div>
              </div>
            </div>

            {/* RIGHT: Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Section: identity */}
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-faint)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>1. ข้อมูลส่วนตัว · Personal info</div>
                <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr 80px', gap: 10 }}>
                  <div className="field"><span className="field-label">คำนำหน้า <span className="req">*</span></span>
                    <select className="select" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}>
                      <option value="">—</option><option>นาย</option><option>นาง</option><option>นางสาว</option><option>เด็กชาย</option><option>เด็กหญิง</option>
                    </select></div>
                  <div className="field"><span className="field-label">ชื่อ <span className="req">*</span></span>
                    <input className="input" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="ชื่อจริง" /></div>
                  <div className="field"><span className="field-label">นามสกุล <span className="req">*</span></span>
                    <input className="input" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="นามสกุล" /></div>
                  <div className="field"><span className="field-label">ชื่อเล่น</span>
                    <input className="input" value={form.nickname} onChange={(e) => setForm({ ...form, nickname: e.target.value })} placeholder="optional" /></div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr', gap: 10, marginTop: 8 }}>
                  <div className="field"><span className="field-label">Title</span>
                    <select className="select" value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })}>
                      <option value="">—</option><option>Mr.</option><option>Mrs.</option><option>Ms.</option>
                    </select></div>
                  <div className="field"><span className="field-label">First name (EN)</span>
                    <input className="input" value={form.firstEn} onChange={(e) => setForm({ ...form, firstEn: e.target.value })} placeholder="English" /></div>
                  <div className="field"><span className="field-label">Last name (EN)</span>
                    <input className="input" value={form.lastEn} onChange={(e) => setForm({ ...form, lastEn: e.target.value })} placeholder="English" /></div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(160px, 1.6fr) minmax(110px, 1fr) 90px 80px 90px 110px 100px', gap: 10, marginTop: 8 }}>
                  <div className="field">
                    <span className="field-label">วันเกิด (พ.ศ.) <span className="req">*</span></span>
                    <input className="input num" value={form.dobBE} onChange={(e) => updateDOB(e.target.value)}
                    placeholder="DDMMYYYY · เช่น 08082537" />
                  </div>
                  <div className="field">
                    <span className="field-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Icon name="refresh" size={10} color="var(--teal-600)" /> ค.ศ. (auto)
                    </span>
                    <input className="input num" value={form.dobCE} readOnly
                    style={{ background: 'var(--teal-50)', color: 'var(--teal-700)', fontWeight: 600 }} placeholder="—" />
                  </div>
                  <div className="field"><span className="field-label">อายุ</span>
                    <input className="input num" value={form.age ? form.age + ' y' : ''} readOnly
                    style={{ background: 'var(--surface-2)', fontWeight: 600 }} /></div>
                  <div className="field"><span className="field-label">เพศ <span className="req">*</span></span>
                    <select className="select" value={form.sex} onChange={(e) => setForm({ ...form, sex: e.target.value })}>
                      <option value="">—</option><option>M</option><option>F</option><option>Other</option>
                    </select></div>
                  <div className="field" data-comment-anchor="f604f6d2a1-div-440-19"><span className="field-label">หมู่เลือด</span>
                    <select className="select" value={form.bloodType} onChange={(e) => setForm({ ...form, bloodType: e.target.value })}>
                      <option value="">—</option><option>A</option><option>B</option><option>AB</option><option>O</option>
                    </select></div>
                  <div className="field"><span className="field-label">Rh</span>
                    <select className="select" value={form.rh} onChange={(e) => setForm({ ...form, rh: e.target.value })}>
                      <option value="">—</option><option value="positive">Rh+ (Positive)</option><option value="negative">Rh− (Negative)</option><option value="unknown">ไม่ทราบ</option>
                    </select></div>
                  <div className="field"><span className="field-label">สัญชาติ</span>
                    <input className="input" value={form.nationality} onChange={(e) => setForm({ ...form, nationality: e.target.value })} /></div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 10, marginTop: 8 }}>
                  <div className="field"><span className="field-label">ศาสนา</span>
                    <select className="select" value={form.religion} onChange={(e) => setForm({ ...form, religion: e.target.value })}>
                      <option value="">—</option><option>พุทธ</option><option>คริสต์</option><option>อิสลาม</option><option>ฮินดู</option><option>อื่นๆ</option>
                    </select></div>
                  <div className="field"><span className="field-label">สถานภาพสมรส</span>
                    <select className="select" value={form.maritalStatus} onChange={(e) => setForm({ ...form, maritalStatus: e.target.value })}>
                      <option value="">—</option><option>โสด</option><option>สมรส</option><option>หย่า</option><option>หม้าย</option>
                    </select></div>
                  <div className="field" style={{ gridColumn: 'span 2' }}><span className="field-label">อาชีพ</span>
                    <input className="input" value={form.occupation} onChange={(e) => setForm({ ...form, occupation: e.target.value })} placeholder="เช่น พนักงานบริษัท" /></div>
                </div>
              </div>

              {/* Section: ID + Scheme */}
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-faint)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>2. เลขประจำตัว · สิทธิ์การรักษา</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1.2fr 1fr', gap: 10 }}>
                  <div className="field"><span className="field-label">เลขบัตรประชาชน</span>
                    <input className="input num" value={form.citizen} onChange={(e) => setForm({ ...form, citizen: e.target.value })} /></div>
                  <div className="field"><span className="field-label">Passport (ต่างชาติ)</span>
                    <input className="input mono" value={form.passport} onChange={(e) => setForm({ ...form, passport: e.target.value })} /></div>
                  <div className="field"><span className="field-label">สิทธิ์การรักษา <span className="req">*</span></span>
                    <select className="select" value={form.scheme} onChange={(e) => setForm({ ...form, scheme: e.target.value })}>
                      <option value="">เลือก</option>
                      <option>บัตรทอง (UC)</option><option>ประกันสังคม</option><option>ข้าราชการ</option>
                      <option>จ่ายเอง</option><option>โครงการนิรนาม</option>
                    </select></div>
                  <div className="field"><span className="field-label">เลขสิทธิ์ / สถานพยาบาล</span>
                    <input className="input" value={form.schemeNo} onChange={(e) => setForm({ ...form, schemeNo: e.target.value })} placeholder="—" /></div>
                </div>
              </div>

              {/* Section: Contact */}
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-faint)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>3. ติดต่อ · Contact</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div className="field"><span className="field-label">โทรศัพท์ <span className="req">*</span></span>
                    <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0xx-xxx-xxxx" /></div>
                  <div className="field"><span className="field-label">Email</span>
                    <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="optional" /></div>
                </div>
              </div>

              {/* Section: Address 1 */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-faint)', textTransform: 'uppercase', letterSpacing: 0.5 }}>4. ที่อยู่ตามทะเบียนบ้าน</div>
                  <Icon name="home" size={11} color="var(--ink-faint)" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1.2fr', gap: 10 }}>
                  <div className="field"><span className="field-label">บ้านเลขที่</span>
                    <input className="input" value={form.addr1_house} onChange={(e) => setForm({ ...form, addr1_house: e.target.value })} /></div>
                  <div className="field"><span className="field-label">หมู่</span>
                    <input className="input" value={form.addr1_moo} onChange={(e) => setForm({ ...form, addr1_moo: e.target.value })} /></div>
                  <div className="field"><span className="field-label">ซอย</span>
                    <input className="input" value={form.addr1_soi} onChange={(e) => setForm({ ...form, addr1_soi: e.target.value })} /></div>
                  <div className="field"><span className="field-label">ถนน</span>
                    <input className="input" value={form.addr1_road} onChange={(e) => setForm({ ...form, addr1_road: e.target.value })} /></div>
                  <div className="field"><span className="field-label">ตำบล/แขวง</span>
                    <input className="input" value={form.addr1_subdistrict} onChange={(e) => setForm({ ...form, addr1_subdistrict: e.target.value })} /></div>
                  <div className="field"><span className="field-label">อำเภอ/เขต</span>
                    <input className="input" value={form.addr1_district} onChange={(e) => setForm({ ...form, addr1_district: e.target.value })} /></div>
                  <div className="field"><span className="field-label">จังหวัด</span>
                    <input className="input" value={form.addr1_province} onChange={(e) => setForm({ ...form, addr1_province: e.target.value })} /></div>
                  <div className="field"><span className="field-label">รหัสไปรษณีย์</span>
                    <input className="input num" value={form.addr1_zip} onChange={(e) => setForm({ ...form, addr1_zip: e.target.value.replace(/\D/g, '').slice(0, 5) })} /></div>
                </div>
              </div>

              {/* Section: Address 2 */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-faint)', textTransform: 'uppercase', letterSpacing: 0.5 }}>5. ที่อยู่ปัจจุบัน · Current address</div>
                  <Icon name="mapPin" size={11} color="var(--ink-faint)" />
                  <div style={{ flex: 1 }} />
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.sameAsAddr1} onChange={(e) => copyAddr1To2(e.target.checked)}
                    style={{ width: 14, height: 14, accentColor: 'var(--teal-600)' }} />
                    ใช้ที่อยู่เดียวกับทะเบียนบ้าน
                  </label>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1.2fr', gap: 10, opacity: form.sameAsAddr1 ? 0.55 : 1 }}>
                  <div className="field"><span className="field-label">บ้านเลขที่</span>
                    <input className="input" value={form.addr2_house} disabled={form.sameAsAddr1} onChange={(e) => setForm({ ...form, addr2_house: e.target.value })} /></div>
                  <div className="field"><span className="field-label">หมู่</span>
                    <input className="input" value={form.addr2_moo} disabled={form.sameAsAddr1} onChange={(e) => setForm({ ...form, addr2_moo: e.target.value })} /></div>
                  <div className="field"><span className="field-label">ซอย</span>
                    <input className="input" value={form.addr2_soi} disabled={form.sameAsAddr1} onChange={(e) => setForm({ ...form, addr2_soi: e.target.value })} /></div>
                  <div className="field"><span className="field-label">ถนน</span>
                    <input className="input" value={form.addr2_road} disabled={form.sameAsAddr1} onChange={(e) => setForm({ ...form, addr2_road: e.target.value })} /></div>
                  <div className="field"><span className="field-label">ตำบล/แขวง</span>
                    <input className="input" value={form.addr2_subdistrict} disabled={form.sameAsAddr1} onChange={(e) => setForm({ ...form, addr2_subdistrict: e.target.value })} /></div>
                  <div className="field"><span className="field-label">อำเภอ/เขต</span>
                    <input className="input" value={form.addr2_district} disabled={form.sameAsAddr1} onChange={(e) => setForm({ ...form, addr2_district: e.target.value })} /></div>
                  <div className="field"><span className="field-label">จังหวัด</span>
                    <input className="input" value={form.addr2_province} disabled={form.sameAsAddr1} onChange={(e) => setForm({ ...form, addr2_province: e.target.value })} /></div>
                  <div className="field"><span className="field-label">รหัสไปรษณีย์</span>
                    <input className="input num" value={form.addr2_zip} disabled={form.sameAsAddr1} onChange={(e) => setForm({ ...form, addr2_zip: e.target.value.replace(/\D/g, '').slice(0, 5) })} /></div>
                </div>
              </div>

              {/* Section: Emergency contact */}
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-faint)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>6. ผู้ติดต่อฉุกเฉิน · Emergency contact</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 10 }}>
                  <div className="field"><span className="field-label">ชื่อ-สกุล</span>
                    <input className="input" value={form.ec_name} onChange={(e) => setForm({ ...form, ec_name: e.target.value })} /></div>
                  <div className="field"><span className="field-label">ความสัมพันธ์</span>
                    <select className="select" value={form.ec_relation} onChange={(e) => setForm({ ...form, ec_relation: e.target.value })}>
                      <option value="">—</option><option>บิดา</option><option>มารดา</option><option>คู่สมรส</option><option>พี่/น้อง</option><option>ลูก</option><option>เพื่อน</option><option>อื่นๆ</option>
                    </select></div>
                  <div className="field"><span className="field-label">โทรศัพท์</span>
                    <input className="input" value={form.ec_phone} onChange={(e) => setForm({ ...form, ec_phone: e.target.value })} /></div>
                </div>
              </div>

              {/* Action bar */}
              <div style={{ display: 'flex', gap: 10, marginTop: 6, paddingTop: 14, borderTop: '1px solid var(--line)', flexWrap: 'wrap' }}>
                <button className="btn ghost" onClick={() => setForm({ title: '', firstName: '', lastName: '', titleEn: '', firstEn: '', lastEn: '', nickname: '', hn: '', dobBE: '', dobCE: '', age: '', sex: '', bloodType: '', phone: '', email: '', nationality: 'ไทย', religion: '', occupation: '', maritalStatus: '', citizen: '', passport: '', scheme: '', schemeNo: '', addr1_house: '', addr1_moo: '', addr1_soi: '', addr1_road: '', addr1_subdistrict: '', addr1_district: '', addr1_province: '', addr1_zip: '', sameAsAddr1: false, addr2_house: '', addr2_moo: '', addr2_soi: '', addr2_road: '', addr2_subdistrict: '', addr2_district: '', addr2_province: '', addr2_zip: '', ec_name: '', ec_relation: '', ec_phone: '' })}>
                  <Icon name="x" size={12} /> ล้างฟอร์ม
                </button>
                <button className="btn" onClick={printSticker} disabled={!form.firstName}><Icon name="printer" size={14} /> พิมพ์สติกเกอร์</button>
                <button className="btn" onClick={printCert} disabled={!form.firstName}><Icon name="document" size={14} /> ใบรับรองแพทย์</button>
                <button className="btn" onClick={makeAppointment} disabled={!form.firstName}><Icon name="calendar" size={14} /> นัดหมาย</button>
                <button className="btn" onClick={referOut} disabled={!form.firstName}><Icon name="share" size={14} /> Refer ออก</button>
                <div style={{ flex: 1 }} />
                <button className="btn primary" style={{ minWidth: 280 }} disabled={!form.firstName || !form.lastName || !form.scheme}
                onClick={() => {pushToast(`สร้าง Visit สำเร็จ · ส่งต่อพยาบาลคัดกรอง`, 'ok');}}>
                  <Icon name="check" size={16} /> สร้าง Visit + ส่งคัดกรอง
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: Search existing + Today's queue side by side */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div className="card-header">
            <div><h3>ค้นหาผู้ป่วยเก่า</h3><div className="sub">Search by HN, name, citizen ID</div></div>
            <button className="btn sm"><Icon name="refresh" size={14} /> Refresh</button>
          </div>
          <div className="card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
            <Autocomplete items={patients}
              getLabel={(p) => displayName(p, anonymous)} getCode={(p) => p.hn}
              getHint={(p) => `${p.sex} · ${p.age}y · ${p.cc}`}
              placeholder="HN, ชื่อ, queue · พิมพ์เพื่อค้นหา"
              onPick={(p) => {setCurrentPatientId(p.id);pushToast(`เลือกผู้ป่วย ${displayName(p, anonymous)}`);}} />
            <div style={{ flex: 1, overflow: 'auto', border: '1px solid var(--line)', borderRadius: 10 }}>
              <table className="tbl">
                <thead><tr><th>HN</th><th>Patient</th><th>Last visit</th><th>Stage</th><th></th></tr></thead>
                <tbody>
                  {patients.slice(0, 8).map((p) =>
                    <tr key={p.id} onClick={() => setCurrentPatientId(p.id)} className={currentPatient?.id === p.id ? 'active' : ''}>
                      <td className="mono">{displayHN(p, anonymous)}</td>
                      <td>{displayName(p, anonymous)}<div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{p.sex} · {p.age}y</div></td>
                      <td className="mono" style={{ fontSize: 11 }}>30 เม.ย. 2569</td>
                      <td><span className="chip">{p.stage}</span></td>
                      <td><Icon name="chevronRight" size={14} color="var(--ink-faint)" /></td>
                    </tr>
                    )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Today's queue */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div className="card-header">
            <div><h3>คิววันนี้</h3><div className="sub">{patients.length} visits · 30 เม.ย. 2569</div></div>
            <span className="chip pink"><Icon name="users" size={12} /> {patients.length}</span>
          </div>
          <div className="card-body scroll-y" style={{ maxHeight: 280, display: 'flex', flexDirection: 'column', gap: 8, overflow: 'auto' }}>
            {patients.slice(0, 10).map((p) =>
              <div key={p.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 10px', background: 'var(--surface-2)', borderRadius: 10, cursor: 'pointer' }}
              onClick={() => setCurrentPatientId(p.id)}>
                <div className="avatar" style={{ width: 30, height: 30, fontSize: 11 }}>{p.q}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {displayName(p, anonymous)}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{p.stage} · {fmtTimer(p.wait)}</div>
                </div>
                <StageBar stage={p.stage} size="sm" />
              </div>
              )}
          </div>
        </div>
        </div>
      </div>
    </div>);

}

// ============ 2. NURSE (variation B — single page V/S + STI risk) ============
function NurseScreen() {
  const { currentPatient, anonymous, advancePatient, pushToast, setModal } = useHIS();
  const [vitals, setV] = uS({ sbp: '', dbp: '', hr: '', temp: '', spo2: '', wt: '', ht: '', rr: '' });
  const [stiRisk, setSTI] = uS({ partners: false, condom: false, ivdu: false, sexwork: false, prior: false });
  const [stiNote, setStiNote] = uS('');
  const refs = uR({});
  // (#19) Service status — distinct from queue stage
  const [serviceStatus, setServiceStatus] = uS('walkin'); // walkin | appointment | followup | refer-in | walk-out | emergency
  // (#20) Lifestyle: menstruation, smoking, alcohol, substances
  const [lmp, setLmp] = uS({ date: '', regular: 'regular', pregnancy: 'no' });
  const [smoking, setSmoking] = uS({ status: 'never', perDay: '', years: '' });
  const [alcohol, setAlcohol] = uS({ status: 'never', drinksPerWk: '' });
  const [substance, setSubstance] = uS({ status: 'never', types: [] });
  // (#21) Key Population
  const [kp, setKp] = uS({ msm: false, fsw: false, msw: false, tgw: false, pwid: false, prisoner: false, migrant: false, youth: false });
  // (#23) Two-tier risk
  const [riskClinical, setRiskClinical] = uS('low'); // low | medium | high
  const [riskBehavioral, setRiskBehavioral] = uS('low');

  const STATUS_OPTS = [
  { v: 'walkin', l: 'Walk-in', icon: 'user', color: 'var(--teal-600)', bg: 'var(--teal-50)' },
  { v: 'appointment', l: 'นัดหมาย', icon: 'calendar', color: 'var(--info)', bg: 'var(--info-soft)' },
  { v: 'followup', l: 'ติดตามผล', icon: 'refresh', color: 'var(--pink-600)', bg: 'var(--pink-50)' },
  { v: 'refer-in', l: 'Refer in', icon: 'arrowRight', color: 'oklch(60% 0.17 280)', bg: 'oklch(96% 0.04 280)' },
  { v: 'walk-out', l: 'ขอทราบผล', icon: 'eye', color: 'var(--ink-soft)', bg: 'var(--surface-2)' },
  { v: 'emergency', l: 'ด่วน · Urgent', icon: 'alertTriangle', color: 'var(--warn)', bg: 'var(--warn-tint)' }];

  const SUBST_OPTS = ['ยาบ้า', 'กัญชา', 'ยาอี', 'โคเคน', 'เฮโรอีน', 'สารระเหย', 'อื่นๆ'];

  const toggleSubst = (s) => setSubstance((x) => ({ ...x, types: x.types.includes(s) ? x.types.filter((t) => t !== s) : [...x.types, s] }));
  const toggleKp = (k) => setKp((x) => ({ ...x, [k]: !x[k] }));

  const printSticker = () => setModal({
    kind: 'plain', dismissable: true,
    content: <>
      <div className="modal-header">
        <div className="icon-bubble" style={{ background: 'var(--pink-50)', color: 'var(--pink-600)' }}><Icon name="printer" size={22} /></div>
        <div><h2>พิมพ์สติกเกอร์ผู้ป่วย</h2><div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>50 × 25mm · 4 ดวง</div></div>
        <div style={{ flex: 1 }} />
        <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
      </div>
      <div className="modal-body" style={{ display: 'flex', justifyContent: 'center', padding: 24 }}>
        <div style={{ width: 280, padding: 14, background: 'white', border: '1.5px dashed var(--line-strong)', borderRadius: 6 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <Icon name="qr" size={50} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 800 }}>{currentPatient?.name || '—'}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>HN: {currentPatient?.hn} · {currentPatient?.sex}/{currentPatient?.age}y</div>
              <div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>Visit: {currentPatient?.visit}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-footer">
        <button className="btn" onClick={() => setModal(null)}>ปิด</button>
        <button className="btn primary" onClick={() => {setModal(null);pushToast('พิมพ์สติกเกอร์แล้ว', 'ok');}}><Icon name="printer" size={14} /> พิมพ์</button>
      </div>
    </>
  });

  const makeAppt = () => setModal({
    kind: 'plain', dismissable: true,
    content: <>
      <div className="modal-header">
        <div className="icon-bubble" style={{ background: 'var(--info-soft)', color: 'var(--info)' }}><Icon name="calendar" size={22} /></div>
        <div><h2>นัดหมายติดตาม</h2><div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>เลือกวัน + เวลา · SMS แจ้งเตือนอัตโนมัติ</div></div>
        <div style={{ flex: 1 }} />
        <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
      </div>
      <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="field"><span className="field-label">วันที่นัด</span><input className="input" defaultValue="14 พ.ค. 2569 (พฤ)" /></div>
        <div className="field"><span className="field-label">ช่วงเวลา</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
            {['09:00', '10:30', '13:00', '14:30'].map((t, i) => <button key={t} className={`btn sm ${i === 1 ? 'primary' : ''}`}>{t}</button>)}
          </div>
        </div>
        <div className="field"><span className="field-label">เหตุผล</span>
          <select className="select" defaultValue="follow"><option value="follow">ติดตามผลตรวจ</option><option>ฉีดวัคซีน</option><option>ปรึกษาเพิ่มเติม</option></select></div>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13 }}><input type="checkbox" defaultChecked /> ส่ง SMS เตือนล่วงหน้า 1 วัน</label>
      </div>
      <div className="modal-footer">
        <button className="btn" onClick={() => setModal(null)}>ยกเลิก</button>
        <button className="btn primary" onClick={() => {setModal(null);pushToast('สร้างนัดหมาย 14 พ.ค. 10:30 แล้ว', 'ok');}}><Icon name="check" size={14} /> ยืนยัน</button>
      </div>
    </>
  });

  const referOut = () => setModal({
    kind: 'plain', dismissable: true,
    content: <>
      <div className="modal-header">
        <div className="icon-bubble" style={{ background: 'var(--warn-soft)', color: 'var(--warn)' }}><Icon name="share" size={22} /></div>
        <div><h2>Refer Out</h2><div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>ส่งไปยังโรงพยาบาลปลายทาง</div></div>
        <div style={{ flex: 1 }} />
        <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
      </div>
      <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="field"><span className="field-label">โรงพยาบาลปลายทาง</span>
          <select className="select"><option>โรงพยาบาลชลบุรี</option><option>โรงพยาบาลพัทยาเมโมเรียล</option><option>โรงพยาบาลกรุงเทพพัทยา</option></select></div>
        <div className="field"><span className="field-label">แผนก</span>
          <select className="select"><option>OPD ผิวหนัง</option><option>คลินิกสุขภาพชาย</option><option>HIV Clinic</option></select></div>
        <div className="field"><span className="field-label">เหตุผล</span><textarea className="input" rows={3} /></div>
      </div>
      <div className="modal-footer">
        <button className="btn" onClick={() => setModal(null)}>ยกเลิก</button>
        <button className="btn primary" onClick={() => {setModal(null);pushToast('ส่ง Refer แล้ว', 'ok');}}><Icon name="share" size={14} /> ยืนยัน</button>
      </div>
    </>
  });

  const printCert = () => setModal({
    kind: 'plain', dismissable: true,
    content: <>
      <div className="modal-header">
        <div className="icon-bubble" style={{ background: 'var(--teal-50)', color: 'var(--teal-600)' }}><Icon name="document" size={22} /></div>
        <div><h2>ใบรับรองแพทย์</h2><div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>เลือกประเภท</div></div>
        <div style={{ flex: 1 }} />
        <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
      </div>
      <div className="modal-body">
        {[
        { l: 'ใบรับรองแพทย์ทั่วไป', s: 'ลางาน, ลาเรียน' },
        { l: 'ใบรับรองสุขภาพ', s: 'สมัครงาน' },
        { l: 'ใบรับรองตรวจ STI', s: 'ขอเป็นพิเศษ' }].
        map((c) =>
        <div key={c.l} onClick={() => {setModal(null);pushToast(`พิมพ์ ${c.l} แล้ว`, 'ok');}}
        style={{ padding: 14, border: '1px solid var(--line)', borderRadius: 10, marginBottom: 8, cursor: 'pointer', display: 'flex', gap: 10, alignItems: 'center' }}>
            <Icon name="document" size={18} color="var(--teal-600)" />
            <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600 }}>{c.l}</div><div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{c.s}</div></div>
            <Icon name="chevronRight" size={14} color="var(--ink-faint)" />
          </div>
        )}
      </div>
    </>
  });

  const fields = ['sbp', 'dbp', 'hr', 'temp', 'spo2', 'wt', 'ht', 'rr'];
  const onEnter = (i) => (e) => {
    if (e.key === 'Enter' && refs.current[fields[i + 1]]) {
      e.preventDefault();
      refs.current[fields[i + 1]].focus();
    }
  };
  const riskCount = Object.values(stiRisk).filter(Boolean).length;
  const riskLabel = riskCount >= 3 ? 'HIGH' : riskCount >= 1 ? 'MEDIUM' : 'LOW';
  const riskColor = riskCount >= 3 ? 'warn' : riskCount >= 1 ? 'amber' : 'ok';

  return (
    <>
      <PatientBanner patient={currentPatient} />
      <div className="content scroll-y">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* TOP: Vital signs — full width, horizontal grid */}
          <div className="card">
            <div className="card-header">
              <div><h3>Vital signs · สัญญาณชีพ</h3><div className="sub">กด Enter ↵ เพื่อข้ามไปช่องถัดไป — ไม่มี modal คั่น</div></div>
              <span className="chip teal"><Icon name="activity" size={12} /> Auto-validate</span>
            </div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                {/* Left: BP + HR + RR */}
                <div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="heartRate" size={14} color="var(--pink-500)" /> BP (Systolic)</span>
                    <input ref={(el) => refs.current.sbp = el} className={`v-input ${vitals.sbp ? 'filled' : ''}`} value={vitals.sbp}
                    onChange={(e) => setV({ ...vitals, sbp: e.target.value.replace(/\D/g, '').slice(0, 3) })} onKeyDown={onEnter(0)} placeholder="—" />
                    <span className="v-unit">mmHg</span>
                    <span className="v-range">90 – 130</span>
                    {vitals.sbp && <span className={`v-status ${parseInt(vitals.sbp) > 140 ? 'high' : parseInt(vitals.sbp) < 90 ? 'warn' : 'normal'}`}>
                      {parseInt(vitals.sbp) > 140 ? 'HIGH' : parseInt(vitals.sbp) < 90 ? 'LOW' : 'OK'}</span>}
                  </div>
                  <div className="vitals-row">
                    <span className="label">BP (Diastolic)</span>
                    <input ref={(el) => refs.current.dbp = el} className={`v-input ${vitals.dbp ? 'filled' : ''}`} value={vitals.dbp}
                    onChange={(e) => setV({ ...vitals, dbp: e.target.value.replace(/\D/g, '').slice(0, 3) })} onKeyDown={onEnter(1)} placeholder="—" />
                    <span className="v-unit">mmHg</span>
                    <span className="v-range">60 – 85</span>
                    {vitals.dbp && <span className={`v-status normal`}>OK</span>}
                  </div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="activity" size={14} color="var(--teal-600)" /> Pulse</span>
                    <input ref={(el) => refs.current.hr = el} className={`v-input ${vitals.hr ? 'filled' : ''}`} value={vitals.hr}
                    onChange={(e) => setV({ ...vitals, hr: e.target.value.replace(/\D/g, '').slice(0, 3) })} onKeyDown={onEnter(2)} placeholder="—" />
                    <span className="v-unit">bpm</span>
                    <span className="v-range">60 – 100</span>
                  </div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="lungs" size={14} color="var(--info)" /> RR</span>
                    <input ref={(el) => refs.current.rr = el} className={`v-input ${vitals.rr ? 'filled' : ''}`} value={vitals.rr}
                    onChange={(e) => setV({ ...vitals, rr: e.target.value.replace(/\D/g, '').slice(0, 2) })} onKeyDown={onEnter(7)} placeholder="—" />
                    <span className="v-unit">/min</span>
                    <span className="v-range">12 – 20</span>
                  </div>
                </div>
                {/* Right */}
                <div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="thermometer" size={14} color="var(--warn)" /> Temperature</span>
                    <input ref={(el) => refs.current.temp = el} className={`v-input ${vitals.temp ? 'filled' : ''}`} value={vitals.temp}
                    onChange={(e) => setV({ ...vitals, temp: e.target.value.replace(/[^\d.]/g, '').slice(0, 4) })} onKeyDown={onEnter(3)} placeholder="—" />
                    <span className="v-unit">°C</span>
                    <span className="v-range">36.0 – 37.5</span>
                    {vitals.temp && parseFloat(vitals.temp) >= 37.5 && <span className="v-status warn">FEVER</span>}
                  </div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="drop" size={14} color="var(--info)" /> SpO₂</span>
                    <input ref={(el) => refs.current.spo2 = el} className={`v-input ${vitals.spo2 ? 'filled' : ''}`} value={vitals.spo2}
                    onChange={(e) => setV({ ...vitals, spo2: e.target.value.replace(/\D/g, '').slice(0, 3) })} onKeyDown={onEnter(4)} placeholder="—" />
                    <span className="v-unit">%</span>
                    <span className="v-range">95 – 100</span>
                  </div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="scale" size={14} /> Weight</span>
                    <input ref={(el) => refs.current.wt = el} className={`v-input ${vitals.wt ? 'filled' : ''}`} value={vitals.wt}
                    onChange={(e) => setV({ ...vitals, wt: e.target.value.replace(/[^\d.]/g, '').slice(0, 5) })} onKeyDown={onEnter(5)} placeholder="—" />
                    <span className="v-unit">kg</span>
                    <span className="v-range">—</span>
                  </div>
                  <div className="vitals-row">
                    <span className="label">Height</span>
                    <input ref={(el) => refs.current.ht = el} className={`v-input ${vitals.ht ? 'filled' : ''}`} value={vitals.ht}
                    onChange={(e) => setV({ ...vitals, ht: e.target.value.replace(/\D/g, '').slice(0, 3) })} onKeyDown={onEnter(6)} placeholder="—" />
                    <span className="v-unit">cm</span>
                    <span className="v-range">—</span>
                  </div>
                </div>
              </div>
              <div className="divider" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="field"><span className="field-label">CC · อาการสำคัญ</span>
                  <textarea className="input" rows={2} placeholder="พิมพ์อาการ หรือใช้ macro F2"
                  defaultValue={currentPatient?.cc || ''} /></div>
                <div className="field"><span className="field-label">HPI · ประวัติ</span>
                  <textarea className="input" rows={2} placeholder="ระยะเวลา · อาการร่วม · การรักษามาก่อน" /></div>
              </div>
            </div>
          </div>

          {/* (#19) Service status selector */}
          <div className="card">
            <div className="card-header">
              <div><h3>สถานะผู้รับบริการ · Service status</h3><div className="sub">เลือกประเภทการมาตรวจ — ส่งผลต่อ flow และเอกสาร</div></div>
              <span className="chip" style={{ background: STATUS_OPTS.find((s) => s.v === serviceStatus)?.bg, color: STATUS_OPTS.find((s) => s.v === serviceStatus)?.color, fontWeight: 700 }}>
                <Icon name={STATUS_OPTS.find((s) => s.v === serviceStatus)?.icon} size={11} />
                {STATUS_OPTS.find((s) => s.v === serviceStatus)?.l}
              </span>
            </div>
            <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
              {STATUS_OPTS.map((s) => {
                const active = serviceStatus === s.v;
                return (
                  <button key={s.v} onClick={() => setServiceStatus(s.v)}
                  style={{
                    padding: 14, border: `1.5px solid ${active ? s.color : 'var(--line)'}`, borderRadius: 10,
                    background: active ? s.bg : 'white', cursor: 'pointer',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                    transition: 'all 150ms', textAlign: 'center'
                  }}>
                    <Icon name={s.icon} size={22} color={active ? s.color : 'var(--ink-faint)'} />
                    <span style={{ fontSize: 12, fontWeight: active ? 700 : 500, color: active ? s.color : 'var(--ink)' }}>{s.l}</span>
                  </button>);

              })}
            </div>
          </div>

          {/* (#20) Lifestyle: Menstruation + Smoking + Alcohol + Substance */}
          <div className="card">
            <div className="card-header">
              <div><h3>ประวัติพฤติกรรม · Lifestyle history</h3><div className="sub">ประจำเดือน · บุหรี่ · สุรา · สารเสพติด</div></div>
            </div>
            <div className="card-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 14 }}>
              {/* Menstruation */}
              <div style={{ padding: 12, background: 'var(--pink-50)', borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <Icon name="drop" size={14} color="var(--pink-600)" />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>ประจำเดือน · LMP</span>
                </div>
                <div className="field"><span className="field-label">วันแรกของรอบล่าสุด</span>
                  <input className="input" placeholder="DD/MM/YYYY" value={lmp.date} onChange={(e) => setLmp({ ...lmp, date: e.target.value })} /></div>
                <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
                  {[['regular', 'สม่ำเสมอ'], ['irregular', 'ไม่สม่ำเสมอ'], ['amenorrhea', 'ขาด']].map(([v, l]) =>
                  <button key={v} onClick={() => setLmp({ ...lmp, regular: v })} className="btn sm"
                  style={{ flex: 1, fontSize: 10, padding: '4px 6px', background: lmp.regular === v ? 'var(--pink-100)' : 'white', borderColor: lmp.regular === v ? 'var(--pink-500)' : 'var(--line)', color: lmp.regular === v ? 'var(--pink-700)' : 'var(--ink)' }}>{l}</button>
                  )}
                </div>
                <div style={{ marginTop: 8, fontSize: 11, fontWeight: 600 }}>การตั้งครรภ์</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
                  {[['no', 'ไม่'], ['suspected', 'สงสัย'], ['pregnant', 'ตั้งครรภ์']].map(([v, l]) =>
                  <button key={v} onClick={() => setLmp({ ...lmp, pregnancy: v })} className="btn sm"
                  style={{ flex: 1, fontSize: 10, padding: '4px 6px', background: lmp.pregnancy === v ? 'var(--pink-100)' : 'white', borderColor: lmp.pregnancy === v ? 'var(--pink-500)' : 'var(--line)', color: lmp.pregnancy === v ? 'var(--pink-700)' : 'var(--ink)' }}>{l}</button>
                  )}
                </div>
              </div>
              {/* Smoking */}
              <div style={{ padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <Icon name="alertCircle" size={14} color="var(--warn)" />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>บุหรี่ · Smoking</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {[['never', 'ไม่เคยสูบ'], ['former', 'เคยสูบ · เลิกแล้ว'], ['current', 'สูบอยู่']].map(([v, l]) =>
                  <button key={v} onClick={() => setSmoking({ ...smoking, status: v })} className="btn sm"
                  style={{ justifyContent: 'flex-start', fontSize: 11, padding: '6px 10px', background: smoking.status === v ? 'var(--warn-tint)' : 'white', borderColor: smoking.status === v ? 'var(--warn)' : 'var(--line)', color: smoking.status === v ? 'var(--warn)' : 'var(--ink)', fontWeight: smoking.status === v ? 600 : 400 }}>{l}</button>
                  )}
                </div>
                {(smoking.status === 'current' || smoking.status === 'former') &&
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 8 }}>
                    <input className="input" style={{ padding: '6px 8px', fontSize: 12 }} placeholder="มวน/วัน" value={smoking.perDay} onChange={(e) => setSmoking({ ...smoking, perDay: e.target.value.replace(/\D/g, '') })} />
                    <input className="input" style={{ padding: '6px 8px', fontSize: 12 }} placeholder="ปี" value={smoking.years} onChange={(e) => setSmoking({ ...smoking, years: e.target.value.replace(/\D/g, '') })} />
                    {smoking.perDay && smoking.years && <div style={{ gridColumn: 'span 2', fontSize: 10, color: 'var(--ink-faint)' }}>Pack-years: {(parseInt(smoking.perDay) / 20 * parseInt(smoking.years)).toFixed(1)}</div>}
                  </div>
                }
              </div>
              {/* Alcohol */}
              <div style={{ padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <Icon name="drop" size={14} color="oklch(60% 0.17 50)" />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>สุรา · Alcohol</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {[['never', 'ไม่ดื่ม'], ['social', 'โอกาสพิเศษ'], ['regular', 'ดื่มประจำ'], ['heavy', 'ดื่มหนัก']].map(([v, l]) =>
                  <button key={v} onClick={() => setAlcohol({ ...alcohol, status: v })} className="btn sm"
                  style={{ justifyContent: 'flex-start', fontSize: 11, padding: '6px 10px', background: alcohol.status === v ? 'oklch(95% 0.06 50)' : 'white', borderColor: alcohol.status === v ? 'oklch(60% 0.17 50)' : 'var(--line)', fontWeight: alcohol.status === v ? 600 : 400 }}>{l}</button>
                  )}
                </div>
                {(alcohol.status === 'regular' || alcohol.status === 'heavy') &&
                <input className="input" style={{ padding: '6px 8px', fontSize: 12, marginTop: 8 }} placeholder="ดื่ม/สัปดาห์" value={alcohol.drinksPerWk} onChange={(e) => setAlcohol({ ...alcohol, drinksPerWk: e.target.value.replace(/\D/g, '') })} />
                }
              </div>
              {/* Substances */}
              <div style={{ padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <Icon name="alertTriangle" size={14} color="var(--warn)" />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>สารเสพติด · Substances</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 8 }}>
                  {[['never', 'ไม่เคย'], ['former', 'เคยใช้ · เลิกแล้ว'], ['current', 'ใช้อยู่']].map(([v, l]) =>
                  <button key={v} onClick={() => setSubstance({ ...substance, status: v })} className="btn sm"
                  style={{ justifyContent: 'flex-start', fontSize: 11, padding: '6px 10px', background: substance.status === v ? 'var(--warn-tint)' : 'white', borderColor: substance.status === v ? 'var(--warn)' : 'var(--line)', fontWeight: substance.status === v ? 600 : 400 }}>{l}</button>
                  )}
                </div>
                {substance.status !== 'never' &&
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {SUBST_OPTS.map((s) =>
                  <label key={s} className={`chip ${substance.types.includes(s) ? 'warn' : ''}`} style={{ cursor: 'pointer', fontSize: 10, padding: '3px 7px' }}>
                        <input type="checkbox" style={{ display: 'none' }} checked={substance.types.includes(s)} onChange={() => toggleSubst(s)} />{s}
                      </label>
                  )}
                  </div>
                }
              </div>
            </div>
          </div>

          {/* (#21) Key Population */}
          <div className="card">
            <div className="card-header">
              <div><h3>กลุ่มประชากรหลัก · Key Population (KP)</h3><div className="sub">สำหรับงาน HIV/STI · ใช้ในการรายงานและ counseling</div></div>
              <span className="chip" style={{ fontSize: 11, background: 'oklch(96% 0.04 280)', color: 'oklch(50% 0.17 280)', fontWeight: 600 }}>
                {Object.values(kp).filter(Boolean).length} categories
              </span>
            </div>
            <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {[
              { k: 'msm', l: 'MSM', s: 'ชายมีเพศสัมพันธ์ชาย' },
              { k: 'fsw', l: 'FSW', s: 'หญิงขายบริการทางเพศ' },
              { k: 'msw', l: 'MSW', s: 'ชายขายบริการทางเพศ' },
              { k: 'tgw', l: 'TGW', s: 'สาวประเภทสอง · Transgender' },
              { k: 'pwid', l: 'PWID', s: 'ผู้ใช้สารเสพติดด้วยการฉีด' },
              { k: 'prisoner', l: 'Prisoner', s: 'ผู้ต้องขัง' },
              { k: 'migrant', l: 'Migrant', s: 'แรงงานข้ามชาติ' },
              { k: 'youth', l: 'Youth', s: 'เยาวชน · 15-24 ปี' }].
              map((p) => {
                const on = kp[p.k];
                return (
                  <button key={p.k} onClick={() => toggleKp(p.k)}
                  style={{
                    padding: '10px 12px', border: `1.5px solid ${on ? 'oklch(60% 0.17 280)' : 'var(--line)'}`, borderRadius: 10,
                    background: on ? 'oklch(96% 0.04 280)' : 'white', cursor: 'pointer', textAlign: 'left'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {on && <Icon name="check" size={12} color="oklch(50% 0.17 280)" />}
                      <span style={{ fontSize: 13, fontWeight: 700, color: on ? 'oklch(40% 0.17 280)' : 'var(--ink)' }}>{p.l}</span>
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--ink-faint)', marginTop: 2 }}>{p.s}</div>
                  </button>);

              })}
            </div>
          </div>

          {/* BOTTOM ROW: STI risk + Allergies side-by-side, full-width container */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 14 }}>
          {/* STI risk — with freehand + (#23) two-tier risk */}
          <div className="card">
            <div className="card-header">
              <div><h3>STI risk · ประเมินความเสี่ยง</h3><div className="sub">5 คำถาม + ระดับความเสี่ยง 2 ด้าน + บันทึกอิสระ</div></div>
              <span className={`chip ${riskColor}`}>{riskLabel} · {riskCount}/5</span>
            </div>
            <div className="card-body">
              {[
                ['partners', '> 1 partner past 3 months · มากกว่า 1 คู่ใน 3 เดือน'],
                ['condom', 'Inconsistent condom use · ไม่ใช้ถุงยางสม่ำเสมอ'],
                ['ivdu', 'IVDU history · เคยใช้สารเสพติดฉีด'],
                ['sexwork', 'Sex work involvement · เกี่ยวข้องการค้าประเวณี'],
                ['prior', 'Prior STI · เคยติด STI']].
                map(([k, label]) =>
                <label key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--line)', cursor: 'pointer' }}>
                  <input type="checkbox" checked={stiRisk[k]} onChange={() => setSTI({ ...stiRisk, [k]: !stiRisk[k] })}
                  style={{ width: 18, height: 18, accentColor: 'var(--teal-600)' }} />
                  <span style={{ fontSize: 13, flex: 1 }}>{label}</span>
                </label>
                )}
              <div style={{ marginTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span className="field-label" style={{ margin: 0 }}><Icon name="pencil" size={11} /> Free-hand · บันทึกเพิ่ม</span>
                  <span style={{ fontSize: 10, color: 'var(--ink-faint)' }}>{stiNote.length}/500</span>
                </div>
                <textarea className="input" rows={3} placeholder="คู่นอนต่างชาติ, ดื่มแอลกอฮอล์ก่อน, เคย screen 6 เดือนก่อน — neg, ฯลฯ"
                  value={stiNote} onChange={(e) => setStiNote(e.target.value.slice(0, 500))} />
              </div>

              {/* (#23) Two-tier risk levels */}
              <div className="divider" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { k: 'clinical', label: 'ระดับความเสี่ยงด้านคลินิก', sub: 'อาการ · vital signs · symptom severity', value: riskClinical, set: setRiskClinical, icon: 'stethoscope' },
                  { k: 'behavioral', label: 'ระดับความเสี่ยงพฤติกรรม', sub: 'พฤติกรรมเสี่ยง · sexual practices', value: riskBehavioral, set: setRiskBehavioral, icon: 'shield' }].
                  map((r) => {
                    const colors = { low: { bg: 'var(--ok-soft)', fg: 'var(--ok)', l: 'LOW · ต่ำ' }, medium: { bg: 'oklch(96% 0.07 70)', fg: 'oklch(55% 0.17 70)', l: 'MEDIUM · ปานกลาง' }, high: { bg: 'var(--warn-tint)', fg: 'var(--warn)', l: 'HIGH · สูง' } };
                    return (
                      <div key={r.k} style={{ padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                        <Icon name={r.icon} size={13} />
                        <span style={{ fontSize: 12, fontWeight: 700 }}>{r.label}</span>
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--ink-faint)', marginBottom: 8 }}>{r.sub}</div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {['low', 'medium', 'high'].map((lv) => {
                            const sel = r.value === lv;
                            const c = colors[lv];
                            return (
                              <button key={lv} onClick={() => r.set(lv)}
                              style={{
                                flex: 1, padding: '8px 6px', border: `1.5px solid ${sel ? c.fg : 'var(--line)'}`,
                                borderRadius: 8, background: sel ? c.bg : 'white',
                                color: sel ? c.fg : 'var(--ink-faint)',
                                fontSize: 11, fontWeight: sel ? 700 : 500, cursor: 'pointer'
                              }}>
                              {c.l}
                            </button>);

                          })}
                      </div>
                    </div>);

                  })}
              </div>
            </div>
          </div>

          {/* Allergies + actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card" style={{ borderColor: 'oklch(80% 0.14 25)' }}>
              <div className="card-header" style={{ background: 'var(--warn-tint)', borderBottom: '1px solid oklch(85% 0.10 25)' }}>
                <div>
                  <h3 style={{ color: 'var(--warn)' }}><Icon name="alertTriangle" size={16} style={{ marginRight: 6, marginBottom: -2 }} />Allergy · แพ้ยา</h3>
                  <div className="sub">Confirm at every triage · ยืนยันทุกครั้ง</div>
                </div>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {(currentPatient?.allergies || []).map((a) =>
                  <div key={a} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 10, background: 'var(--warn-tint)', border: '1px solid oklch(85% 0.10 25)', borderRadius: 8 }}>
                    <Icon name="alertTriangle" size={16} color="var(--warn)" />
                    <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{a}</span>
                    <span className="chip warn" style={{ fontSize: 10 }}>severe</span>
                  </div>
                  )}
                <button className="btn sm ghost" style={{ justifyContent: 'center' }}><Icon name="plus" size={14} /> เพิ่มประวัติแพ้ยา</button>
              </div>
            </div>

            <div className="card">
              <div className="card-header"><h3>Underlying · โรคประจำตัว</h3></div>
              <div className="card-body" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['DM', 'HT', 'CKD', 'HIV', 'Hep B', 'Hep C', 'TB', 'none'].map((d) =>
                  <label key={d} className="chip" style={{ cursor: 'pointer' }}>
                    <input type="checkbox" style={{ accentColor: 'var(--teal-600)', marginRight: 4 }} />{d}
                  </label>
                  )}
              </div>
            </div>

            {/* (#22) Action buttons */}
            <div className="card">
              <div className="card-header"><h3>ดำเนินการ · Actions</h3></div>
              <div className="card-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button className="btn" onClick={printSticker}><Icon name="printer" size={14} /> สติกเกอร์</button>
                <button className="btn" onClick={printCert}><Icon name="document" size={14} /> ใบรับรอง</button>
                <button className="btn" onClick={makeAppt}><Icon name="calendar" size={14} /> นัดหมาย</button>
                <button className="btn" onClick={referOut}><Icon name="share" size={14} /> Refer ออก</button>
              </div>
            </div>

            <button className="btn primary lg" style={{ width: '100%' }}
              onClick={() => {advancePatient(currentPatient.id);pushToast('ส่งต่อแพทย์ · Doctor', 'ok');}}>
              <Icon name="arrowRight" size={16} /> ส่งต่อแพทย์ · Send to Doctor
            </button>
          </div>
          </div>
        </div>
      </div>
    </>);

}

// ============ 3. DOCTOR (variation A — sidebar dossier) ============
function DoctorScreen() {
  const { currentPatient, anonymous, advancePatient, pushToast } = useHIS();
  const [icd, setIcd] = uS([{ code: 'A56.0', name: 'Chlamydial infection, lower genitourinary tract' }]);
  const [orders, setOrders] = uS([]);
  const [rx, setRx] = uS([
  { code: 'AZI500', name: 'Azithromycin 500mg', dose: '1g PO single dose', shape: 'tab-shape' },
  { code: 'DOX100', name: 'Doxycycline 100mg', dose: '100mg PO BID × 7d', shape: 'cap' }]
  );
  const [adviceMacros, setAM] = uS(['/safe-sex', '/condoms', '/return-7d']);
  const [tab, setTab] = uS('soap');

  // Consult note fields — controlled so templates can insert
  const [note, setNote] = uS({
    cc: `${currentPatient?.cc || ''} × 5 วัน`,
    hpi: `ผู้ป่วยหญิง 24 ปี มาด้วยอาการตกขาวสีเหลือง 5 วัน คันเล็กน้อย ไม่มีไข้\nมีคู่นอนใหม่เมื่อ 6 สัปดาห์ก่อน ใช้ถุงยางไม่สม่ำเสมอ · LMP 2 สัปดาห์ก่อน`,
    pmh: `No chronic disease · No prior STI\nAllergies: ${(currentPatient?.allergies || []).join(', ') || 'NKDA'}`,
    problem: `1. Cervicitis · likely chlamydial (pending NAAT)\n2. STI screening — partner notification needed`,
    plan: `1. NAAT for GC/CT (cervical swab)\n2. VDRL, anti-HIV, HBsAg\n3. Empirical Tx: Azithromycin 1g + Doxycycline\n4. Partner notification + safe-sex counseling\n5. Return 7 วัน`
  });
  const [saveDraft, setSaveDraft] = uS(null); // { kind:'text'|'set', draft }
  const insertField = (k, snippet) => {
    setNote((n) => ({ ...n, [k]: (n[k] && n[k].trim() ? n[k] + '\n' : '') + snippet }));
    pushToast('แทรก template แล้ว', 'ok');
  };

  return (
    <>
      <PatientBanner patient={currentPatient} />
      <div className="content scroll-y">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* TOP STRIP: Patient dossier — horizontal chips of all key context */}
          <div className="card">
            <div className="card-header" style={{ paddingBottom: 10 }}>
              <h3>Patient dossier · ข้อมูลผู้ป่วย</h3>
              <span className="chip teal"><Icon name="shield" size={12} /> Last visit 04 พ.ย. 68 · Dx N76.0</span>
            </div>
            <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
              <div>
                <div className="field-label">V/S (nurse)</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 6 }}>
                  <div style={{ padding: '6px 8px', background: 'var(--surface-2)', borderRadius: 6 }}>
                    <div style={{ fontSize: 10, color: 'var(--ink-faint)' }}>BP</div>
                    <div className="num" style={{ fontSize: 13, fontWeight: 600 }}>{currentPatient?.vitals?.bp || '—'}</div>
                  </div>
                  <div style={{ padding: '6px 8px', background: 'var(--surface-2)', borderRadius: 6 }}>
                    <div style={{ fontSize: 10, color: 'var(--ink-faint)' }}>HR</div>
                    <div className="num" style={{ fontSize: 13, fontWeight: 600 }}>{currentPatient?.vitals?.hr || '—'}</div>
                  </div>
                  <div style={{ padding: '6px 8px', background: 'var(--surface-2)', borderRadius: 6 }}>
                    <div style={{ fontSize: 10, color: 'var(--ink-faint)' }}>T</div>
                    <div className="num" style={{ fontSize: 13, fontWeight: 600 }}>{currentPatient?.vitals?.temp || '—'}°</div>
                  </div>
                  <div style={{ padding: '6px 8px', background: 'var(--surface-2)', borderRadius: 6 }}>
                    <div style={{ fontSize: 10, color: 'var(--ink-faint)' }}>SpO₂</div>
                    <div className="num" style={{ fontSize: 13, fontWeight: 600 }}>{currentPatient?.vitals?.spo2 || '—'}%</div>
                  </div>
                </div>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <div className="field-label">Chief complaint</div>
                <div style={{ padding: 10, background: 'var(--surface-2)', borderRadius: 8, fontSize: 12, marginTop: 6, minHeight: 50 }}>{currentPatient?.cc || '—'}</div>
              </div>
              <div>
                <div className="field-label">STI risk · {currentPatient?.riskScore || 0}/5</div>
                <div style={{ padding: '10px 12px', background: 'var(--pink-50)', borderRadius: 8, marginTop: 6 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--warn)' }}>{currentPatient?.risk || '—'}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>nurse assessed</div>
                </div>
              </div>
              <div>
                <div className="field-label">Allergies</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 6 }}>
                  {(currentPatient?.allergies || ['none']).map((a) =>
                  <div key={a} className={`chip ${a === 'none' ? '' : 'warn'}`} style={{ fontSize: 11, justifyContent: 'flex-start' }}>
                      {a !== 'none' && <Icon name="alertTriangle" size={11} />}{a}
                    </div>
                  )}
                </div>
              </div>
              <div>
                <div className="field-label">Last visit · ประวัติ</div>
                <div style={{ fontSize: 11, padding: 8, background: 'var(--surface-2)', borderRadius: 6, marginTop: 6 }}>
                  04 พ.ย. 68 · N76.0 · Tx Metronidazole × 7d. <strong>Resolved.</strong>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER: SOAP + Dx + Orders — full width */}
          <div className="card" style={{ minHeight: 560 }}>
            <div className="card-header" style={{ paddingBottom: 0, border: 'none' }}>
              <div className="tabs">
                <div className={`tab ${tab === 'soap' ? 'active' : ''}`} onClick={() => setTab('soap')}><Icon name="edit" size={14} /> Consult note</div>
                <div className={`tab ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}><Icon name="history" size={14} /> Past visits <span className="badge">3</span></div>
                <div className={`tab ${tab === 'exam' ? 'active' : ''}`} onClick={() => setTab('exam')}><Icon name="stethoscope" size={14} /> Exam</div>
                <div className={`tab ${tab === 'dx' ? 'active' : ''}`} onClick={() => setTab('dx')}><Icon name="brain" size={14} /> Diagnosis <span className="badge">{icd.length}</span></div>
                <div className={`tab ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}><Icon name="flask" size={14} /> Lab orders</div>
                <div className={`tab ${tab === 'rx' ? 'active' : ''}`} onClick={() => setTab('rx')}><Icon name="pill" size={14} /> Prescription <span className="badge">{rx.length}</span></div>
              </div>
            </div>
            <div className="card-body scroll-y" style={{ flex: 1, overflow: 'auto' }}>
              {tab === 'soap' &&
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                { k: 'cc', label: 'Chief complaint · CC', rows: 2 },
                { k: 'hpi', label: 'Present illness · HPI', rows: 3 },
                { k: 'pmh', label: 'Past history · PMH', rows: 2 },
                { k: 'problem', label: 'Problem list', rows: 2 },
                { k: 'plan', label: 'Plan', rows: 3 }].
                map((f) =>
                <div key={f.k} className="field">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="field-label" style={{ flex: 1 }}>{f.label}</span>
                        {note[f.k]?.trim() &&
                    <button className="btn sm ghost" style={{ padding: '2px 8px', fontSize: 11 }}
                    onClick={() => setSaveDraft({ kind: 'text', draft: { name: '', scope: 'mine', tags: [], field: f.k, body: note[f.k] } })}
                    title="บันทึกเป็น template">
                            <Icon name="bookmark" size={11} /> Save
                          </button>
                    }
                        <TemplateMenu field={f.k} onInsert={(snip) => insertField(f.k, snip)} />
                      </div>
                      <textarea className="input" rows={f.rows} value={note[f.k]}
                  onChange={(e) => setNote((n) => ({ ...n, [f.k]: e.target.value }))} />
                    </div>
                )}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="field-label" style={{ width: '100%' }}>Macros · F2</span>
                    {['/safe-sex', '/condoms', '/return-7d', '/partner-tx', '/abstain', '/follow-vdrl', '/contact-tracing'].map((m) =>
                  <span key={m} className="chip mono" style={{ cursor: 'pointer' }}>{m}</span>
                  )}
                  </div>
                </div>
              }
              {tab === 'dx' &&
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <Autocomplete items={ICD10}
                getLabel={(i) => i.name} getCode={(i) => i.code} getHint={(i) => i.th}
                placeholder="ค้นหา ICD-10 · พิมพ์โค้ดหรือชื่อโรค (TH/EN)"
                onPick={(d) => {setIcd([...icd, d]);pushToast(`+ ${d.code} ${d.name}`, 'ok');}} />
                  <div>
                    <div className="field-label" style={{ marginBottom: 8 }}>Selected · {icd.length} diagnosis</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {icd.map((d, i) =>
                    <div key={d.code} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: 12, background: i === 0 ? 'var(--pink-50)' : 'var(--surface-2)', border: `1px solid ${i === 0 ? 'var(--pink-200)' : 'var(--line)'}`, borderRadius: 10 }}>
                          <span className="chip" style={{ background: 'var(--pink-500)', color: 'white', border: 'none', fontWeight: 700 }}>{d.code}</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 600 }}>{d.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{d.th || ''}</div>
                          </div>
                          {i === 0 && <span className="chip teal" style={{ fontSize: 10 }}>Primary</span>}
                          <button className="icon-btn" style={{ width: 28, height: 28 }} onClick={() => setIcd(icd.filter((x) => x.code !== d.code))}>
                            <Icon name="x" size={14} />
                          </button>
                        </div>
                    )}
                    </div>
                  </div>
                </div>
              }
              {tab === 'orders' &&
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="field-label">Lab panels</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[
                  { name: 'NAAT GC/CT', specimen: 'Cervical swab', th: 'หนองในและคลามัยเดีย', icon: 'flask' },
                  { name: 'VDRL/RPR', specimen: 'Serum 3 mL', th: 'ซิฟิลิส', icon: 'drop' },
                  { name: 'Anti-HIV (4th gen)', specimen: 'Serum 3 mL', th: 'HIV', icon: 'drop' },
                  { name: 'HBsAg / Anti-HCV', specimen: 'Serum 3 mL', th: 'ไวรัสตับอักเสบ', icon: 'drop' },
                  { name: 'Wet mount', specimen: 'Vaginal smear', th: 'หาเชื้อในช่องคลอด', icon: 'microscope' },
                  { name: 'Pap smear', specimen: 'Cervical brush', th: 'ตรวจมะเร็งปากมดลูก', icon: 'microscope' }].
                  map((o) => {
                    const sel = orders.includes(o.name);
                    return (
                      <div key={o.name} onClick={() => setOrders(sel ? orders.filter((x) => x !== o.name) : [...orders, o.name])}
                      style={{ padding: 12, border: `1.5px solid ${sel ? 'var(--teal-500)' : 'var(--line)'}`, background: sel ? 'var(--teal-50)' : 'var(--surface)', borderRadius: 10, cursor: 'pointer', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                          <Icon name={o.icon} size={18} color={sel ? 'var(--teal-600)' : 'var(--ink-faint)'} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 600 }}>{o.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{o.th} · {o.specimen}</div>
                          </div>
                          {sel && <Icon name="check" size={16} color="var(--teal-600)" />}
                        </div>);

                  })}
                  </div>
                </div>
              }
              {tab === 'rx' &&
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <div style={{ flex: 1 }}>
                      <Autocomplete items={DRUGS}
                    getLabel={(d) => d.name} getCode={(d) => d.code} getHint={(d) => `${d.dose} · ${d.th}`}
                    placeholder="ค้นหายา · พิมพ์ชื่อหรือโค้ด"
                    onPick={(d) => {
                      if (currentPatient?.allergies?.some((a) => d.name.toLowerCase().includes(a.toLowerCase()))) {
                        pushToast(`⚠ ผู้ป่วยแพ้ ${d.name} — ตรวจสอบที่ Pharmacy`, 'warn');
                      }
                      setRx([...rx, d]);
                    }} />
                    </div>
                    <OrderSetMenu onApply={(drugs) => {
                    const exists = new Set(rx.map((r) => r.code));
                    const merged = [...rx, ...drugs.filter((d) => !exists.has(d.code))];
                    setRx(merged);
                    pushToast(`+ ${drugs.length} ยาจากสูตร`, 'ok');
                  }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="field-label" style={{ flex: 1 }}>Current prescription · {rx.length} รายการ</span>
                    {rx.length > 0 &&
                  <button className="btn sm ghost" style={{ padding: '2px 8px', fontSize: 11 }}
                  onClick={() => setSaveDraft({ kind: 'set', draft: { name: '', scope: 'mine', tags: [], drugs: rx.map((d) => ({ code: d.code, name: d.name, dose: d.dose, shape: d.shape })) } })}>
                        <Icon name="bookmark" size={11} /> บันทึกเป็นสูตรยา
                      </button>
                  }
                  </div>
                  {rx.map((d, i) =>
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 12, background: 'var(--surface-2)', borderRadius: 10, border: '1px solid var(--line)' }}>
                      <div className={`med-img ${d.shape || 'tab-shape'}`} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{d.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--ink-soft)' }}>{d.dose}</div>
                      </div>
                      <span className="chip mono" style={{ fontSize: 10 }}>{d.code}</span>
                      <button className="icon-btn" style={{ width: 30, height: 30 }} onClick={() => setRx(rx.filter((_, j) => j !== i))}>
                        <Icon name="x" size={14} />
                      </button>
                    </div>
                )}
                </div>
              }
              {tab === 'history' &&
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <h4 style={{ margin: 0, fontSize: 14 }}>Previous visits · ประวัติการรักษา</h4>
                    <span className="chip teal" style={{ fontSize: 11 }}><Icon name="check" size={11} /> 3 visits found</span>
                    <div style={{ flex: 1 }} />
                    <button className="btn sm"><Icon name="filter" size={12} /> Filter</button>
                    <button className="btn sm"><Icon name="printer" size={12} /> Print</button>
                  </div>
                  {[
                {
                  date: '04 พ.ย. 2568', visit: 'OPD-2568-1102', dx: 'N76.0 Acute vaginitis', dr: 'นพ. ชยพล อ.',
                  vs: { bp: '118/76', hr: '78', t: '36.8', spo2: '98', rr: '16', wt: '54' },
                  cc: 'ตกขาวมีกลิ่น 3 วัน · มีอาการคัน',
                  hpi: 'ผู้ป่วยหญิง 28 ปี มาด้วยตกขาวสีเทา มีกลิ่นคาว 3 วัน คันบริเวณช่องคลอด ไม่มีไข้ ไม่ปวดท้องน้อย ปฏิเสธ unprotected sex ใน 6 สัปดาห์',
                  pe: 'External: no lesion, no ulcer · Speculum: gray-white discharge, fishy odor (+) · Bimanual: cervix non-tender, no CMT, adnexa: free',
                  lab: [
                  { n: 'Wet mount', r: 'Clue cells (+++)', f: 'abn' },
                  { n: 'pH', r: '5.2', f: 'abn' },
                  { n: 'KOH whiff test', r: 'positive', f: 'abn' },
                  { n: 'GC NAAT', r: 'Negative', f: 'ok' },
                  { n: 'CT NAAT', r: 'Negative', f: 'ok' },
                  { n: 'VDRL', r: 'Non-reactive', f: 'ok' }],

                  tx: 'Metronidazole 500mg PO BID × 7d · safe-sex counseling',
                  outcome: 'Resolved · ผู้ป่วยมาตรวจซ้ำในวันที่ 11 พ.ย. อาการดีขึ้น'
                },
                {
                  date: '15 มิ.ย. 2568', visit: 'OPD-2568-0615', dx: 'Z11.3 Screening for STI', dr: 'นพ. ชยพล อ.',
                  vs: { bp: '112/72', hr: '72', t: '36.6', spo2: '99', rr: '14', wt: '53' },
                  cc: 'มาตรวจคัดกรอง · routine screening',
                  hpi: 'ขอตรวจ STI panel เพื่อความสบายใจ ไม่มีอาการ asymptomatic',
                  pe: 'External and pelvic exam: unremarkable',
                  lab: [
                  { n: 'GC NAAT', r: 'Negative', f: 'ok' },
                  { n: 'CT NAAT', r: 'Negative', f: 'ok' },
                  { n: 'VDRL', r: 'Non-reactive', f: 'ok' },
                  { n: 'TPHA', r: 'Non-reactive', f: 'ok' },
                  { n: 'Anti-HIV (4th gen)', r: 'Non-reactive', f: 'ok' },
                  { n: 'HBsAg', r: 'Negative', f: 'ok' }],

                  tx: 'No medication · safe-sex counseling · condom education',
                  outcome: 'All negative · advised re-screen in 6 months'
                },
                {
                  date: '02 ก.พ. 2568', visit: 'OPD-2568-0202', dx: 'A60.0 Genital herpes (suspected)', dr: 'นพ. กรกฎ ส.',
                  vs: { bp: '120/80', hr: '82', t: '37.2', spo2: '98', rr: '16', wt: '54' },
                  cc: 'มีตุ่มน้ำใสบริเวณอวัยวะเพศ 2 วัน · เจ็บมาก',
                  hpi: 'ตุ่มน้ำใส 4-5 ตุ่ม กลุ่มเล็ก เจ็บแสบ มีไข้ต่ำ ๆ 1 วัน ไม่เคยเป็นมาก่อน',
                  pe: 'External: vesicles cluster at vulva, tender, erythematous base · Inguinal LN: mild tender 1cm bilateral',
                  lab: [
                  { n: 'HSV PCR', r: 'HSV-2 detected', f: 'abn' },
                  { n: 'VDRL', r: 'Non-reactive', f: 'ok' },
                  { n: 'Anti-HIV', r: 'Non-reactive', f: 'ok' }],

                  tx: 'Acyclovir 400mg PO TID × 7d · pain management · counseling',
                  outcome: 'First episode confirmed · advised suppressive therapy if recurrence'
                }].
                map((v, i) =>
                <details key={i} open={i === 0} className="card" style={{ boxShadow: 'none', background: 'var(--surface-2)' }}>
                      <summary style={{ padding: '12px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, listStyle: 'none' }}>
                        <Icon name="calendar" size={16} color="var(--teal-700)" />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                            <strong style={{ fontSize: 14 }}>{v.date}</strong>
                            <span className="chip mono" style={{ fontSize: 10 }}>{v.visit}</span>
                            <span className="chip pink" style={{ fontSize: 11 }}>{v.dx}</span>
                          </div>
                          <div style={{ fontSize: 11, color: 'var(--ink-faint)', marginTop: 2 }}>{v.dr} · CC: {v.cc}</div>
                        </div>
                        <Icon name="arrowRight" size={14} color="var(--ink-faint)" />
                      </summary>
                      <div style={{ padding: '4px 16px 16px', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div>
                          <div className="field-label" style={{ marginTop: 10 }}>Vital signs</div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, marginTop: 6 }}>
                            {[['BP', v.vs.bp], ['HR', v.vs.hr], ['Temp', `${v.vs.t}°`], ['SpO₂', `${v.vs.spo2}%`], ['RR', v.vs.rr], ['Wt', `${v.vs.wt}kg`]].map(([k, val]) =>
                        <div key={k} style={{ padding: '6px 8px', background: 'var(--surface)', borderRadius: 6, border: '1px solid var(--line)' }}>
                                <div style={{ fontSize: 10, color: 'var(--ink-faint)' }}>{k}</div>
                                <div className="num" style={{ fontSize: 13, fontWeight: 600 }}>{val}</div>
                              </div>
                        )}
                          </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                          <div>
                            <div className="field-label">Chief complaint · CC</div>
                            <div style={{ padding: 10, background: 'var(--surface)', borderRadius: 6, fontSize: 12, marginTop: 6, border: '1px solid var(--line)' }}>{v.cc}</div>
                          </div>
                          <div>
                            <div className="field-label">Present illness · HPI</div>
                            <div style={{ padding: 10, background: 'var(--surface)', borderRadius: 6, fontSize: 12, marginTop: 6, border: '1px solid var(--line)' }}>{v.hpi}</div>
                          </div>
                        </div>
                        <div>
                          <div className="field-label">Physical examination · PE</div>
                          <div style={{ padding: 10, background: 'var(--surface)', borderRadius: 6, fontSize: 12, marginTop: 6, border: '1px solid var(--line)' }}>{v.pe}</div>
                        </div>
                        <div>
                          <div className="field-label">Investigation · Lab results</div>
                          <table className="tbl" style={{ marginTop: 6, background: 'var(--surface)', borderRadius: 6, overflow: 'hidden', border: '1px solid var(--line)' }}>
                            <tbody>
                              {v.lab.map((r, j) =>
                          <tr key={j}>
                                  <td style={{ width: '40%', fontSize: 12 }}>{r.n}</td>
                                  <td className="mono" style={{ textAlign: 'right', fontSize: 12 }}>{r.r}</td>
                                  <td style={{ width: 80 }}>
                                    <span className={`chip ${r.f === 'abn' ? 'warn' : 'ok'}`} style={{ fontSize: 10 }}>
                                      {r.f === 'abn' ? 'abnormal' : 'normal'}
                                    </span>
                                  </td>
                                </tr>
                          )}
                            </tbody>
                          </table>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                          <div>
                            <div className="field-label">Treatment · Plan</div>
                            <div style={{ padding: 10, background: 'var(--surface)', borderRadius: 6, fontSize: 12, marginTop: 6, border: '1px solid var(--line)' }}>{v.tx}</div>
                          </div>
                          <div>
                            <div className="field-label">Outcome · ผลลัพธ์</div>
                            <div style={{ padding: 10, background: 'var(--ok-soft)', borderRadius: 6, fontSize: 12, marginTop: 6, border: '1px solid var(--ok)', color: 'var(--ok)' }}>{v.outcome}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button className="btn sm"><Icon name="copy" size={12} /> Copy to current note</button>
                          <button className="btn sm"><Icon name="printer" size={12} /> Print visit</button>
                          <button className="btn sm"><Icon name="download" size={12} /> Export PDF</button>
                        </div>
                      </div>
                    </details>
                )}
                </div>
              }
              {tab === 'exam' &&
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="body-chart" style={{ height: 340 }}>BODY CHART · click to annotate</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div className="field"><span className="field-label">Pelvic exam</span>
                      <textarea className="input" rows={3} placeholder="External: ... / Speculum: ... / Bimanual: ..." /></div>
                    <div className="field"><span className="field-label">External genital</span>
                      <textarea className="input" rows={2} placeholder="Lesions, ulcers, discharge..." /></div>
                    <div className="field"><span className="field-label">LN / Skin</span>
                      <textarea className="input" rows={2} /></div>
                  </div>
                </div>
              }
            </div>
          </div>

          {/* BOTTOM STRIP: counseling + summary + actions horizontal */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr auto', gap: 14 }}>
            <div className="card">
              <div className="card-header"><h3>Patient counseling · macros</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {adviceMacros.map((m) => <span key={m} className="chip teal mono" style={{ fontSize: 11 }}>{m}</span>)}
                </div>
              </div>
              <div className="card-body">
                <textarea className="input" rows={3} placeholder="Counseling note · พิมพ์หรือคลิก macro" defaultValue="Use condom every time. Notify partner for testing. Return in 7 days for results." />
              </div>
            </div>
            <div className="card">
              <div className="card-header"><h3>Encounter summary</h3></div>
              <div className="card-body">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div style={{ padding: 10, background: 'var(--surface-2)', borderRadius: 8 }}>
                    <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>Diagnosis</div>
                    <div className="num" style={{ fontSize: 18, fontWeight: 700 }}>{icd.length}</div>
                  </div>
                  <div style={{ padding: 10, background: 'var(--surface-2)', borderRadius: 8 }}>
                    <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>Lab orders</div>
                    <div className="num" style={{ fontSize: 18, fontWeight: 700 }}>{orders.length}</div>
                  </div>
                  <div style={{ padding: 10, background: 'var(--surface-2)', borderRadius: 8 }}>
                    <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>Prescription</div>
                    <div className="num" style={{ fontSize: 18, fontWeight: 700 }}>{rx.length}</div>
                  </div>
                  <div style={{ padding: 10, background: 'var(--surface-2)', borderRadius: 8 }}>
                    <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>Follow-up</div>
                    <div className="num" style={{ fontSize: 18, fontWeight: 700 }}>7d</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 240 }}>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button className="btn">บันทึกร่าง · Save draft</button>
                <button className="btn primary lg"
                onClick={() => {advancePatient(currentPatient.id);pushToast('ส่งต่อห้อง Lab', 'ok');}}>
                  <Icon name="check" size={16} /> ปิด encounter · ส่งต่อ Lab
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <QuickSaveModal open={!!saveDraft} kind={saveDraft?.kind} draft={saveDraft?.draft}
      onClose={(saved) => {setSaveDraft(null);if (saved) pushToast('บันทึก template เรียบร้อย', 'ok');}} />
    </>);

}

// ============ 4. PHARMACY (Drug Master · Label · Severity · DDI · Notes) ============
function PharmacyScreen() {
  const { patients, currentPatient, setModal, pushToast, advancePatient, anonymous, setCurrentPatientId } = useHIS();
  const queue = patients.filter((p) => p.stage === 'Pharmacy');
  const [selected, setSel] = uS(queue[0]?.id || patients.find((p) => p.allergies?.length > 0)?.id);
  const sel = patients.find((p) => p.id === selected) || queue[0];
  const [tab, setTab] = uS('dispense'); // dispense | master | ddi | notes
  const [rx, setRx] = uS([
  { id: 1, code: 'AZI500', name: 'Azithromycin 500mg', dose: '1g PO single dose', shape: 'tab-shape', counseled: false, dispensed: false, qty: 2 },
  { id: 2, code: 'BPN24', name: 'Benzathine Penicillin G 2.4MU', dose: '2.4MU IM × 1', shape: 'inj', counseled: false, dispensed: false, conflict: true, qty: 1 },
  { id: 3, code: 'DOX100', name: 'Doxycycline 100mg', dose: '100mg PO BID × 7d', shape: 'cap', counseled: false, dispensed: false, qty: 14 }]
  );

  // Multi-scope notes (visit / chronic / pharmacy-private)
  const [notes, setNotes] = uS([
  { id: 'n1', scope: 'visit', author: 'ภญ. นิภา', when: '10:24', text: 'แนะนำกินยาต่อเนื่อง 7 วัน · ผู้ป่วยกังวลเรื่องผลข้างเคียง' },
  { id: 'n2', scope: 'chronic', author: 'ภญ. ศุภา', when: '2 ส.ค. 2568', text: 'แพ้ Penicillin (rash + angioedema เมื่อ 2562) · บันทึกถาวร' },
  { id: 'n3', scope: 'pharmacy', author: 'ภญ. นิภา', when: '09:50', text: 'ทบทวน DDI: ผู้ป่วยกินยาธาตุ — แนะนำแยกเวลา 2 ชม. กับ Doxy' }]
  );
  const [newNote, setNewNote] = uS('');
  const [newScope, setNewScope] = uS('visit');

  // Severity (Naranjo) state
  const [severity, setSeverity] = uS({ q1: null, q2: null, q3: null, q4: null, q5: null, q6: null, q7: null, q8: null, q9: null, q10: null });
  const [whoUmc, setWhoUmc] = uS('Probable');
  const naranjoScore = uM(() =>
  NARANJO.reduce((s, q) => s + (severity[q.id] === 'y' ? q.y : severity[q.id] === 'n' ? q.n : 0), 0),
  [severity]);
  const naranjoCat = naranjoCategory(naranjoScore);

  // Drug label print (tax-style sticker)
  const printLabel = (drug) => {
    setModal({
      kind: 'plain',
      dismissable: true,
      content:
      <>
          <div className="modal-header">
            <div className="icon-bubble" style={{ background: 'var(--teal-50)', color: 'var(--teal-600)' }}><Icon name="printer" size={24} /></div>
            <div>
              <h2>พิมพ์ฉลากยา · Drug Label</h2>
              <div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>62 × 100 mm sticker · พิมพ์เครื่อง Zebra GK420t</div>
            </div>
            <div style={{ flex: 1 }} />
            <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
          </div>
          <div className="modal-body">
            {/* Sticker preview */}
            <div style={{
            width: 380, padding: 14, margin: '0 auto',
            background: 'white', border: '1.5px dashed var(--line-strong)', borderRadius: 8,
            fontFamily: 'IBM Plex Sans Thai, sans-serif', fontSize: 12, lineHeight: 1.45,
            boxShadow: 'var(--sh-2)'
          }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1.5px solid var(--ink)', paddingBottom: 6, marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 13 }}>คลินิกพัทยารัก · Pattayarak Clinic</div>
                  <div style={{ fontSize: 10, color: 'var(--ink-soft)' }}>20/2 ม.6 ถ.พัทยาเหนือ ต.หนองปรือ จ.ชลบุรี · 038-123-456</div>
                </div>
                <Icon name="qr" size={36} color="var(--ink)" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--ink-soft)' }}>
                <span>HN <strong className="num" style={{ color: 'var(--ink)' }}>{displayHN(sel, anonymous)}</strong></span>
                <span>Visit <strong className="num" style={{ color: 'var(--ink)' }}>{sel?.visit}</strong></span>
                <span>{new Date().toLocaleDateString('th-TH')}</span>
              </div>
              <div style={{ fontWeight: 700, marginTop: 4 }}>{displayName(sel, anonymous)} · {sel?.sex} {sel?.age}y</div>
              <div style={{ margin: '10px 0', padding: 10, background: 'var(--pink-50)', borderRadius: 6, borderLeft: '4px solid var(--pink-500)' }}>
                <div style={{ fontSize: 14, fontWeight: 800 }}>{drug.name}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-soft)', marginTop: 2 }}>
                  <span className="mono">{drug.code}</span> · จำนวน {drug.qty || 1} {drug.shape === 'inj' ? 'amp' : drug.shape === 'cap' ? 'cap' : 'tab'}
                </div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>วิธีใช้ · Sig.</div>
              <div style={{ padding: '6px 10px', background: 'var(--surface-2)', borderRadius: 4, fontSize: 13, fontWeight: 600 }}>
                {drug.dose}
              </div>
              {(() => {
              const master = DRUGS.find((d) => d.code === drug.code);
              return master?.inst &&
              <div style={{ marginTop: 8, padding: '6px 10px', background: 'var(--teal-50)', borderRadius: 4, fontSize: 11, color: 'var(--teal-700)' }}>
                    <strong>คำแนะนำ:</strong> {master.inst}
                  </div>;

            })()}
              {(() => {
              const master = DRUGS.find((d) => d.code === drug.code);
              return master?.warn?.length > 0 &&
              <div style={{ marginTop: 6, padding: '6px 10px', background: 'var(--warn-tint)', borderRadius: 4, fontSize: 11, color: 'var(--warn)' }}>
                    <strong>⚠ ระวัง:</strong> {master.warn.join(' · ')}
                  </div>;

            })()}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--ink-faint)', marginTop: 10, paddingTop: 6, borderTop: '1px dashed var(--line-strong)' }}>
                <span>Lot {DRUGS.find((d) => d.code === drug.code)?.lot || '—'}</span>
                <span>Exp {DRUGS.find((d) => d.code === drug.code)?.exp || '—'}</span>
                <span>ภญ. นิภา</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 14 }}>
              <label className="chip" style={{ cursor: 'pointer' }}><input type="checkbox" defaultChecked style={{ marginRight: 4 }} />ภาษาไทย</label>
              <label className="chip" style={{ cursor: 'pointer' }}><input type="checkbox" style={{ marginRight: 4 }} />เพิ่มภาษาอังกฤษ</label>
              <label className="chip" style={{ cursor: 'pointer' }}><input type="checkbox" defaultChecked style={{ marginRight: 4 }} />QR ตรวจสอบ</label>
              <label className="chip" style={{ cursor: 'pointer' }}><input type="checkbox" style={{ marginRight: 4 }} />2 สำเนา</label>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn" onClick={() => setModal(null)}>ยกเลิก</button>
            <button className="btn"><Icon name="download" size={14} /> บันทึก PDF</button>
            <button className="btn primary" onClick={() => {setModal(null);pushToast(`พิมพ์ฉลาก ${drug.name} แล้ว`, 'ok');}}>
              <Icon name="printer" size={14} /> พิมพ์เลย · 1 แผ่น
            </button>
          </div>
        </>

    });
  };

  // Severity assessment modal (Naranjo + WHO-UMC)
  const openSeverity = (drug) => {
    setModal({
      kind: 'warn', dismissable: true,
      content:
      <SeverityForm
        drug={drug}
        patient={sel}
        anonymous={anonymous}
        onClose={() => setModal(null)}
        onSave={(payload) => {
          setModal(null);
          pushToast(`บันทึก ADR · ${payload.cat} · score ${payload.score} · ส่งศูนย์ HPVC`, 'warn');
          setNotes((ns) => [{ id: 'n' + Math.random().toString(36).slice(2, 7), scope: 'chronic', author: 'ภญ. นิภา', when: 'เมื่อกี้', text: `ADR · ${drug.name} · ${payload.cat} (Naranjo ${payload.score}) · WHO-UMC ${payload.who}` }, ...ns]);
        }} />


    });
  };

  const checkAllergy = (drug) => {
    const conflict = sel?.allergies?.some((a) => drug.name.toLowerCase().includes(a.toLowerCase()));
    if (conflict || drug.conflict) {
      setModal({
        kind: 'warn', dismissable: false,
        content:
        <>
            <div className="modal-header">
              <div className="icon-bubble"><Icon name="alertTriangle" size={26} /></div>
              <div>
                <h2>หยุด — ผู้ป่วยแพ้ยานี้</h2>
                <div style={{ fontSize: 13, color: 'var(--ink-faint)', marginTop: 4 }}>HARD STOP · Drug allergy detected</div>
              </div>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', gap: 12, padding: 14, background: 'var(--warn-tint)', border: '1px solid oklch(85% 0.10 25)', borderRadius: 10, marginBottom: 12 }}>
                <div className="med-img inj" />
                <div>
                  <div style={{ fontWeight: 700 }}>{drug.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-faint)' }}>{drug.dose}</div>
                </div>
              </div>
              <div style={{ fontSize: 14 }}>ผู้ป่วย <strong>{displayName(sel, anonymous)}</strong> มีประวัติแพ้:</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                {sel.allergies.map((a) => <span key={a} className="chip warn">{a}</span>)}
              </div>
              <div style={{ marginTop: 14, padding: 12, background: 'var(--surface-2)', borderRadius: 8, fontSize: 13 }}>
                <strong>คำแนะนำ:</strong> ติดต่อแพทย์เพื่อเปลี่ยนยา · แนะนำ Doxycycline 100mg PO BID × 14d แทน
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn" onClick={() => {setModal(null);openSeverity(drug);}}>
                <Icon name="alertCircle" size={14} /> ประเมินความรุนแรง · Severity
              </button>
              <button className="btn" onClick={() => setModal(null)}>ติดต่อแพทย์</button>
              <button className="btn danger" onClick={() => {setRx(rx.filter((r) => r.id !== drug.id));setModal(null);pushToast('ยกเลิกยานี้แล้ว · กำลังแจ้งแพทย์', 'warn');}}>
                <Icon name="x" size={14} /> ยกเลิกยานี้
              </button>
            </div>
          </>

      });
      return false;
    }
    return true;
  };

  // Compute interactions for current Rx
  const activeDDI = uM(() => {
    const codes = rx.map((r) => r.code);
    const out = [];
    DDI.forEach((d) => {
      if (codes.includes(d.a)) {
        const isOnComed = ['WARFARIN', 'AMIODARONE', 'ANTACID', 'IRON'].includes(d.b);
        if (isOnComed) out.push(d);else
        if (codes.includes(d.b)) out.push(d);
      }
    });
    return out;
  }, [rx]);

  return (
    <div className="content scroll-y">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* TOP: Queue strip */}
        <div className="card">
          <div className="card-header">
            <div><h3>Rx Queue · {queue.length} ผู้ป่วยรอจ่ายยา</h3><div className="sub">คลิกผู้ป่วยเพื่อจ่ายยา · ตรวจ DDI อัตโนมัติ</div></div>
            <div style={{ display: 'flex', gap: 6 }}>
              <span className="chip teal"><Icon name="package" size={11} /> Master {DRUGS.length} รายการ</span>
              <span className="chip warn"><Icon name="alertTriangle" size={11} /> DDI ตรวจพบ {activeDDI.length}</span>
            </div>
          </div>
          <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
            {queue.map((p) =>
            <div key={p.id} onClick={() => setSel(p.id)}
            style={{ padding: 12, background: sel?.id === p.id ? 'var(--teal-50)' : 'var(--surface-2)', borderRadius: 10, border: `1px solid ${sel?.id === p.id ? 'var(--teal-300)' : 'var(--line)'}`, cursor: 'pointer' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{p.q}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{displayName(p, anonymous)}</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>HN {displayHN(p, anonymous)}</div>
                  </div>
                  {p.allergies?.length > 0 && <Icon name="alertTriangle" size={16} color="var(--warn)" />}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sub-tabs for the workspace */}
        <div className="card">
          <div className="tabs" style={{ padding: '0 14px' }}>
            {[
            { v: 'dispense', l: 'Dispensing', icon: 'pill', n: rx.filter((r) => !r.dispensed).length },
            { v: 'master', l: 'Drug Master', icon: 'package', n: DRUGS.length },
            { v: 'ddi', l: 'Drug Interactions', icon: 'alertTriangle', n: activeDDI.length, warn: activeDDI.some((d) => d.severity === 'major') },
            { v: 'notes', l: 'Patient Notes', icon: 'template', n: notes.length }].
            map((t) =>
            <div key={t.v} className={`tab ${tab === t.v ? 'active' : ''}`} onClick={() => setTab(t.v)}>
                <Icon name={t.icon} size={13} />
                {t.l}
                <span className="badge" style={t.warn ? { background: 'var(--warn-soft)', color: 'var(--warn)' } : null}>{t.n}</span>
              </div>
            )}
          </div>

          {/* DISPENSING TAB */}
          {tab === 'dispense' &&
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 0, borderTop: '1px solid var(--line)' }}>
            <div style={{ padding: 18, borderRight: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <h3 style={{ margin: 0, fontSize: 15 }}>Dispensing · {displayName(sel, anonymous)}</h3>
                <span className="chip mono" style={{ fontSize: 10 }}>HN {displayHN(sel, anonymous)} · Visit {sel?.visit}</span>
                <div style={{ flex: 1 }} />
                {sel?.allergies?.length > 0 &&
                <div className="allergy-alert"><Icon name="alertTriangle" size={14} />แพ้ยา: {sel.allergies.join(', ')}</div>
                }
              </div>
              {rx.map((d) => {
                const master = DRUGS.find((m) => m.code === d.code);
                const dDDI = activeDDI.filter((x) => x.a === d.code);
                return (
                  <div key={d.id} style={{ display: 'flex', gap: 14, padding: 14, background: d.dispensed ? 'var(--ok-soft)' : 'var(--surface-2)', border: `1px solid ${d.conflict ? 'oklch(85% 0.10 25)' : 'var(--line)'}`, borderRadius: 12 }}>
                  <div className={`med-img ${d.shape}`} style={{ width: 64, height: 64 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 600 }}>{d.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--ink-soft)' }}>{d.dose} · จำนวน {d.qty}</div>
                        {master && <div style={{ fontSize: 10, color: 'var(--ink-faint)', marginTop: 2 }}>
                          ATC {master.atc} · ราคา ฿{master.price}/หน่วย · stock {master.stock} · Lot {master.lot} · Exp {master.exp}
                        </div>}
                      </div>
                      <span className="chip mono" style={{ fontSize: 10 }}>{d.code}</span>
                    </div>
                    {d.conflict &&
                      <div style={{ marginTop: 8, padding: '6px 10px', background: 'var(--warn-tint)', border: '1px solid oklch(85% 0.10 25)', borderRadius: 6, fontSize: 12, color: 'var(--warn)' }}>
                        <Icon name="alertTriangle" size={12} style={{ marginRight: 4, marginBottom: -1 }} />
                        เตือน: ผู้ป่วยแพ้ Penicillin
                      </div>
                      }
                    {dDDI.length > 0 &&
                      <div style={{ marginTop: 6, padding: '6px 10px', background: 'var(--amber-soft)', border: '1px solid oklch(80% 0.12 75)', borderRadius: 6, fontSize: 11, color: 'oklch(45% 0.14 75)' }}>
                        <Icon name="alertCircle" size={11} style={{ marginRight: 4, marginBottom: -1 }} />
                        DDI {dDDI.length}: {dDDI.map((x) => `${x.b} (${x.severity})`).join(' · ')}
                      </div>
                      }
                    <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                      <button className="btn sm" onClick={() => setRx(rx.map((r) => r.id === d.id ? { ...r, counseled: !r.counseled } : r))}>
                        <Icon name={d.counseled ? 'check' : 'edit'} size={12} />
                        {d.counseled ? 'ให้คำแนะนำแล้ว' : 'ให้คำแนะนำการใช้'}
                      </button>
                      <button className="btn sm" onClick={() => printLabel(d)}>
                        <Icon name="printer" size={12} /> พิมพ์ฉลากยา
                      </button>
                      <button className="btn sm" onClick={() => openSeverity(d)}>
                        <Icon name="alertCircle" size={12} /> ประเมิน ADR
                      </button>
                      <button className={`btn sm ${d.dispensed ? '' : 'primary'}`} disabled={d.dispensed}
                        onClick={() => {if (checkAllergy(d)) {setRx(rx.map((r) => r.id === d.id ? { ...r, dispensed: true } : r));pushToast(`จ่าย ${d.name} แล้ว · พิมพ์ฉลาก`, 'ok');}}}>
                        <Icon name={d.dispensed ? 'check' : 'pill'} size={12} />
                        {d.dispensed ? 'จ่ายแล้ว' : 'จ่ายยา + พิมพ์ฉลาก'}
                      </button>
                    </div>
                  </div>
                </div>);
              })}
              {rx.length === 0 && <div className="empty-state">ไม่มีรายการยาในขณะนี้</div>}
            </div>
            <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h3 style={{ margin: 0, fontSize: 15 }}>Counseling note</h3>
              <div className="field-label">Quick templates · ใช้ macro</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['/take-with-food', '/avoid-alcohol', '/full-course', '/return-if-rash', '/safe-sex'].map((m) =>
                <span key={m} className="chip teal mono" style={{ cursor: 'pointer', fontSize: 11 }}>{m}</span>
                )}
              </div>
              <textarea className="input" rows={6} placeholder="ให้คำแนะนำ..." defaultValue="• กินยาต่อเนื่องจนหมด แม้อาการดีขึ้น&#10;• งดแอลกอฮอล์ระหว่างกินยา&#10;• ใช้ถุงยางทุกครั้งจนกว่าจะตรวจซ้ำ" />
              <button className="btn primary" style={{ marginTop: 'auto' }}
              onClick={() => {advancePatient(sel.id);pushToast(`${displayName(sel, anonymous)} → Cashier`, 'ok');}}>
                <Icon name="arrowRight" size={14} /> เสร็จสิ้น · ส่งการเงิน
              </button>
            </div>
          </div>
          }

          {/* DRUG MASTER TAB */}
          {tab === 'master' && <DrugMasterPanel patient={sel} anonymous={anonymous} onAdd={(d) => {
            setRx((prev) => [...prev, { id: Date.now(), code: d.code, name: d.name, dose: d.dose, shape: d.shape, counseled: false, dispensed: false, qty: 1 }]);
            pushToast(`เพิ่ม ${d.name} ใน Rx`, 'ok');
            setTab('dispense');
          }} />}

          {/* DDI TAB */}
          {tab === 'ddi' && <DDIPanel rx={rx} ddi={activeDDI} />}

          {/* NOTES TAB */}
          {tab === 'notes' &&
          <div style={{ padding: 18, borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: 15 }}>บันทึกผู้ป่วย · Patient Notes</h3>
                <span className="chip">{notes.length}</span>
                <div style={{ flex: 1 }} />
                <span className="chip teal" style={{ fontSize: 11 }}><Icon name="globe" size={11} /> Visit · เห็นทุกห้อง</span>
                <span className="chip pink" style={{ fontSize: 11 }}><Icon name="bookmark" size={11} /> Note · ติดตัวคนไข้</span>
                <span className="chip" style={{ fontSize: 11 }}><Icon name="lock" size={11} /> Pharmacy-only</span>
              </div>
              {/* New note composer */}
              <div style={{ padding: 12, background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[
                { v: 'visit', l: 'Visit · เห็นทั้งทีม', icon: 'globe', color: 'teal' },
                { v: 'chronic', l: 'Note · ติดตัวคนไข้', icon: 'bookmark', color: 'pink' },
                { v: 'pharmacy', l: 'เฉพาะห้องยา', icon: 'lock', color: '' }].
                map((o) =>
                <button key={o.v} className={`btn sm ${newScope === o.v ? 'primary' : ''}`}
                onClick={() => setNewScope(o.v)}>
                      <Icon name={o.icon} size={11} /> {o.l}
                    </button>
                )}
                </div>
                <textarea className="input" rows={3} placeholder="พิมพ์บันทึก..." value={newNote} onChange={(e) => setNewNote(e.target.value)} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                  <button className="btn primary sm" disabled={!newNote.trim()}
                onClick={() => {
                  setNotes((ns) => [{ id: 'n' + Math.random().toString(36).slice(2, 7), scope: newScope, author: 'ภญ. นิภา', when: 'เมื่อกี้', text: newNote.trim() }, ...ns]);
                  setNewNote('');
                  pushToast('บันทึกแล้ว', 'ok');
                }}><Icon name="check" size={12} /> บันทึก</button>
                </div>
              </div>
              {/* List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {notes.map((n) => {
                const cfg = n.scope === 'visit' ? { color: 'teal', icon: 'globe', l: 'Visit · เห็นทั้งทีม' } :
                n.scope === 'chronic' ? { color: 'pink', icon: 'bookmark', l: 'Note · ติดตัวคนไข้' } :
                { color: '', icon: 'lock', l: 'เฉพาะห้องยา' };
                return (
                  <div key={n.id} style={{ padding: 12, background: 'var(--surface)', border: '1px solid var(--line)', borderLeft: `4px solid var(--${cfg.color === 'teal' ? 'teal' : cfg.color === 'pink' ? 'pink' : 'ink-faint'}-${cfg.color ? '500' : ''})`, borderLeftColor: cfg.color === 'teal' ? 'var(--teal-500)' : cfg.color === 'pink' ? 'var(--pink-500)' : 'var(--ink-faint)', borderRadius: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span className={`chip ${cfg.color}`} style={{ fontSize: 10 }}><Icon name={cfg.icon} size={10} />{cfg.l}</span>
                        <span style={{ fontSize: 11, color: 'var(--ink-faint)' }}><Icon name="user" size={10} /> {n.author}</span>
                        <span style={{ fontSize: 11, color: 'var(--ink-faint)' }}>· {n.when}</span>
                        <div style={{ flex: 1 }} />
                        <button className="icon-btn" style={{ width: 24, height: 24 }}><Icon name="edit" size={11} /></button>
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--ink)', whiteSpace: 'pre-wrap' }}>{n.text}</div>
                    </div>);

              })}
              </div>
            </div>
          }
        </div>
      </div>
    </div>);

}

// ===== Drug Master panel =====
function DrugMasterPanel({ patient, anonymous, onAdd }) {
  const [q, setQ] = uS('');
  const [filter, setFilter] = uS('all'); // all | tab | cap | inj | low-stock
  const list = uM(() => {
    return DRUGS.filter((d) => {
      if (filter === 'tab' && d.form !== 'tab') return false;
      if (filter === 'cap' && d.form !== 'cap') return false;
      if (filter === 'inj' && d.form !== 'inj') return false;
      if (filter === 'low-stock' && d.stock > 100) return false;
      if (q.trim()) {
        const s = q.toLowerCase();
        return (d.name + d.code + d.generic + d.trade + d.th + d.atc).toLowerCase().includes(s);
      }
      return true;
    });
  }, [q, filter]);

  return (
    <div style={{ borderTop: '1px solid var(--line)' }}>
      <div style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'center', borderBottom: '1px solid var(--line)' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input className="input" style={{ width: '100%', paddingLeft: 36 }} placeholder="ค้นหา · ชื่อสามัญ, ชื่อการค้า, code, ATC, ภาษาไทย"
          value={q} onChange={(e) => setQ(e.target.value)} />
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-faint)' }}>
            <Icon name="search" size={14} />
          </span>
        </div>
        <div className="seg-control">
          {[
          { v: 'all', l: 'ทั้งหมด' },
          { v: 'tab', l: 'Tab' },
          { v: 'cap', l: 'Cap' },
          { v: 'inj', l: 'Inj' },
          { v: 'low-stock', l: 'Low stock' }].
          map((f) =>
          <button key={f.v} className={filter === f.v ? 'active' : ''} onClick={() => setFilter(f.v)}>{f.l}</button>
          )}
        </div>
        <span className="chip mono" style={{ fontSize: 10 }}>{list.length} รายการ</span>
      </div>
      <div style={{ maxHeight: 540, overflow: 'auto' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: 90 }}>Code</th>
              <th>ชื่อยา · Generic / Trade</th>
              <th>Form</th>
              <th>ATC</th>
              <th style={{ textAlign: 'right' }}>ราคา</th>
              <th style={{ textAlign: 'right' }}>Stock</th>
              <th>Lot · Exp</th>
              <th>เตือน</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {list.map((d) =>
            <tr key={d.code}>
                <td><span className="chip mono" style={{ fontSize: 10 }}>{d.code}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div className={`med-img ${d.shape}`} style={{ width: 32, height: 32, fontSize: 12 }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{d.generic}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{d.trade} · {d.th}</div>
                    </div>
                  </div>
                </td>
                <td><span className="chip" style={{ fontSize: 10 }}>{d.form}</span></td>
                <td className="mono" style={{ fontSize: 11, color: 'var(--ink-soft)' }}>{d.atc}</td>
                <td className="num" style={{ textAlign: 'right' }}>฿ {d.price}</td>
                <td className="num" style={{ textAlign: 'right', color: d.stock === 0 ? 'var(--warn)' : d.stock < 100 ? 'oklch(45% 0.14 75)' : 'var(--ok)', fontWeight: 600 }}>
                  {d.stock}
                </td>
                <td style={{ fontSize: 11 }}>
                  <div className="mono">{d.lot}</div>
                  <div style={{ color: 'var(--ink-faint)' }}>Exp {d.exp}</div>
                </td>
                <td>
                  {d.warn?.length > 0 &&
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                      {d.warn.slice(0, 2).map((w) => <span key={w} className="chip warn" style={{ fontSize: 9, padding: '1px 6px' }}>{w}</span>)}
                    </div>
                }
                </td>
                <td>
                  <button className="btn sm primary" disabled={d.stock === 0} onClick={() => onAdd(d)}>
                    <Icon name="plus" size={11} /> เพิ่มใน Rx
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>);

}

// ===== DDI panel =====
function DDIPanel({ rx, ddi }) {
  return (
    <div style={{ padding: 18, borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <h3 style={{ margin: 0, fontSize: 15 }}>Drug-Drug Interactions</h3>
        <span className="chip warn" style={{ fontSize: 11 }}>Major {ddi.filter((d) => d.severity === 'major').length}</span>
        <span className="chip amber" style={{ fontSize: 11 }}>Moderate {ddi.filter((d) => d.severity === 'moderate').length}</span>
        <span className="chip" style={{ fontSize: 11 }}>Minor {ddi.filter((d) => d.severity === 'minor').length}</span>
      </div>
      {/* Mini matrix */}
      <div style={{ padding: 12, background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 10 }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: 'var(--ink-soft)' }}>Pair-wise matrix · ใน Rx ปัจจุบัน + ยาประจำตัว</div>
        <div style={{ display: 'grid', gridTemplateColumns: `120px repeat(${rx.length + 2}, 1fr)`, gap: 2, fontSize: 11 }}>
          <div></div>
          {rx.map((r) => <div key={r.code} className="mono" style={{ padding: '4px 6px', background: 'var(--pink-50)', borderRadius: 4, textAlign: 'center', fontWeight: 600 }}>{r.code}</div>)}
          <div className="mono" style={{ padding: '4px 6px', background: 'var(--surface-sunken)', borderRadius: 4, textAlign: 'center' }}>WARFARIN</div>
          <div className="mono" style={{ padding: '4px 6px', background: 'var(--surface-sunken)', borderRadius: 4, textAlign: 'center' }}>ANTACID</div>
          {[...rx, { code: 'WARFARIN' }, { code: 'ANTACID' }].map((row) =>
          <React.Fragment key={'r-' + row.code}>
              <div className="mono" style={{ padding: '4px 6px', background: row.code === 'WARFARIN' || row.code === 'ANTACID' ? 'var(--surface-sunken)' : 'var(--pink-50)', borderRadius: 4, fontWeight: 600 }}>{row.code}</div>
              {[...rx.map((c) => c.code), 'WARFARIN', 'ANTACID'].map((col) => {
              if (row.code === col) return <div key={col} style={{ padding: '4px 6px', background: 'var(--surface-2)', borderRadius: 4, textAlign: 'center', color: 'var(--ink-faint)' }}>—</div>;
              const found = ddi.find((d) => d.a === row.code && d.b === col || d.a === col && d.b === row.code);
              if (!found) return <div key={col} style={{ padding: '4px 6px', background: 'var(--ok-soft)', borderRadius: 4, textAlign: 'center', color: 'var(--ok)' }}>OK</div>;
              const bg = found.severity === 'major' ? 'var(--warn)' : found.severity === 'moderate' ? 'oklch(72% 0.16 75)' : 'var(--ink-faint)';
              return <div key={col} title={found.detail} style={{ padding: '4px 6px', background: bg, color: 'white', borderRadius: 4, textAlign: 'center', fontWeight: 700, cursor: 'help' }}>{found.severity[0].toUpperCase()}</div>;
            })}
            </React.Fragment>
          )}
        </div>
      </div>
      {/* Detailed list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {ddi.length === 0 && <div className="empty-state">ไม่พบ interaction · Rx ปัจจุบันปลอดภัย</div>}
        {ddi.map((d, i) => {
          const sevColor = d.severity === 'major' ? 'var(--warn)' : d.severity === 'moderate' ? 'oklch(60% 0.16 75)' : 'var(--ink-faint)';
          const sevBg = d.severity === 'major' ? 'var(--warn-tint)' : d.severity === 'moderate' ? 'var(--amber-soft)' : 'var(--surface-2)';
          return (
            <div key={i} style={{ padding: 14, background: sevBg, border: `1px solid ${sevColor}`, borderRadius: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span className="chip mono" style={{ fontSize: 10 }}>{d.a}</span>
                <Icon name="arrowRight" size={14} color={sevColor} />
                <span className="chip mono" style={{ fontSize: 10 }}>{d.b}</span>
                <span className="chip" style={{ fontSize: 10, background: sevColor, color: 'white', borderColor: sevColor, textTransform: 'uppercase', fontWeight: 700 }}>{d.severity}</span>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{d.mech}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-soft)', marginBottom: 6 }}>{d.detail}</div>
              <div style={{ padding: '6px 10px', background: 'white', borderRadius: 6, fontSize: 12, borderLeft: `3px solid ${sevColor}` }}>
                <strong>Management:</strong> {d.mgmt}
              </div>
            </div>);

        })}
      </div>
    </div>);

}

// ===== Severity (Naranjo + WHO-UMC) modal form =====
function SeverityForm({ drug, patient, anonymous, onClose, onSave }) {
  const [ans, setAns] = uS({});
  const [who, setWho] = uS('Probable');
  const [hartwig, setHartwig] = uS(3); // 1-7 severity scale
  const [outcome, setOutcome] = uS('recovered');
  const score = NARANJO.reduce((s, qst) => s + (ans[qst.id] === 'y' ? qst.y : ans[qst.id] === 'n' ? qst.n : 0), 0);
  const cat = naranjoCategory(score);
  return (
    <>
      <div className="modal-header">
        <div className="icon-bubble" style={{ background: cat.tone === 'warn' ? 'var(--warn-soft)' : 'var(--amber-soft)', color: cat.color }}>
          <Icon name="alertCircle" size={24} />
        </div>
        <div>
          <h2>ประเมินความรุนแรง ADR</h2>
          <div style={{ fontSize: 13, color: 'var(--ink-faint)', marginTop: 4 }}>
            <span className="mono" style={{ color: 'var(--ink-soft)' }}>{drug.code}</span> {drug.name} · {displayName(patient, anonymous)}
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <button className="icon-btn" onClick={onClose}><Icon name="x" size={16} /></button>
      </div>
      <div className="modal-body" style={{ maxHeight: '70vh', overflow: 'auto' }}>
        {/* Live score banner */}
        <div style={{ padding: 14, background: 'linear-gradient(135deg, var(--pink-50), var(--teal-50))', borderRadius: 12, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', boxShadow: 'var(--sh-1)' }}>
            <div className="num" style={{ fontSize: 22, fontWeight: 800, color: cat.color, lineHeight: 1 }}>{score}</div>
            <div style={{ fontSize: 9, color: 'var(--ink-faint)' }}>Naranjo</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: cat.color }}>{cat.cat}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-soft)', marginTop: 2 }}>
              เกณฑ์: ≥9 Definite · 5-8 Probable · 1-4 Possible · ≤0 Doubtful
            </div>
          </div>
          <select className="select" value={who} onChange={(e) => setWho(e.target.value)}>
            {WHO_UMC.map((w) => <option key={w}>{w}</option>)}
          </select>
        </div>

        <div className="field-label" style={{ marginBottom: 8 }}>Naranjo Algorithm · 10 ข้อ</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
          {NARANJO.map((qst, i) =>
          <div key={qst.id} style={{ display: 'flex', gap: 10, padding: '8px 12px', background: i % 2 === 0 ? 'var(--surface-2)' : 'var(--surface)', borderRadius: 6, alignItems: 'center' }}>
              <span className="num" style={{ width: 20, color: 'var(--ink-faint)', fontSize: 11 }}>{i + 1}.</span>
              <div style={{ flex: 1, fontSize: 13 }}>{qst.q}</div>
              <div style={{ display: 'flex', gap: 4 }}>
                {[
              { v: 'y', l: 'ใช่', sc: qst.y },
              { v: 'n', l: 'ไม่ใช่', sc: qst.n },
              { v: 'u', l: 'ไม่ทราบ', sc: qst.u }].
              map((o) =>
              <button key={o.v} className={`btn sm ${ans[qst.id] === o.v ? 'primary' : ''}`}
              style={{ minWidth: 62, padding: '4px 8px' }}
              onClick={() => setAns({ ...ans, [qst.id]: o.v })}>
                    {o.l} <span className="num" style={{ opacity: 0.7, fontSize: 10 }}>{o.sc >= 0 ? '+' : ''}{o.sc}</span>
                  </button>
              )}
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div className="field">
            <span className="field-label">Hartwig Severity · 1-7</span>
            <div style={{ display: 'flex', gap: 4 }}>
              {[1, 2, 3, 4, 5, 6, 7].map((n) =>
              <button key={n} className={`btn sm ${hartwig === n ? 'primary' : ''}`} style={{ flex: 1, padding: '4px 0' }}
              onClick={() => setHartwig(n)}>{n}</button>
              )}
            </div>
            <div style={{ fontSize: 10, color: 'var(--ink-faint)', marginTop: 4 }}>1-2 Mild · 3-4 Moderate · 5-7 Severe</div>
          </div>
          <div className="field">
            <span className="field-label">Outcome</span>
            <select className="select" value={outcome} onChange={(e) => setOutcome(e.target.value)}>
              <option value="recovered">หายแล้ว · Recovered</option>
              <option value="recovering">กำลังดีขึ้น</option>
              <option value="unresolved">ยังมีอาการ</option>
              <option value="death">เสียชีวิต</option>
              <option value="unknown">ไม่ทราบ</option>
            </select>
          </div>
        </div>
      </div>
      <div className="modal-footer">
        <button className="btn" onClick={onClose}>ยกเลิก</button>
        <button className="btn"><Icon name="download" size={14} /> Export HPVC</button>
        <button className="btn primary" onClick={() => onSave({ score, cat: cat.cat, who, hartwig, outcome })}>
          <Icon name="check" size={14} /> บันทึก ADR + ส่งศูนย์เฝ้าระวัง
        </button>
      </div>
    </>);

}

// ============ 5. LAB ============
function LabScreen() {
  const { patients, anonymous, advancePatient, pushToast } = useHIS();
  const queue = patients.filter((p) => p.stage === 'Lab');
  const [selId, setSelId] = uS(queue[0]?.id);
  const sel = patients.find((p) => p.id === selId) || queue[0];
  const [results, setResults] = uS({
    'GC NAAT': '', 'CT NAAT': '', 'VDRL': '', 'TPHA': '', 'Anti-HIV': '', 'HBsAg': '',
    'Wet mount': '', 'pH': '', 'Cr': '', 'eGFR': ''
  });
  uE(() => {
    // auto-calc eGFR when Cr is set (CKD-EPI simplified)
    if (results.Cr && sel) {
      const cr = parseFloat(results.Cr);
      const age = sel.age || 35;
      const k = sel.sex === 'F' ? 0.7 : 0.9;
      const a = sel.sex === 'F' ? -0.241 : -0.302;
      const f = sel.sex === 'F' ? 1.012 : 1;
      const egfr = Math.round(142 * Math.pow(Math.min(cr / k, 1), a) * Math.pow(Math.max(cr / k, 1), -1.200) * Math.pow(0.9938, age) * f);
      if (!isNaN(egfr)) setResults((r) => ({ ...r, eGFR: String(egfr) }));
    }
  }, [results.Cr]);

  return (
    <div className="content scroll-y">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* TOP: Pending lab queue as horizontal strip */}
        <div className="card">
          <div className="card-header"><div><h3>Pending lab · {queue.length} ผู้ป่วยรอผล</h3></div><span className="chip">{queue.length}</span></div>
          <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
            {queue.map((p) =>
            <div key={p.id} onClick={() => setSelId(p.id)}
            style={{ padding: 12, background: sel?.id === p.id ? 'var(--teal-50)' : 'var(--surface-2)', borderRadius: 10, border: `1px solid ${sel?.id === p.id ? 'var(--teal-300)' : 'var(--line)'}`, cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Icon name="flask" size={18} color="var(--teal-600)" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{displayName(p, anonymous)}</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>HN {displayHN(p, anonymous)}</div>
                  </div>
                  <span className="chip mono" style={{ fontSize: 10 }}>{p.q}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM ROW: Result entry + Workflow */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 14 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card-header">
            <div><h3>Result entry · {displayName(sel, anonymous)}</h3><div className="sub">Visit {sel?.visit} · {sel?.cc}</div></div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn sm"><Icon name="filter" size={12} /> Date filter</button>
              <button className="btn sm"><Icon name="printer" size={12} /> Print</button>
            </div>
          </div>
          <div className="card-body scroll-y" style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { panel: 'NAAT — Cervical swab', items: ['GC NAAT', 'CT NAAT'], spec: 'Specimen: cervical swab · received 09:42' },
              { panel: 'Serology', items: ['VDRL', 'TPHA', 'Anti-HIV', 'HBsAg'], spec: 'Specimen: serum 5 mL · received 09:48' },
              { panel: 'Microscopy', items: ['Wet mount', 'pH'], spec: 'Specimen: vaginal smear · received 09:42' },
              { panel: 'Renal — eGFR auto-calc', items: ['Cr', 'eGFR'], spec: 'Cr in mg/dL · eGFR auto-calculated (CKD-EPI 2021)' }].
              map((panel) =>
              <div key={panel.panel} className="card" style={{ boxShadow: 'none', background: 'var(--surface-2)' }}>
                <div className="card-header" style={{ padding: '10px 14px' }}>
                  <div><h3 style={{ fontSize: 13 }}>{panel.panel}</h3><div className="sub">{panel.spec}</div></div>
                </div>
                <div className="card-body" style={{ padding: '10px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {panel.items.map((item) =>
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ flex: 1, fontSize: 12 }}>{item}</span>
                      <input className="input" style={{ width: 140, fontFamily: 'IBM Plex Mono', textAlign: 'right' }}
                    value={results[item] || ''} placeholder={item === 'eGFR' ? 'auto' : '—'}
                    readOnly={item === 'eGFR'}
                    onChange={(e) => setResults({ ...results, [item]: e.target.value })} />
                      {item === 'eGFR' && results.eGFR &&
                    <span className={`chip ${parseInt(results.eGFR) < 60 ? 'warn' : 'ok'}`} style={{ fontSize: 10 }}>
                          {parseInt(results.eGFR) < 60 ? 'CKD' : 'normal'}
                        </span>
                    }
                    </div>
                  )}
                </div>
              </div>
              )}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card-header"><h3>Workflow</h3></div>
          <div className="card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Specimen received', done: true, time: '09:42' },
              { label: 'Centrifugation', done: true, time: '09:50' },
              { label: 'Run NAAT', done: true, time: '10:08' },
              { label: 'QC validation', done: false, time: 'pending' },
              { label: 'Verified by lab tech', done: false, time: '—' },
              { label: 'Released to doctor', done: false, time: '—' }].
              map((s, i) =>
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: s.done ? 'var(--ok)' : 'var(--surface-sunken)', color: s.done ? 'white' : 'var(--ink-faint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {s.done ? <Icon name="check" size={12} /> : i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: s.done ? 500 : 600 }}>{s.label}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink-faint)', fontFamily: 'IBM Plex Mono' }}>{s.time}</div>
                </div>
              </div>
              )}
            <div style={{ flex: 1 }} />
            <button className="btn primary" onClick={() => {advancePatient(sel.id);pushToast('ผลแลปส่งกลับให้แพทย์', 'ok');}}>
              <Icon name="check" size={14} /> Verify + Release
            </button>
          </div>
        </div>
        </div>
      </div>
    </div>);

}

// ============ 5b. COUNSELLING (VCT + STI sex-ed + condom + Pap + contraception) ============
const EDU_TOPICS = [
  { k:'STI',     th:'STI ทั่วไป',    desc:'อาการ · การติดต่อ · ระยะฟักตัว' },
  { k:'HIV',     th:'HIV',           desc:'window period · PrEP · PEP' },
  { k:'Sy',      th:'Syphilis',      desc:'ระยะของโรค · การติดตามผล' },
  { k:'GC/CT',   th:'GC / CT',       desc:'อาการ · ระยะรักษา · partner notification' },
  { k:'Wart',    th:'Genital Wart',  desc:'HPV · การกลับเป็นซ้ำ' },
  { k:'HBV',     th:'Hepatitis B',   desc:'การถ่ายทอด · วัคซีน' },
  { k:'Condom',  th:'Condom Use',    desc:'วิธีใช้ที่ถูกต้อง · ขนาด' },
  { k:'SafeSex', th:'Safe Sex',      desc:'การลดความเสี่ยง · negotiation' },
];
const CONDOM_SIZES = ['#49', '#52', '#54', '#56'];
const CONTRACEPTION_OPTIONS = [
  '— ยังไม่แนะนำ —',
  'ยาคุมกำเนิดชนิดรับประทาน (OCP)',
  'ยาฉีดคุมกำเนิด (DMPA)',
  'ยาฝังคุมกำเนิด (Implant)',
  'ห่วงอนามัย (IUD/IUS)',
  'ถุงยางอนามัย (เป็นการคุมกำเนิด)',
  'การทำหมันชาย/หญิง',
  'Emergency contraception',
  'อื่นๆ — ระบุใน Note',
];

// Reusable segmented "ให้/ไม่ให้" toggle, mirroring the reference form
function YesNoSeg({ value, onChange, yes='ให้', no='ไม่ให้', accent='teal' }) {
  return (
    <div style={{ display:'inline-flex', borderRadius:999, padding:3, background:'var(--surface-sunken)', border:'1px solid var(--line)', gap:0 }}>
      {[{v:'no', l:no}, {v:'yes', l:yes}].map(o => {
        const on = value === o.v;
        const tone = accent === 'pink' ? 'var(--pink-500)' : 'var(--teal-600)';
        return (
          <button key={o.v} onClick={() => onChange(o.v)} type="button"
            style={{
              border:'none', cursor:'pointer', padding:'5px 14px', borderRadius:999,
              fontSize:12, fontWeight:600, fontFamily:'inherit',
              background: on ? tone : 'transparent',
              color: on ? 'white' : 'var(--ink-soft)',
              transition:'all .15s',
            }}>{o.l}</button>
        );
      })}
    </div>
  );
}

function TestSeg({ value, onChange }) {
  return (
    <div style={{ display:'inline-flex', borderRadius:999, padding:3, background:'var(--surface-sunken)', border:'1px solid var(--line)' }}>
      {[{v:'no', l:'ไม่ตรวจ'}, {v:'yes', l:'ตรวจ'}].map(o => {
        const on = value === o.v;
        return (
          <button key={o.v} onClick={() => onChange(o.v)} type="button"
            style={{
              border:'none', cursor:'pointer', padding:'5px 14px', borderRadius:999,
              fontSize:12, fontWeight:600, fontFamily:'inherit',
              background: on ? 'var(--teal-600)' : 'transparent',
              color: on ? 'white' : 'var(--ink-soft)',
              transition:'all .15s',
            }}>{o.l}</button>
        );
      })}
    </div>
  );
}

function CounsellingScreen() {
  const { patients, currentPatient, anonymous, advancePatient, pushToast, setCurrentPatientId } = useHIS();
  const queue = patients.filter(p => p.stage === 'Counselling');
  const [selId, setSelId] = uS(queue[0]?.id || currentPatient?.id);
  const sel = patients.find(p => p.id === selId) || queue[0] || currentPatient;

  // ---- VCT block (HIV / Sy / HBV testing & counselling) ----
  const [vct, setVct] = uS({
    hivCouns:   'yes',                // ให้/ไม่ให้
    hivResult:  'unknown',             // unknown / negative / positive
    hivResultMonths: 0,                // months since last result
    pretest:    'yes',
    hivTest:    'yes',                 // ตรวจ/ไม่ตรวจ
    hivTestReason: '',                 // ถ้าไม่ตรวจ
    postTest:   'no',
    syphilis:   'yes',
    syphilisReason: '',
    hepB:       'yes',
    hepBReason: '',
  });
  const setV = (k, v) => setVct(s => ({ ...s, [k]: v }));

  // ---- STI Counselling block ----
  const [sti, setSti] = uS({
    enabled: 'yes',
    topics: ['STI', 'HIV', 'Condom', 'SafeSex'],   // pre-selected
    customTopic: '',
    riskFactors: 'yes',                            // ให้คำปรึกษาปัจจัยเสี่ยง
    condomGiven: 'yes',
    condomSizes: { '#49': 0, '#52': 6, '#54': 0, '#56': 0 },
    lubricant: 2,
    appointFollowupDays: 14,
    appointReason: 'ติดตามผลรักษา · ตรวจซ้ำ NAAT',
    pap: 'yes',
    contraception: CONTRACEPTION_OPTIONS[1],
    note: '',
  });
  const setS = (k, v) => setSti(s => ({ ...s, [k]: v }));

  const toggleTopic = (k) => {
    setSti(s => ({ ...s, topics: s.topics.includes(k) ? s.topics.filter(t => t !== k) : [...s.topics, k] }));
  };
  const setCondomCount = (size, val) => {
    setSti(s => ({ ...s, condomSizes: { ...s.condomSizes, [size]: Math.max(0, val) } }));
  };
  const totalCondoms = Object.values(sti.condomSizes).reduce((a,b) => a + (parseInt(b) || 0), 0);

  // ---- Completeness — drives the right-rail summary + save state ----
  const completeness = uM(() => {
    const checks = [];
    checks.push({ k:'identify', label:'ยืนยันผู้ป่วย', done: !!sel });
    checks.push({ k:'vct', label:'บันทึก VCT (HIV / Sy / HBV)', done: ['hivCouns','pretest','hivTest','syphilis','hepB'].every(f => vct[f] !== '') });
    checks.push({ k:'topic', label:'เลือกหัวข้อสุขศึกษา', done: sti.enabled === 'no' || sti.topics.length > 0 });
    checks.push({ k:'condom', label:'บันทึกการแจกถุงยาง', done: sti.condomGiven === 'no' || totalCondoms > 0 });
    checks.push({ k:'plan', label:'แผนนัดต่อไป', done: !!sti.appointFollowupDays && !!sti.appointReason });
    return checks;
  }, [sel, vct, sti, totalCondoms]);
  const allDone = completeness.every(c => c.done);

  // Quick utilities for stepper + chip
  const NumStepper = ({ value, onChange, suffix, min=0, max=999, w=80 }) => (
    <div style={{ display:'inline-flex', alignItems:'center', gap:0, border:'1px solid var(--line)', borderRadius:8, overflow:'hidden', background:'var(--surface)' }}>
      <button onClick={() => onChange(Math.max(min, (value || 0) - 1))} type="button"
        style={{ border:'none', background:'var(--surface-2)', padding:'6px 10px', cursor:'pointer', fontSize:14, color:'var(--ink-soft)' }}>−</button>
      <input className="num" value={value} type="number" min={min} max={max}
        onChange={e => onChange(Math.max(min, Math.min(max, parseInt(e.target.value) || 0)))}
        style={{ width:w, border:'none', textAlign:'center', fontSize:13, fontWeight:600, padding:'6px 4px', background:'transparent' }} />
      {suffix && <span style={{ fontSize:11, color:'var(--ink-faint)', paddingRight:8 }}>{suffix}</span>}
      <button onClick={() => onChange(Math.min(max, (value || 0) + 1))} type="button"
        style={{ border:'none', background:'var(--surface-2)', padding:'6px 10px', cursor:'pointer', fontSize:14, color:'var(--ink-soft)' }}>+</button>
    </div>
  );

  if (!sel) {
    return (
      <div className="content scroll-y">
        <div className="card" style={{ padding:40, textAlign:'center', color:'var(--ink-faint)' }}>
          <Icon name="speech" size={48} color="var(--ink-ghost)" />
          <h3 style={{ marginTop:14, marginBottom:6 }}>ไม่มีผู้ป่วยรอรับคำปรึกษา</h3>
          <div style={{ fontSize:13 }}>เมื่อแพทย์ตรวจเสร็จและส่งต่อ ผู้ป่วยจะแสดงในคิวนี้ก่อนรับยา</div>
        </div>
      </div>
    );
  }

  const Section = ({ label, children, hint, accent='teal' }) => (
    <div style={{
      padding:'14px 16px', borderRadius:12,
      background: accent === 'pink' ? 'linear-gradient(180deg, var(--pink-50), transparent 60%)' : 'linear-gradient(180deg, var(--teal-50), transparent 60%)',
      border:'1px solid var(--line)',
    }}>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', gap:8, marginBottom:10 }}>
        <div style={{ fontSize:12, fontWeight:700, letterSpacing:.4, textTransform:'uppercase', color: accent === 'pink' ? 'var(--pink-700)' : 'var(--teal-700)' }}>{label}</div>
        {hint && <div style={{ fontSize:11, color:'var(--ink-faint)' }}>{hint}</div>}
      </div>
      {children}
    </div>
  );

  const Row = ({ label, children, sub }) => (
    <div style={{ display:'grid', gridTemplateColumns:'170px 1fr', gap:12, alignItems:'center', padding:'8px 0', borderTop:'1px dashed var(--line)' }}>
      <div>
        <div style={{ fontSize:13, fontWeight:600, color:'var(--ink)' }}>{label}</div>
        {sub && <div style={{ fontSize:11, color:'var(--ink-faint)', marginTop:2 }}>{sub}</div>}
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>{children}</div>
    </div>
  );

  return (
    <div className="content scroll-y">
      <PatientBanner patient={sel} actions={
        <button className="btn sm"><Icon name="users" size={14}/> Partner notification</button>
      }/>

      <div style={{ display:'grid', gridTemplateColumns:'260px 1fr 320px', gap:14, marginTop:14, alignItems:'start' }}>

        {/* ============= LEFT — Counselling queue ============= */}
        <div className="card" style={{ position:'sticky', top:14, alignSelf:'start' }}>
          <div className="card-header"><div><h3>คิวให้คำปรึกษา</h3><div className="sub">{queue.length} ราย · ก่อนเข้าห้องยา</div></div></div>
          <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:8, padding:'10px 12px' }}>
            {queue.length === 0 && (
              <div style={{ fontSize:12, color:'var(--ink-faint)', padding:'14px 4px', textAlign:'center' }}>
                ไม่มีผู้ป่วยรอ · กำลังให้คำปรึกษา <strong style={{ color:'var(--ink)' }}>{displayName(sel, anonymous)}</strong>
              </div>
            )}
            {queue.map(p => {
              const on = sel?.id === p.id;
              const status = slaStatus(p.wait);
              return (
                <div key={p.id} onClick={() => setSelId(p.id)}
                  style={{
                    padding:'10px 12px', borderRadius:10, cursor:'pointer',
                    background: on ? 'var(--teal-50)' : 'var(--surface-2)',
                    border: `1px solid ${on ? 'var(--teal-300)' : 'var(--line)'}`,
                    display:'flex', alignItems:'center', gap:10,
                  }}>
                  <div style={{ width:32, height:32, borderRadius:8, background: on ? 'var(--teal-600)' : 'var(--surface)', color: on ? 'white' : 'var(--ink-soft)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:11, border:'1px solid var(--line)' }}>{p.q}</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:12, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{displayName(p, anonymous)}</div>
                    <div style={{ fontSize:11, color:'var(--ink-faint)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{p.cc}</div>
                  </div>
                  <div className={`sla-timer ${status}`} style={{ fontSize:10, padding:'2px 6px' }}>
                    <span className="pulse"/>
                    <span>{fmtTimer(p.wait)}</span>
                  </div>
                </div>
              );
            })}

            <div style={{ marginTop:10, padding:'10px 12px', background:'var(--surface-2)', borderRadius:10, border:'1px dashed var(--line)' }}>
              <div style={{ fontSize:11, color:'var(--ink-faint)', marginBottom:6, textTransform:'uppercase', letterSpacing:.4, fontWeight:700 }}>กำลังให้คำปรึกษา</div>
              <div style={{ fontSize:13, fontWeight:700 }}>{displayName(sel, anonymous)}</div>
              <div style={{ fontSize:11, color:'var(--ink-faint)' }}>HN {displayHN(sel, anonymous)} · Visit {sel?.visit}</div>
              <div style={{ marginTop:8, padding:'6px 10px', background:'var(--pink-50)', borderRadius:6, fontSize:11, color:'var(--pink-700)' }}>
                <strong>Dx:</strong> {sel?.cc}
              </div>
            </div>
          </div>
        </div>

        {/* ============= MIDDLE — main form ============= */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

          {/* Tabs / context strip */}
          <div className="card">
            <div className="card-header" style={{ borderBottom:'none', paddingBottom:0 }}>
              <div>
                <h3>การให้คำปรึกษา · Counselling Visit</h3>
                <div className="sub">บันทึกการให้คำปรึกษา VCT และ STI · ผู้ป่วยจะรับยาที่ห้องเภสัชหลังบันทึก</div>
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <button className="btn sm"><Icon name="history" size={12}/> ประวัติคำปรึกษา</button>
                <button className="btn sm"><Icon name="template" size={12}/> เทมเพลต</button>
              </div>
            </div>
          </div>

          {/* ---------- VCT block ---------- */}
          <div className="card">
            <div className="card-header">
              <div>
                <h3 style={{ display:'flex', alignItems:'center', gap:8 }}><Icon name="shieldLock" size={18} color="var(--teal-600)"/> การให้คำปรึกษา VCT</h3>
                <div className="sub">เฉพาะอีฯเท่านั้น และ ทุกครั้งที่ VCT · HIV / Syphilis / Hepatitis</div>
              </div>
              <span className="chip teal" style={{ fontSize:11 }}>มาตรฐาน NAP</span>
            </div>
            <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:0 }}>
              <Section label="HIV — Counselling & Test">
                <Row label="HIV Counselling" sub="คำปรึกษาก่อนตรวจ · risk reduction">
                  <YesNoSeg value={vct.hivCouns} onChange={v => setV('hivCouns', v)} />
                </Row>
                <Row label="ผลการตรวจครั้งล่าสุด" sub="เพื่อพิจารณา window period">
                  {[
                    {v:'unknown', l:'ไม่ทราบผล'},
                    {v:'negative', l:'ผลลบ'},
                    {v:'positive', l:'ตรวจพบเอนติบอดี้'},
                  ].map(o => (
                    <label key={o.v} className="chip" style={{
                      cursor:'pointer',
                      background: vct.hivResult === o.v ? 'var(--teal-100)' : 'var(--surface)',
                      borderColor: vct.hivResult === o.v ? 'var(--teal-300)' : 'var(--line)',
                      color: vct.hivResult === o.v ? 'var(--teal-700)' : 'var(--ink-soft)',
                      fontWeight: vct.hivResult === o.v ? 700 : 500,
                    }}>
                      <input type="radio" name="hivres" checked={vct.hivResult === o.v} onChange={() => setV('hivResult', o.v)} style={{ display:'none' }}/>
                      {o.l}
                    </label>
                  ))}
                  {vct.hivResult !== 'unknown' && (
                    <span style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:12, color:'var(--ink-soft)' }}>
                      <span>·</span>
                      <NumStepper value={vct.hivResultMonths} onChange={v => setV('hivResultMonths', v)} suffix="เดือนที่แล้ว" max={120} w={60} />
                    </span>
                  )}
                </Row>
                <Row label="Pretest Counselling" sub="ก่อนเก็บเลือดส่งตรวจ">
                  <YesNoSeg value={vct.pretest} onChange={v => setV('pretest', v)} />
                </Row>
                <Row label="HIV Testing" sub="ตรวจ Anti-HIV ในวันนี้">
                  <TestSeg value={vct.hivTest} onChange={v => setV('hivTest', v)} />
                  {vct.hivTest === 'no' && (
                    <input className="input" placeholder="สาเหตุที่ไม่ตรวจ"
                      value={vct.hivTestReason} onChange={e => setV('hivTestReason', e.target.value)}
                      style={{ flex:1, minWidth:160 }} />
                  )}
                </Row>
                <Row label="Post-Test / แจ้งผล" sub="หลังได้ผลตรวจ ก่อนกลับบ้าน">
                  <YesNoSeg value={vct.postTest} onChange={v => setV('postTest', v)} />
                </Row>
              </Section>

              <div style={{ height:10 }} />

              <Section label="Co-infection screen">
                <Row label="Syphilis Testing" sub="VDRL / TPHA">
                  <TestSeg value={vct.syphilis} onChange={v => setV('syphilis', v)} />
                  {vct.syphilis === 'no' && (
                    <input className="input" placeholder="สาเหตุที่ไม่ตรวจ"
                      value={vct.syphilisReason} onChange={e => setV('syphilisReason', e.target.value)}
                      style={{ flex:1, minWidth:160 }}/>
                  )}
                </Row>
                <Row label="Hepatitis Testing" sub="HBsAg / Anti-HCV">
                  <TestSeg value={vct.hepB} onChange={v => setV('hepB', v)} />
                  {vct.hepB === 'no' && (
                    <input className="input" placeholder="สาเหตุที่ไม่ตรวจ"
                      value={vct.hepBReason} onChange={e => setV('hepBReason', e.target.value)}
                      style={{ flex:1, minWidth:160 }}/>
                  )}
                </Row>
              </Section>
            </div>
          </div>

          {/* ---------- STI Counselling block ---------- */}
          <div className="card">
            <div className="card-header">
              <div>
                <h3 style={{ display:'flex', alignItems:'center', gap:8 }}><Icon name="speech" size={18} color="var(--pink-600)"/> STI Counselling</h3>
                <div className="sub">ให้สุขศึกษา · risk reduction · condom · แผนติดตาม</div>
              </div>
              <YesNoSeg value={sti.enabled} onChange={v => setS('enabled', v)} accent="pink" />
            </div>

            {sti.enabled === 'yes' && (
              <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:14 }}>

                {/* Health-education topics */}
                <Section label="ให้สุขศึกษาเรื่อง" hint={`เลือกแล้ว ${sti.topics.length}/${EDU_TOPICS.length}`} accent="pink">
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(180px, 1fr))', gap:8 }}>
                    {EDU_TOPICS.map(t => {
                      const on = sti.topics.includes(t.k);
                      return (
                        <button key={t.k} type="button" onClick={() => toggleTopic(t.k)}
                          style={{
                            textAlign:'left', cursor:'pointer',
                            padding:'10px 12px', borderRadius:10,
                            background: on ? 'var(--pink-50)' : 'var(--surface)',
                            border: `1.5px solid ${on ? 'var(--pink-400)' : 'var(--line)'}`,
                            display:'flex', alignItems:'flex-start', gap:10, fontFamily:'inherit',
                          }}>
                          <div style={{ width:18, height:18, borderRadius:5, background: on ? 'var(--pink-500)' : 'var(--surface-2)', border:'1.5px solid', borderColor: on ? 'var(--pink-500)' : 'var(--line-strong)', display:'flex', alignItems:'center', justifyContent:'center', flex:'0 0 auto', marginTop:1 }}>
                            {on && <Icon name="check" size={12} color="white" strokeWidth={3} />}
                          </div>
                          <div style={{ flex:1, minWidth:0 }}>
                            <div style={{ fontSize:13, fontWeight:700, color:'var(--ink)' }}>{t.k}</div>
                            <div style={{ fontSize:11, color:'var(--ink-soft)', marginTop:1 }}>{t.th}</div>
                            <div style={{ fontSize:10, color:'var(--ink-faint)', marginTop:3, lineHeight:1.35 }}>{t.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div style={{ marginTop:10, display:'flex', alignItems:'center', gap:8 }}>
                    <span style={{ fontSize:12, color:'var(--ink-faint)' }}>อื่นๆ:</span>
                    <input className="input" placeholder="หัวข้ออื่นที่ให้คำปรึกษา"
                      value={sti.customTopic} onChange={e => setS('customTopic', e.target.value)}
                      style={{ flex:1 }} />
                  </div>
                </Section>

                {/* Risk factor counselling */}
                <Section label="สาเหตุ / ปัจจัยที่พบ จะป้องกัน" accent="pink">
                  <Row label="ให้คำปรึกษา risk factor" sub="พฤติกรรมเสี่ยง · partner · alcohol/drug">
                    <YesNoSeg value={sti.riskFactors} onChange={v => setS('riskFactors', v)} accent="pink" />
                  </Row>
                </Section>

                {/* Condom + lubricant */}
                <Section label="เสนอใช้ / แจกถุงยางอนามัย" hint={totalCondoms ? `รวม ${totalCondoms} ชิ้น` : ''} accent="pink">
                  <Row label="แจกถุงยาง" sub="พร้อมสาธิตวิธีใช้">
                    <YesNoSeg value={sti.condomGiven} onChange={v => setS('condomGiven', v)} yes="แจก" no="ไม่แจก" accent="pink" />
                  </Row>
                  {sti.condomGiven === 'yes' && (
                    <>
                      <Row label="ขนาด · จำนวนชิ้น" sub="ความกว้าง (mm) ของถุงยางสากล">
                        <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
                          {CONDOM_SIZES.map(sz => (
                            <div key={sz} style={{ display:'flex', alignItems:'center', gap:6 }}>
                              <span style={{ fontSize:12, color:'var(--ink-soft)', fontFamily:'IBM Plex Mono', fontWeight:600, minWidth:30 }}>{sz}</span>
                              <NumStepper value={sti.condomSizes[sz]} onChange={v => setCondomCount(sz, v)} max={200} w={50} />
                            </div>
                          ))}
                        </div>
                      </Row>
                      <Row label="สารหล่อลื่น" sub="ซองมาตรฐาน">
                        <NumStepper value={sti.lubricant} onChange={v => setS('lubricant', v)} suffix="ซอง" max={100} />
                      </Row>
                    </>
                  )}
                </Section>

                {/* Follow-up */}
                <Section label="แผนการติดตาม" accent="pink">
                  <Row label="นัดต่อไป">
                    <NumStepper value={sti.appointFollowupDays} onChange={v => setS('appointFollowupDays', v)} suffix="วันข้างหน้า" max={365} />
                    <span style={{ fontSize:12, color:'var(--ink-faint)' }}>·</span>
                    <input className="input" value={sti.appointReason} onChange={e => setS('appointReason', e.target.value)}
                      placeholder="เหตุผลที่นัด เช่น ติดตามผล NAAT" style={{ flex:1, minWidth:200 }}/>
                  </Row>
                  <Row label="แนะนำการตรวจ Pap" sub="HPV / cervical cancer screening">
                    <YesNoSeg value={sti.pap} onChange={v => setS('pap', v)} yes="แนะนำ" no="ไม่ได้แนะนำ" accent="pink" />
                  </Row>
                  <Row label="แนะนำคุมกำเนิด">
                    <select className="input" value={sti.contraception} onChange={e => setS('contraception', e.target.value)}
                      style={{ flex:1, minWidth:200 }}>
                      {CONTRACEPTION_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </Row>
                </Section>

                {/* Note */}
                <Section label="Note" accent="pink">
                  <textarea className="input" rows={3} placeholder="บันทึกเพิ่มเติม · ข้อสังเกต · ความเข้าใจของผู้ป่วย"
                    value={sti.note} onChange={e => setS('note', e.target.value)}
                    style={{ width:'100%', resize:'vertical', fontFamily:'inherit', lineHeight:1.5, padding:10 }}/>
                </Section>

              </div>
            )}
          </div>
        </div>

        {/* ============= RIGHT — checklist + signature + actions ============= */}
        <div style={{ display:'flex', flexDirection:'column', gap:14, position:'sticky', top:14, alignSelf:'start' }}>

          {/* Visit summary */}
          <div className="card">
            <div className="card-header"><h3>สรุปการบันทึก</h3></div>
            <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {completeness.map(c => (
                <div key={c.k} style={{ display:'flex', alignItems:'center', gap:10, fontSize:12.5 }}>
                  <div style={{ width:20, height:20, borderRadius:'50%', background: c.done ? 'var(--ok)' : 'var(--surface-sunken)', color: c.done ? 'white' : 'var(--ink-faint)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    {c.done ? <Icon name="check" size={11} strokeWidth={3} /> : <Icon name="alertCircle" size={11} />}
                  </div>
                  <span style={{ color: c.done ? 'var(--ink)' : 'var(--ink-soft)' }}>{c.label}</span>
                </div>
              ))}
              <div style={{ marginTop:8, paddingTop:10, borderTop:'1px dashed var(--line)', fontSize:11, color:'var(--ink-faint)' }}>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <span>หัวข้อสุขศึกษา</span>
                  <strong className="num" style={{ color:'var(--ink)' }}>{sti.topics.length}{sti.customTopic ? ' + custom' : ''}</strong>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <span>ถุงยางที่แจก</span>
                  <strong className="num" style={{ color:'var(--ink)' }}>{totalCondoms} ชิ้น</strong>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <span>นัดต่อไป</span>
                  <strong className="num" style={{ color:'var(--ink)' }}>+{sti.appointFollowupDays} วัน</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Counsellor info */}
          <div className="card" style={{ background:'var(--surface-2)' }}>
            <div className="card-body" style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div className="avatar" style={{ width:38, height:38, borderRadius:'50%', background:'var(--teal-100)', color:'var(--teal-700)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700 }}>คน</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:700 }}>คน. นันทิยา ม.</div>
                <div style={{ fontSize:11, color:'var(--ink-faint)' }}>Counsellor · ID 00321</div>
              </div>
              <Icon name="pencil" size={14} color="var(--ink-faint)"/>
            </div>
          </div>

          {/* Actions */}
          <div className="card">
            <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:8 }}>
              <button className="btn primary" disabled={!allDone}
                style={{ width:'100%', justifyContent:'center', opacity: allDone ? 1 : .55 }}
                onClick={() => {
                  advancePatient(sel.id);
                  pushToast('บันทึกการให้คำปรึกษา · ส่งต่อห้องเภสัช', 'ok');
                  // move focus to next in queue
                  const nextInQ = patients.find(p => p.stage === 'Counselling' && p.id !== sel.id);
                  if (nextInQ) setSelId(nextInQ.id);
                }}>
                <Icon name="check" size={14}/> บันทึก & ส่งห้องเภสัช
              </button>
              <button className="btn" style={{ width:'100%', justifyContent:'center' }}>
                <Icon name="download" size={13}/> บันทึก
              </button>
              <button className="btn" style={{ width:'100%', justifyContent:'center', color:'var(--ink-faint)' }}>
                ยกเลิก
              </button>
            </div>
          </div>

          {/* Tips */}
          <div style={{ padding:'12px 14px', background:'var(--teal-50)', border:'1px solid var(--teal-200)', borderRadius:10, fontSize:11.5, color:'var(--teal-700)', lineHeight:1.5 }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, fontWeight:700, marginBottom:6 }}>
              <Icon name="alertCircle" size={13}/> เคล็ดลับ
            </div>
            <div>หากผู้ป่วย <strong>HIV+</strong> ครั้งแรก ให้นัด post-test ภายใน 7 วัน และส่งต่อ ARV clinic · บันทึก partner ที่ต้อง notify</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ 6. CASHIER ============
function CashierScreen() {
  const { patients, anonymous, advancePatient, pushToast, setModal } = useHIS();
  const queue = patients.filter((p) => p.stage === 'Cashier');
  // Per-patient payment status (#6) — paid/unpaid/partial
  const [payState, setPayState] = uS(() => {
    const s = {};
    queue.forEach((p, i) => {s[p.id] = i === 1 ? 'paid' : i === 3 ? 'partial' : 'unpaid';});
    return s;
  });
  const [selId, setSelId] = uS(queue[0]?.id);
  const sel = patients.find((p) => p.id === selId) || queue[0];
  const status = payState[sel?.id] || 'unpaid';

  const items = [
  { type: 'service', name: 'OPD consultation · STI clinic', th: 'ค่าตรวจ OPD', amount: 150 },
  { type: 'service', name: 'Pelvic examination', th: 'ค่าตรวจภายใน', amount: 80 },
  { type: 'lab', name: 'NAAT GC/CT', th: 'หนองใน + คลามัยเดีย', amount: 800 },
  { type: 'lab', name: 'VDRL + TPHA', th: 'ซิฟิลิส', amount: 220 },
  { type: 'lab', name: 'Anti-HIV (4th gen)', th: 'HIV', amount: 280 },
  { type: 'med', name: 'Azithromycin 500mg × 2', th: 'อะซิโทรมัยซิน', amount: 60 },
  { type: 'med', name: 'Doxycycline 100mg × 14', th: 'ด็อกซีซัยคลีน', amount: 70 }];


  const STATUS_CFG = {
    paid: { color: 'var(--ok)', bg: 'var(--ok-soft)', label: 'ชำระแล้ว', icon: 'check' },
    unpaid: { color: 'var(--warn)', bg: 'var(--warn-tint)', label: 'ค้างชำระ', icon: 'alertCircle' },
    partial: { color: 'oklch(50% 0.16 75)', bg: 'var(--amber-soft)', label: 'ชำระบางส่วน', icon: 'clock' }
  };
  const grouped = { service: items.filter((i) => i.type === 'service'), lab: items.filter((i) => i.type === 'lab'), med: items.filter((i) => i.type === 'med') };
  const total = items.reduce((s, i) => s + i.amount, 0);
  const covered = sel?.scheme?.includes('UC') ? Math.round(total * 0.92) : 0;
  const due = total - covered;

  // Receipt preview modal (#8)
  const showReceipt = () => setModal({
    kind: 'plain', dismissable: true,
    content:
    <>
        <div className="modal-header">
          <div className="icon-bubble" style={{ background: 'var(--teal-50)', color: 'var(--teal-600)' }}><Icon name="receipt" size={24} /></div>
          <div>
            <h2>ตัวอย่างใบเสร็จ · Receipt Preview</h2>
            <div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>เลขที่ RC-2569-{String(sel?.q || 1).padStart(5, '0')} · 80mm thermal</div>
          </div>
          <div style={{ flex: 1 }} />
          <button className="icon-btn" onClick={() => setModal(null)}><Icon name="x" size={16} /></button>
        </div>
        <div className="modal-body" style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
          width: 340, padding: 16, background: 'white', boxShadow: 'var(--sh-2)',
          border: '1px dashed var(--line-strong)', borderRadius: 6,
          fontFamily: 'IBM Plex Mono, monospace', fontSize: 12, lineHeight: 1.55, color: 'var(--ink)'
        }}>
            <div style={{ textAlign: 'center', borderBottom: '1.5px dashed var(--ink)', paddingBottom: 8, marginBottom: 8 }}>
              <div style={{ fontFamily: 'IBM Plex Sans Thai, sans-serif', fontWeight: 800, fontSize: 14 }}>คลินิกพัทยารัก</div>
              <div style={{ fontSize: 10, color: 'var(--ink-soft)' }}>20/2 ม.6 ถ.พัทยาเหนือ · 038-123-456</div>
              <div style={{ fontSize: 10, color: 'var(--ink-soft)' }}>เลขผู้เสียภาษี 0-1055-12345-67-8</div>
              <div style={{ marginTop: 4, fontFamily: 'IBM Plex Sans Thai, sans-serif', fontWeight: 700 }}>ใบเสร็จรับเงิน · RECEIPT</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>เลขที่</span><span>RC-2569-{String(sel?.q || 1).padStart(5, '0')}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>วันที่</span><span>{new Date().toLocaleDateString('th-TH')} {new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>HN</span><span>{displayHN(sel, anonymous)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'IBM Plex Sans Thai, sans-serif' }}><span>ผู้ป่วย</span><span>{displayName(sel, anonymous)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'IBM Plex Sans Thai, sans-serif' }}><span>สิทธิ์</span><span>{sel?.scheme}</span></div>
            <div style={{ borderTop: '1.5px dashed var(--ink)', margin: '8px 0', paddingTop: 6 }}>
              {items.map((it, i) =>
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2, fontFamily: 'IBM Plex Sans Thai, sans-serif', fontSize: 11 }}>
                  <span style={{ flex: 1 }}>{it.th}</span>
                  <span>{it.amount.toLocaleString()}</span>
                </div>
            )}
            </div>
            <div style={{ borderTop: '1.5px dashed var(--ink)', paddingTop: 6, fontFamily: 'IBM Plex Sans Thai, sans-serif' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>ยอดรวม</span><span>฿ {total.toLocaleString()}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ok)' }}><span>{sel?.scheme} (92%)</span><span>- ฿ {covered.toLocaleString()}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 14, marginTop: 4, paddingTop: 4, borderTop: '1px solid var(--ink)' }}><span>ชำระ</span><span>฿ {due.toLocaleString()}</span></div>
            </div>
            <div style={{ textAlign: 'center', marginTop: 10, paddingTop: 8, borderTop: '1.5px dashed var(--ink)', fontSize: 10, color: 'var(--ink-soft)', fontFamily: 'IBM Plex Sans Thai, sans-serif' }}>
              ขอบคุณที่ใช้บริการ · กลับมาตรวจซ้ำใน 7 วัน
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
              <Icon name="qr" size={48} color="var(--ink)" />
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={() => setModal(null)}>ปิด</button>
          <button className="btn"><Icon name="download" size={14} /> PDF</button>
          <button className="btn primary" onClick={() => {setModal(null);pushToast('พิมพ์ใบเสร็จแล้ว', 'ok');}}>
            <Icon name="printer" size={14} /> พิมพ์
          </button>
        </div>
      </>

  });

  // Confirm modal (#9)
  const confirmPay = () => setModal({
    kind: 'plain', dismissable: true,
    content:
    <>
        <div className="modal-header">
          <div className="icon-bubble" style={{ background: 'var(--teal-50)', color: 'var(--teal-600)' }}><Icon name="check" size={24} /></div>
          <div>
            <h2>ยืนยันการชำระเงิน?</h2>
            <div style={{ fontSize: 13, color: 'var(--ink-faint)', marginTop: 4 }}>กดยืนยันเพื่อรับชำระและพิมพ์ใบเสร็จ</div>
          </div>
        </div>
        <div className="modal-body">
          <div style={{ padding: 16, background: 'var(--surface-2)', borderRadius: 10, marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13 }}>ผู้ป่วย</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{displayName(sel, anonymous)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13 }}>HN</span>
              <span className="num" style={{ fontSize: 13, fontWeight: 600 }}>{displayHN(sel, anonymous)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13 }}>รายการ</span>
              <span style={{ fontSize: 13 }}>{items.length} รายการ</span>
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 16, fontWeight: 700 }}>ยอดที่จ่าย</span>
              <span className="num" style={{ fontSize: 22, fontWeight: 800, color: 'var(--pink-600)' }}>฿ {due.toLocaleString()}</span>
            </div>
          </div>
          <div style={{ padding: '10px 12px', background: 'var(--info-soft)', borderRadius: 8, fontSize: 12, color: 'var(--info)', display: 'flex', gap: 8 }}>
            <Icon name="alertCircle" size={14} />
            <span>เมื่อยืนยันแล้ว สถานะจะเปลี่ยนเป็น "ชำระแล้ว" และระบบจะพิมพ์ใบเสร็จอัตโนมัติ · ส่งผู้ป่วยกลับบ้าน</span>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={() => setModal(null)}>ยกเลิก</button>
          <button className="btn primary" onClick={() => {
          setModal(null);
          setPayState((s) => ({ ...s, [sel.id]: 'paid' }));
          pushToast(`รับชำระ ฿ ${due.toLocaleString()} · พิมพ์ใบเสร็จแล้ว`, 'ok');
          setTimeout(() => advancePatient(sel.id), 800);
        }}>
            <Icon name="check" size={14} /> ยืนยันรับชำระ
          </button>
        </div>
      </>

  });

  return (
    <div className="content scroll-y">
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 1fr', gap: 14, alignItems: 'start' }}>
        {/* LEFT: Vertical patient list with payment status (#6, #7) */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', maxHeight: 'calc(100vh - 180px)' }}>
          <div className="card-header">
            <div><h3>คิวการเงิน</h3><div className="sub">{queue.length} ราย · เรียงตามคิว</div></div>
          </div>
          <div style={{ display: 'flex', gap: 6, padding: '8px 14px', borderBottom: '1px solid var(--line)', background: 'var(--surface-2)' }}>
            <span className="chip warn" style={{ fontSize: 10 }}>ค้าง {Object.values(payState).filter((s) => s === 'unpaid').length}</span>
            <span className="chip amber" style={{ fontSize: 10 }}>บางส่วน {Object.values(payState).filter((s) => s === 'partial').length}</span>
            <span className="chip ok" style={{ fontSize: 10 }}>จ่ายแล้ว {Object.values(payState).filter((s) => s === 'paid').length}</span>
          </div>
          <div className="card-body scroll-y" style={{ flex: 1, overflow: 'auto', padding: 0, display: 'flex', flexDirection: 'column', gap: 0 }}>
            {queue.map((p) => {
              const st = payState[p.id] || 'unpaid';
              const cfg = STATUS_CFG[st];
              const active = sel?.id === p.id;
              return (
                <div key={p.id} onClick={() => setSelId(p.id)}
                style={{
                  padding: '12px 14px', cursor: 'pointer',
                  background: active ? 'var(--teal-50)' : 'white',
                  borderLeft: active ? '3px solid var(--teal-500)' : '3px solid transparent',
                  borderBottom: '1px solid var(--surface-2)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="avatar" style={{ width: 36, height: 36, fontSize: 12 }}>{p.q}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {displayName(p, anonymous)}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>HN {displayHN(p, anonymous)} · {p.scheme}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, gap: 6 }}>
                    <span className="chip" style={{ fontSize: 10, background: cfg.bg, color: cfg.color, borderColor: cfg.color, fontWeight: 600 }}>
                      <Icon name={cfg.icon} size={10} />{cfg.label}
                    </span>
                    <span className="num" style={{ fontSize: 12, fontWeight: 700, color: st === 'paid' ? 'var(--ok)' : 'var(--ink)' }}>฿ {(1660 - p.q * 40).toLocaleString()}</span>
                  </div>
                </div>);

            })}
            {queue.length === 0 && <div className="empty-state">ไม่มีผู้ป่วยรอชำระ</div>}
          </div>
        </div>

        {/* CENTER: Bill */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card-header">
            <div>
              <h3>Bill · {displayName(sel, anonymous)}</h3>
              <div className="sub">Visit {sel?.visit} · {sel?.scheme}</div>
            </div>
            <span className="chip" style={{ background: STATUS_CFG[status].bg, color: STATUS_CFG[status].color, borderColor: STATUS_CFG[status].color, fontWeight: 700 }}>
              <Icon name={STATUS_CFG[status].icon} size={11} />{STATUS_CFG[status].label}
            </span>
          </div>
          <div className="card-body scroll-y" style={{ flex: 1, overflow: 'auto', maxHeight: 'calc(100vh - 360px)' }}>
            {[
            { key: 'service', title: 'Services · ค่าบริการ', items: grouped.service, color: 'var(--teal-100)' },
            { key: 'lab', title: 'Laboratory · ค่าตรวจ', items: grouped.lab, color: 'var(--info-soft)' },
            { key: 'med', title: 'Medications · ค่ายา', items: grouped.med, color: 'var(--pink-100)' }].
            map((group) =>
            <div key={group.key} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: group.color, borderRadius: '8px 8px 0 0' }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{group.title}</span>
                  <span className="num" style={{ fontSize: 13, fontWeight: 600 }}>฿ {group.items.reduce((s, i) => s + i.amount, 0).toLocaleString()}</span>
                </div>
                <table className="tbl" style={{ borderRadius: '0 0 8px 8px', overflow: 'hidden' }}>
                  <tbody>
                    {group.items.map((it, i) =>
                  <tr key={i} style={{ cursor: 'default' }}>
                        <td style={{ width: '70%' }}>
                          <div style={{ fontSize: 13 }}>{it.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{it.th}</div>
                        </td>
                        <td className="num" style={{ textAlign: 'right', fontWeight: 600 }}>฿ {it.amount.toLocaleString()}</td>
                      </tr>
                  )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <div style={{ padding: 18, borderTop: '1px solid var(--line)', background: 'var(--surface-2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}><span>Subtotal</span><span className="num">฿ {total.toLocaleString()}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--ok)' }}><span>{sel?.scheme} (92%)</span><span className="num">- ฿ {covered.toLocaleString()}</span></div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 700 }}><span>Patient pays</span><span className="num">฿ {due.toLocaleString()}</span></div>
          </div>
        </div>

        {/* RIGHT: Payment + Receipt preview + Confirm */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card-header"><h3>Payment</h3>
            <button className="btn sm" onClick={showReceipt}><Icon name="receipt" size={12} /> ตัวอย่างใบเสร็จ</button>
          </div>
          <div className="card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
              { k: 'cash', l: 'เงินสด', icon: 'cash' },
              { k: 'qr', l: 'PromptPay', icon: 'qr' },
              { k: 'card', l: 'บัตร', icon: 'idCard' },
              { k: 'free', l: 'ฟรี (UC)', icon: 'shield' }].
              map((m) =>
              <button key={m.k} className="btn" style={{ flexDirection: 'column', height: 64, gap: 6 }}>
                  <Icon name={m.icon} size={20} />
                  <span style={{ fontSize: 11 }}>{m.l}</span>
                </button>
              )}
            </div>
            <div style={{ padding: 14, background: 'linear-gradient(135deg, var(--pink-50), var(--teal-50))', borderRadius: 14, textAlign: 'center', border: '1px dashed var(--line-strong)' }}>
              <div style={{ width: 140, height: 140, margin: '0 auto', background: 'white', border: '1px solid var(--line)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="qr" size={100} color="var(--ink)" />
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 8 }}>สแกนเพื่อชำระ ฿ {due.toLocaleString()}</div>
            </div>
            {/* Mini receipt preview inline */}
            <div onClick={showReceipt} style={{ padding: 10, background: 'var(--surface-2)', borderRadius: 8, border: '1px dashed var(--line-strong)', cursor: 'pointer', display: 'flex', gap: 10, alignItems: 'center' }}>
              <Icon name="receipt" size={20} color="var(--teal-600)" />
              <div style={{ flex: 1, fontSize: 12 }}>
                <div style={{ fontWeight: 600 }}>ใบเสร็จ RC-2569-{String(sel?.q || 1).padStart(5, '0')}</div>
                <div style={{ color: 'var(--ink-faint)' }}>คลิกเพื่อดูตัวอย่าง · 80mm thermal</div>
              </div>
              <Icon name="chevronRight" size={14} color="var(--ink-faint)" />
            </div>
            <button className="btn primary lg" disabled={status === 'paid'}
            style={{ marginTop: 'auto' }}
            onClick={confirmPay}>
              <Icon name={status === 'paid' ? 'check' : 'check'} size={16} />
              {status === 'paid' ? 'ชำระแล้ว' : 'ยืนยันรับชำระ'}
            </button>
          </div>
        </div>
      </div>
    </div>);

}

// ============ 7. DIRECTOR ============
function DirectorScreen() {
  const { patients } = useHIS();
  const counts = STAGES.map((s) => ({ stage: s.k, count: patients.filter((p) => p.stage === s.k).length }));
  const totalIn = patients.length;
  const slaOver = patients.filter((p) => slaStatus(p.wait) === 'over').length;
  const slaWarn = patients.filter((p) => slaStatus(p.wait) === 'warn').length;
  const avgWait = Math.round(patients.reduce((s, p) => s + p.wait, 0) / patients.length / 60);

  // Mock heatmap (24×7)
  const heatVals = [];
  for (let i = 0; i < 7; i++) for (let j = 0; j < 14; j++) heatVals.push(Math.random());

  return (
    <div className="content scroll-y">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
          {[
          { l: 'Patients in clinic', v: totalIn, sub: 'ปัจจุบัน', t: '+12 vs avg', up: true },
          { l: 'Avg wait', v: `${avgWait}m`, sub: 'นาที/ผู้ป่วย', t: '-2m', up: true },
          { l: 'SLA over', v: slaOver, sub: '> 15 นาที', t: '+1', up: false },
          { l: 'Today revenue', v: '฿ 48,260', sub: 'รายได้', t: '+8.2%', up: true },
          { l: 'STI dx today', v: 9, sub: 'รายใหม่', t: '+3', up: true }].
          map((k, i) =>
          <div key={i} className="kpi">
              <div className="kpi-label">{k.l}</div>
              <div className="kpi-value">{k.v}</div>
              <div className={`kpi-trend ${k.up ? 'up' : 'down'}`}>
                <Icon name={k.up ? 'trendingUp' : 'trendingDown'} size={12} />
                {k.t} <span style={{ color: 'var(--ink-faint)', marginLeft: 4 }}>{k.sub}</span>
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
          {/* SLA per stage */}
          <div className="card">
            <div className="card-header"><div><h3>SLA per stage · เวลารอเฉลี่ยรายสถานี</h3><div className="sub">Live · auto-refresh</div></div>
              <div className="seg-control">
                <button className="active">Today</button><button>Week</button><button>Month</button>
              </div>
            </div>
            <div className="card-body">
              <table className="tbl">
                <thead><tr><th>Stage</th><th>Patients</th><th>Avg wait</th><th>P95</th><th>SLA OK</th><th>Trend</th></tr></thead>
                <tbody>
                  {STAGES.map((s, i) => {
                    const stagePts = patients.filter((p) => p.stage === s.k);
                    const avg = stagePts.length ? Math.round(stagePts.reduce((sum, p) => sum + p.wait, 0) / stagePts.length / 60) : 0;
                    const p95 = Math.max(...stagePts.map((p) => Math.round(p.wait / 60)), 0);
                    const ok = Math.round(80 + Math.random() * 15);
                    return (
                      <tr key={s.k}>
                        <td><div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Icon name={s.icon} size={16} color="var(--teal-600)" />{s.en}<span style={{ color: 'var(--ink-faint)', fontSize: 11 }}>{s.th}</span></div></td>
                        <td>{stagePts.length}</td>
                        <td className="num">{avg}m</td>
                        <td className="num">{p95}m</td>
                        <td>
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                            <div style={{ width: 80, height: 6, background: 'var(--surface-sunken)', borderRadius: 3, overflow: 'hidden' }}>
                              <div style={{ width: `${ok}%`, height: '100%', background: ok > 85 ? 'var(--ok)' : ok > 70 ? 'var(--amber)' : 'var(--warn)' }} />
                            </div>
                            <span className="num" style={{ fontSize: 11 }}>{ok}%</span>
                          </div>
                        </td>
                        <td><svg width="60" height="20"><polyline points="0,12 10,8 20,15 30,6 40,10 50,4 60,8" stroke="var(--teal-600)" strokeWidth="1.5" fill="none" /></svg></td>
                      </tr>);

                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Disease burden */}
          <div className="card">
            <div className="card-header"><h3>Top STI dx · 30 days</h3></div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
              { code: 'A56.0', name: 'Chlamydial', th: 'คลามัยเดีย', count: 42, w: 90 },
              { code: 'A54.0', name: 'Gonococcal', th: 'หนองในแท้', count: 31, w: 68 },
              { code: 'A60.0', name: 'Genital herpes', th: 'เริม', count: 18, w: 40 },
              { code: 'A53.9', name: 'Syphilis', th: 'ซิฟิลิส', count: 14, w: 32 },
              { code: 'A63.0', name: 'Anogenital warts', th: 'หูดหงอนไก่', count: 9, w: 21 },
              { code: 'B20', name: 'HIV', th: 'HIV', count: 6, w: 14 }].
              map((d) =>
              <div key={d.code}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                    <span><strong className="mono" style={{ color: 'var(--teal-700)' }}>{d.code}</strong> {d.name} <span style={{ color: 'var(--ink-faint)' }}>· {d.th}</span></span>
                    <span className="num">{d.count}</span>
                  </div>
                  <div style={{ height: 6, background: 'var(--surface-sunken)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: `${d.w}%`, height: '100%', background: 'linear-gradient(90deg, var(--pink-400), var(--pink-600))' }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Heatmap + revenue */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
          <div className="card">
            <div className="card-header"><h3>Visits heatmap · 14 days × hours</h3></div>
            <div className="card-body">
              <div className="heatmap" style={{ gridTemplateColumns: 'repeat(14, 1fr)' }}>
                {heatVals.map((v, i) => {
                  const intensity = Math.round(v * 9);
                  return <div key={i} className="heat-cell" style={{ background: `oklch(${95 - intensity * 4}% ${0.02 + intensity * 0.012} 195)`, color: intensity > 5 ? 'white' : 'var(--ink-faint)' }}>{Math.round(v * 22)}</div>;
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 11, color: 'var(--ink-faint)' }}>
                <span>Less</span>
                <div style={{ display: 'flex', gap: 2 }}>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <div key={i} style={{ width: 14, height: 10, background: `oklch(${95 - i * 4}% ${0.02 + i * 0.012} 195)`, borderRadius: 2 }} />)}
                </div>
                <span>More</span>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><h3>Revenue · 7 days</h3></div>
            <div className="card-body">
              <svg width="100%" height="180" viewBox="0 0 320 180">
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--teal-400)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--teal-400)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polyline points="0,120 50,100 100,110 150,80 200,90 250,60 320,40" fill="none" stroke="var(--teal-600)" strokeWidth="2" />
                <polygon points="0,120 50,100 100,110 150,80 200,90 250,60 320,40 320,180 0,180" fill="url(#rev)" />
                {[0, 50, 100, 150, 200, 250, 320].map((x, i) => <circle key={i} cx={x} cy={[120, 100, 110, 80, 90, 60, 40][i]} r="3" fill="var(--teal-600)" />)}
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ink-faint)' }}>
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
              <div className="divider" />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}><span>Week total</span><strong className="num">฿ 312,480</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--ok)', marginTop: 4 }}><span>vs last week</span><strong className="num">+12.4%</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}

// ============ 8. IT ADMIN ============
function ITScreen() {
  return (
    <div className="content scroll-y">
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {[
          { l: 'API uptime', v: '99.97%', s: '30 days', icon: 'shield', ok: true },
          { l: 'DB latency p95', v: '42ms', s: 'last 1h', icon: 'server', ok: true },
          { l: 'Active sessions', v: '48', s: 'staff online', icon: 'users', ok: true },
          { l: 'Failed logins', v: '3', s: 'last 24h', icon: 'shieldLock', ok: true },
          { l: 'Storage', v: '68%', s: '2.4 / 3.5 TB', icon: 'server', ok: false },
          { l: 'Backup', v: 'OK', s: 'last 02:00', icon: 'check', ok: true }].
          map((k, i) =>
          <div key={i} className="kpi">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: k.ok ? 'var(--teal-100)' : 'var(--amber-soft)', color: k.ok ? 'var(--teal-700)' : 'oklch(45% 0.14 75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name={k.icon} size={16} />
                </div>
                <div className="kpi-label">{k.l}</div>
              </div>
              <div className="kpi-value" style={{ fontSize: 24 }}>{k.v}</div>
              <div className="kpi-trend">{k.s}</div>
            </div>
          )}
        </div>
        <div className="card">
          <div className="card-header"><h3>System log</h3><span className="chip">live</span></div>
          <div className="card-body scroll-y" style={{ maxHeight: 280, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'IBM Plex Mono, monospace', fontSize: 11 }}>
            {[
            ['12:42:08', 'INFO', 'auth', 'user=phar.kotchakorn login OK'],
            ['12:41:55', 'INFO', 'sla', 'patient=p8 wait>900s alert raised'],
            ['12:41:42', 'WARN', 'rx', 'allergy hit · drug=BPN24 patient=p1 blocked'],
            ['12:41:30', 'INFO', 'lab', 'result released visit=OPD-2026-0144'],
            ['12:41:15', 'INFO', 'smartcard', 'ThaID API 200 OK · 42ms'],
            ['12:40:58', 'INFO', 'queue', 'patient=p5 advanced Records→Nurse'],
            ['12:40:30', 'INFO', 'db', 'vacuum analyze patients_2026 done'],
            ['12:39:12', 'ERR ', 'sms', 'provider 503 · retry queued']].
            map((l, i) =>
            <div key={i} style={{ display: 'flex', gap: 8, padding: '4px 8px', borderRadius: 4, background: l[1] === 'ERR ' ? 'var(--warn-tint)' : l[1] === 'WARN' ? 'var(--amber-soft)' : 'transparent', color: l[1] === 'ERR ' ? 'var(--warn)' : l[1] === 'WARN' ? 'oklch(45% 0.14 75)' : 'var(--ink-soft)' }}>
                <span style={{ color: 'var(--ink-faint)' }}>{l[0]}</span>
                <span style={{ fontWeight: 700, width: 40 }}>{l[1]}</span>
                <span style={{ width: 80 }}>{l[2]}</span>
                <span style={{ flex: 1 }}>{l[3]}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="card-header"><h3>User access</h3><button className="btn sm primary"><Icon name="plus" size={12} /> Add user</button></div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="tbl">
            <thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Last active</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {[
              { n: 'นพ. ชยพล อ.', r: 'Doctor', d: 'STI Clinic', l: '2 min ago', s: 'online' },
              { n: 'ภญ. กชกร เ.', r: 'Pharmacist', d: 'Pharmacy', l: '5 min ago', s: 'online' },
              { n: 'พว. รัศมี ก.', r: 'Nurse', d: 'Screening', l: '12 min ago', s: 'online' },
              { n: 'นาย วิทยา ป.', r: 'Lab Tech', d: 'Laboratory', l: '1h ago', s: 'idle' },
              { n: 'นาง สมหมาย ส.', r: 'Cashier', d: 'Finance', l: 'yesterday', s: 'offline' },
              { n: 'นพ.ผอ. ธนกฤต ม.', r: 'Director', d: 'Admin', l: '30 min ago', s: 'online' }].
              map((u, i) =>
              <tr key={i}>
                  <td>{u.n}</td>
                  <td><span className="chip">{u.r}</span></td>
                  <td>{u.d}</td>
                  <td className="num" style={{ fontSize: 11 }}>{u.l}</td>
                  <td><span className={`chip ${u.s === 'online' ? 'ok' : u.s === 'idle' ? 'amber' : ''}`} style={{ fontSize: 10 }}><span className="dot" />{u.s}</span></td>
                  <td><Icon name="cog" size={14} color="var(--ink-faint)" /></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}

// ============ 9. PATIENT LIST ============
function PatientListScreen() {
  const { patients, anonymous, setCurrentPatientId, setScreen } = useHIS();
  const [filter, setFilter] = uS('all');
  const filtered = filter === 'all' ? patients : patients.filter((p) => p.stage === filter);

  return (
    <div className="content scroll-y">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
        {/* Stage filter strip */}
        <div className="card">
          <div className="card-body" style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
            <button className={`btn ${filter === 'all' ? 'primary' : ''}`} onClick={() => setFilter('all')}>All · {patients.length}</button>
            {STAGES.map((s) => {
              const c = patients.filter((p) => p.stage === s.k).length;
              return (
                <button key={s.k} className={`btn ${filter === s.k ? 'primary' : ''}`} onClick={() => setFilter(s.k)} style={{ flex: 1 }}>
                  <Icon name={s.icon} size={14} /> {s.en} <span style={{ opacity: 0.7 }}>· {c}</span>
                </button>);

            })}
          </div>
        </div>

        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div className="card-header">
            <div><h3>Patient List · {filtered.length} active</h3><div className="sub">ทุกบทบาทเห็นว่าใครอยู่สถานีไหน · live</div></div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="chip teal"><span className="dot" />auto-refresh</span>
              <button className="btn sm"><Icon name="filter" size={12} /> More filters</button>
              <button className="btn sm"><Icon name="download" size={12} /> Export</button>
            </div>
          </div>
          <div style={{ flex: 1, overflow: 'auto' }}>
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{ width: 60 }}>Q</th>
                  <th style={{ width: 80 }}>HN</th>
                  <th>Patient · ผู้ป่วย</th>
                  <th style={{ width: 60 }}>Age</th>
                  <th style={{ width: 140 }}>Stage progress</th>
                  <th style={{ width: 90 }}>Wait</th>
                  <th style={{ width: 70 }}>SLA</th>
                  <th style={{ width: 70 }}>Risk</th>
                  <th style={{ width: 120 }}>Flags</th>
                  <th>CC · note</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const status = slaStatus(p.wait);
                  return (
                    <tr key={p.id} className={status === 'over' ? 'urgent' : ''}
                    onClick={() => {setCurrentPatientId(p.id);setScreen(p.stage);}}>
                      <td style={{ fontWeight: 700 }}>{p.q}</td>
                      <td className="mono">{displayHN(p, anonymous)}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          {displayName(p, anonymous)}
                          {anonymous && <span className="chip solid-ink" style={{ fontSize: 9, padding: '1px 6px' }}>นิรนาม</span>}
                        </div>
                      </td>
                      <td>{p.sex} · {p.age}</td>
                      <td>
                        <StageBar stage={p.stage} />
                        <div style={{ fontSize: 10, color: 'var(--ink-faint)', marginTop: 3 }}>{p.stage} · step {STAGES.findIndex((s) => s.k === p.stage) + 1}/6</div>
                      </td>
                      <td className="mono"><span className={`sla-timer ${status}`} style={{ fontSize: 11, padding: '2px 8px' }}>{fmtTimer(p.wait)}</span></td>
                      <td><span className={`chip ${status === 'over' ? 'warn' : status === 'warn' ? 'amber' : 'ok'}`} style={{ fontSize: 10 }}>{status.toUpperCase()}</span></td>
                      <td><span className={`chip ${p.risk === 'HIGH' ? 'warn' : p.risk === 'MED' ? 'amber' : ''}`} style={{ fontSize: 10, fontWeight: 700 }}>{p.risk}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                          {p.flags?.includes('allergy') && <span className="chip warn" style={{ fontSize: 9, padding: '1px 5px' }}><Icon name="alertTriangle" size={9} />allergy</span>}
                          {p.flags?.includes('HIV+') && <span className="chip pink" style={{ fontSize: 9, padding: '1px 5px' }}>HIV+</span>}
                          {p.flags?.includes('preg') && <span className="chip teal" style={{ fontSize: 9, padding: '1px 5px' }}>preg</span>}
                          {p.flags?.includes('preg?') && <span className="chip teal" style={{ fontSize: 9, padding: '1px 5px' }}>preg?</span>}
                          {p.flags?.includes('intl') && <span className="chip" style={{ fontSize: 9, padding: '1px 5px' }}>intl</span>}
                        </div>
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--ink-soft)' }}>{p.cc}</td>
                    </tr>);

                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>);

}

Object.assign(window, {
  RecordsScreen, NurseScreen, DoctorScreen, CounsellingScreen, PharmacyScreen,
  LabScreen, CashierScreen, DirectorScreen, ITScreen, PatientListScreen
});