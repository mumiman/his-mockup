// Pattayarak HIS — global state for the hi-fi prototype
// Single React context, no external deps.

const { createContext, useContext, useState, useEffect, useReducer, useRef, useMemo, useCallback } = React;

// ---------- Patient list (demo cohort) ----------
const STAGES = [
  { k:'Records',     th:'เวชระเบียน',     en:'Records',     icon:'idCard' },
  { k:'Nurse',       th:'พยาบาลคัดกรอง',  en:'Screening',   icon:'stethoscope' },
  { k:'Doctor',      th:'แพทย์',           en:'Doctor',      icon:'userCheck' },
  { k:'Lab',         th:'ห้องปฏิบัติการ',  en:'Lab',         icon:'flask' },
  { k:'Counselling', th:'ให้คำปรึกษา',     en:'Counselling', icon:'speech' },
  { k:'Pharmacy',    th:'เภสัชกร',         en:'Pharmacy',    icon:'pill' },
  { k:'Cashier',     th:'การเงิน',         en:'Cashier',     icon:'cash' },
];

const INITIAL_PATIENTS = [
  { id:'p1', q:'A12', hn:'650428', name:'นภัสสร พ.', nameRomanized:'Naphatsorn P.', age:24, sex:'F', dob:'14 มี.ค. 2545', stage:'Doctor',   wait:261, allergies:['Penicillin','Sulfa'], cc:'ตกขาวผิดปกติ 5 วัน · มีกลิ่น', risk:'HIGH', riskScore:3, vitals:{bp:'118/76', hr:82, temp:36.7, spo2:99, wt:58, ht:160, rr:16}, scheme:'บัตรทอง (UC)', flags:['allergy'], visit:'OPD-2026-0142', address:'ต.หนองปรือ อ.บางละมุง จ.ชลบุรี', phone:'08x-xxx-2841' },
  { id:'p2', q:'A13', hn:'660109', name:'ธนกฤต ส.', nameRomanized:'Thanakrit S.', age:31, sex:'M', dob:'02 ม.ค. 2538', stage:'Doctor',   wait:728, allergies:[], cc:'แผลที่อวัยวะเพศ ปวด 3 วัน', risk:'MED', riskScore:2, vitals:{bp:'124/82', hr:78, temp:37.2, spo2:98, wt:72, ht:175, rr:18}, scheme:'ประกันสังคม', flags:[], visit:'OPD-2026-0143' },
  { id:'p3', q:'A14', hn:'620772', name:'อนุสรณ์ ก.', nameRomanized:'Anusorn K.', age:42, sex:'M', dob:'18 ส.ค. 2526', stage:'Lab',      wait:165, allergies:[], cc:'follow-up VDRL · 1 month', risk:'LOW', riskScore:1, vitals:{bp:'130/85', hr:74, temp:36.5, spo2:99, wt:80, ht:172, rr:16}, scheme:'จ่ายเอง', flags:[], visit:'OPD-2026-0144' },
  { id:'p4', q:'A15', hn:'670051', name:'ลลิตา จ.', nameRomanized:'Lalita J.', age:19, sex:'F', dob:'25 พ.ย. 2549', stage:'Nurse',    wait:48, allergies:[], cc:'ขอปรึกษา PEP — exposure 18 ชม. ที่แล้ว', risk:'HIGH', riskScore:4, vitals:{bp:'-', hr:'-', temp:'-', spo2:'-', wt:'-', ht:'-', rr:'-'}, scheme:'บัตรทอง (UC)', flags:['preg?'], visit:'OPD-2026-0145' },
  { id:'p5', q:'A16', hn:'700893', name:'Daniel R.', nameRomanized:'Daniel R.', age:36, sex:'M', dob:'12 Sep 1989', stage:'Records',   wait:12, allergies:['Aspirin'], cc:'walk-in · screening', risk:'—', riskScore:0, vitals:{}, scheme:'จ่ายเอง', flags:['intl'], visit:'OPD-2026-0146' },
  { id:'p6', q:'A17', hn:'650204', name:'พิชชาภา ม.', nameRomanized:'Phitchapa M.', age:28, sex:'F', dob:'07 ก.พ. 2541', stage:'Counselling', wait:92, allergies:['Penicillin'], cc:'STD screen · positive Chlamydia', risk:'MED', riskScore:2, vitals:{bp:'116/74', hr:80, temp:36.6, spo2:99, wt:54, ht:162, rr:16}, scheme:'บัตรทอง (UC)', flags:['allergy'], visit:'OPD-2026-0147' },
  { id:'p7', q:'A18', hn:'660661', name:'พิมพ์ใจ ส.', nameRomanized:'Pimjai S.', age:27, sex:'F', dob:'22 มิ.ย. 2542', stage:'Cashier',  wait:21, allergies:[], cc:'routine STI screen', risk:'LOW', riskScore:0, vitals:{}, scheme:'บัตรทอง (UC)', flags:[], visit:'OPD-2026-0148' },
  { id:'p8', q:'A19', hn:'580318', name:'สมศักดิ์ บ.', nameRomanized:'Somsak B.', age:45, sex:'M', dob:'30 มี.ค. 2522', stage:'Doctor',   wait:1135, allergies:[], cc:'recurrent genital ulcer · HIV+', risk:'HIGH', riskScore:5, vitals:{bp:'132/88', hr:88, temp:37.4, spo2:97, wt:68, ht:170, rr:18}, scheme:'บัตรทอง (UC)', flags:['HIV+'], visit:'OPD-2026-0149' },
  { id:'p9', q:'A20', hn:'670502', name:'ภานุวัฒน์ ท.', nameRomanized:'Phanuwat T.', age:22, sex:'M', dob:'14 ต.ค. 2546', stage:'Nurse',    wait:374, allergies:[], cc:'urethral discharge × 2 วัน', risk:'MED', riskScore:2, vitals:{bp:'-', hr:'-', temp:'-', spo2:'-', wt:'-', ht:'-', rr:'-'}, scheme:'ประกันสังคม', flags:[], visit:'OPD-2026-0150' },
  { id:'p10', q:'A21', hn:'650117', name:'กฤษณา จ.', nameRomanized:'Krishana J.', age:33, sex:'F', dob:'11 พ.ค. 2536', stage:'Lab',      wait:482, allergies:[], cc:'PV bleeding · NAAT pending', risk:'MED', riskScore:2, vitals:{bp:'118/78', hr:76, temp:36.8, spo2:99, wt:60, ht:165, rr:16}, scheme:'บัตรทอง (UC)', flags:[], visit:'OPD-2026-0151' },
  { id:'p11', q:'A22', hn:'690449', name:'ณัฐดนัย ป.', nameRomanized:'Natdanai P.', age:29, sex:'M', dob:'19 ก.ค. 2540', stage:'Counselling',  wait:55, allergies:[], cc:'GC + CT positive', risk:'LOW', riskScore:1, vitals:{bp:'120/80', hr:72, temp:36.7, spo2:99, wt:74, ht:178, rr:16}, scheme:'จ่ายเอง', flags:[], visit:'OPD-2026-0152' },
  { id:'p12', q:'A23', hn:'660608', name:'วิภาดา น.', nameRomanized:'Wipada N.', age:26, sex:'F', dob:'09 ธ.ค. 2542', stage:'Doctor',   wait:588, allergies:[], cc:'PV exam request · mild dyspareunia', risk:'HIGH', riskScore:3, vitals:{bp:'114/72', hr:84, temp:36.6, spo2:99, wt:50, ht:158, rr:16}, scheme:'บัตรทอง (UC)', flags:['preg'], visit:'OPD-2026-0153' },
  { id:'p13', q:'A24', hn:'710733', name:'Tomás L.', nameRomanized:'Tomás L.', age:34, sex:'M', dob:'04 May 1991', stage:'Records',   wait:4, allergies:[], cc:'new HN · STI screen', risk:'—', riskScore:0, vitals:{}, scheme:'จ่ายเอง', flags:['intl'], visit:'OPD-2026-0154' },
  { id:'p14', q:'A25', hn:'660080', name:'รัตนา พ.', nameRomanized:'Rattana P.', age:30, sex:'F', dob:'27 ก.พ. 2538', stage:'Cashier',  wait:38, allergies:[], cc:'anonymous prog · free of charge', risk:'LOW', riskScore:0, vitals:{}, scheme:'โครงการนิรนาม', flags:[], visit:'OPD-2026-0155' },
];

// SLA thresholds in seconds per stage
const SLA_OK   = 600;   // 10 min
const SLA_WARN = 900;   // 15 min — over this is "over"

function slaStatus(seconds) {
  if (seconds >= SLA_WARN) return 'over';
  if (seconds >= SLA_OK) return 'warn';
  return 'ok';
}

function fmtTimer(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function thaiAnonName(p) {
  return `ผู้ป่วย #${p.hn.slice(-5)}`;
}

// ---------- Context ----------
const HISContext = createContext(null);

function HISProvider({ children }) {
  const [screen, setScreen] = useState('Records');
  const [anonymous, setAnonymous] = useState(false);
  const [density, setDensity] = useState('comfortable');
  const [annotations, setAnnotations] = useState(false);
  const [currentPatientId, setCurrentPatientId] = useState('p1'); // active focus
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);

  // Live SLA timer — every second
  useEffect(() => {
    const t = setInterval(() => {
      setPatients(prev => prev.map(p => ({ ...p, wait: p.wait + 1 })));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  // Sync data attrs to <html>
  useEffect(() => {
    document.documentElement.dataset.density = density;
    document.documentElement.dataset.annotations = annotations ? 'on' : 'off';
    document.documentElement.dataset.anonymous = anonymous ? 'on' : 'off';
  }, [density, annotations, anonymous]);

  const currentPatient = useMemo(
    () => patients.find(p => p.id === currentPatientId) || patients[0],
    [patients, currentPatientId]
  );

  const counts = useMemo(() => {
    const c = {};
    STAGES.forEach(s => c[s.k] = patients.filter(p => p.stage === s.k).length);
    return c;
  }, [patients]);

  const goTo = useCallback((screenName, patientId) => {
    setScreen(screenName);
    if (patientId) setCurrentPatientId(patientId);
  }, []);

  const advancePatient = useCallback((patientId) => {
    setPatients(prev => prev.map(p => {
      if (p.id !== patientId) return p;
      const idx = STAGES.findIndex(s => s.k === p.stage);
      const next = STAGES[idx + 1];
      if (!next) return p;
      return { ...p, stage: next.k, wait: 0 };
    }));
  }, []);

  const pushToast = useCallback((msg, kind = 'info') => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, msg, kind }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4200);
  }, []);

  const value = {
    screen, setScreen, goTo,
    anonymous, setAnonymous,
    density, setDensity,
    annotations, setAnnotations,
    currentPatientId, setCurrentPatientId,
    patients, setPatients,
    currentPatient,
    counts,
    advancePatient,
    toasts, pushToast,
    modal, setModal,
  };

  return <HISContext.Provider value={value}>{children}</HISContext.Provider>;
}

function useHIS() {
  const ctx = useContext(HISContext);
  if (!ctx) throw new Error('useHIS must be inside HISProvider');
  return ctx;
}

// Display name helper, respects anonymous mode
function displayName(p, anon) {
  if (!p) return '';
  return anon ? thaiAnonName(p) : p.name;
}
function displayHN(p, anon) {
  if (!p) return '';
  return anon ? `••${p.hn.slice(-3)}` : p.hn;
}

Object.assign(window, {
  STAGES, slaStatus, fmtTimer, thaiAnonName,
  HISProvider, useHIS, displayName, displayHN,
  INITIAL_PATIENTS,
});
