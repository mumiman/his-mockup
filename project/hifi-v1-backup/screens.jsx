// All 8 screens for Pattayarak HIS hi-fi prototype
const { useState: uS, useEffect: uE, useRef: uR, useMemo: uM } = React;

// ============ ICD-10 sample data ============
const ICD10 = [
  { code:'A54.0', name:'Gonococcal infection, lower genitourinary tract', th:'หนองในแท้ บริเวณอวัยวะเพศและทางเดินปัสสาวะส่วนล่าง' },
  { code:'A54.2', name:'Gonococcal pelviperitonitis', th:'หนองในแท้ ในช่องเชิงกราน' },
  { code:'A56.0', name:'Chlamydial infection, lower genitourinary tract', th:'การติดเชื้อคลามัยเดีย บริเวณอวัยวะเพศและทางเดินปัสสาวะ' },
  { code:'A60.0', name:'Herpesviral infection of genitalia', th:'เริมที่อวัยวะเพศ' },
  { code:'A63.0', name:'Anogenital (venereal) warts', th:'หูดหงอนไก่' },
  { code:'B20',   name:'Human immunodeficiency virus [HIV]', th:'การติดเชื้อ HIV' },
  { code:'N72',   name:'Inflammatory disease of cervix uteri', th:'ปากมดลูกอักเสบ' },
  { code:'N76.0', name:'Acute vaginitis', th:'ช่องคลอดอักเสบเฉียบพลัน' },
  { code:'A51.0', name:'Primary genital syphilis', th:'ซิฟิลิสระยะแรก' },
  { code:'A53.9', name:'Syphilis, unspecified', th:'ซิฟิลิส ไม่ระบุระยะ' },
  { code:'Z11.3', name:'Encounter for screening for STI', th:'ตรวจคัดกรองโรคติดต่อทางเพศ' },
];
const DRUGS = [
  { code:'AZI500', name:'Azithromycin 500mg tab', form:'tab', dose:'1g PO single dose', shape:'tab-shape', th:'อะซิโทรมัยซิน' },
  { code:'CEF250', name:'Ceftriaxone 250mg/vial', form:'inj', dose:'500mg IM single dose', shape:'inj', th:'เซฟไทรอะโซน' },
  { code:'DOX100', name:'Doxycycline 100mg cap', form:'cap', dose:'100mg PO BID × 7d', shape:'cap', th:'ด็อกซีซัยคลีน' },
  { code:'MTZ500', name:'Metronidazole 500mg tab', form:'tab', dose:'500mg PO BID × 7d', shape:'tab-shape', th:'เมโทรนิดาโซล' },
  { code:'BPN24',  name:'Benzathine Penicillin G 2.4MU', form:'inj', dose:'2.4MU IM single dose', shape:'inj', th:'เบนซาทีน เพนิซิลลิน' },
  { code:'ACY400', name:'Acyclovir 400mg tab', form:'tab', dose:'400mg PO TID × 7d', shape:'tab-shape', th:'อะไซโคลเวียร์' },
  { code:'FLU150', name:'Fluconazole 150mg cap', form:'cap', dose:'150mg PO single dose', shape:'cap', th:'ฟลูโคนาโซล' },
];

// ============ Utility components ============
function Highlight({ text, q }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0,i)}<mark>{text.slice(i,i+q.length)}</mark>{text.slice(i+q.length)}</>;
}

function Autocomplete({ items, getLabel, getCode, getHint, placeholder, onPick }) {
  const [q, setQ] = uS('');
  const [open, setOpen] = uS(false);
  const filtered = uM(() => {
    if (!q.trim()) return items.slice(0, 6);
    const s = q.toLowerCase();
    return items.filter(it => getLabel(it).toLowerCase().includes(s) || getCode(it).toLowerCase().includes(s) || (getHint(it)||'').toLowerCase().includes(s)).slice(0, 8);
  }, [q, items]);
  return (
    <div style={{position:'relative'}}>
      <div style={{position:'relative'}}>
        <input className="input" style={{width:'100%', paddingLeft:36}} placeholder={placeholder}
          value={q} onChange={e => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 180)}/>
        <span style={{position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--ink-faint)'}}>
          <Icon name="search" size={14}/>
        </span>
      </div>
      {open && filtered.length > 0 && (
        <div className="dropdown">
          {filtered.map(it => (
            <div key={getCode(it)} className="dropdown-item" onMouseDown={() => { onPick(it); setQ(''); setOpen(false); }}>
              <span className="code">{getCode(it)}</span>
              <div className="desc">
                <div><Highlight text={getLabel(it)} q={q}/></div>
                {getHint(it) && <div className="hint"><Highlight text={getHint(it)} q={q}/></div>}
              </div>
              <Icon name="arrowRight" size={14} color="var(--ink-faint)"/>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StageBar({ stage, size = 'md' }) {
  const idx = STAGES.findIndex(s => s.k === stage);
  return (
    <div className="stage-bar" style={{width: size === 'sm' ? 90 : 130}}>
      {STAGES.map((s, i) => (
        <div key={s.k} className={`seg ${i < idx ? 'done' : i === idx ? 'current' : ''}`} title={s.k}/>
      ))}
    </div>
  );
}

// ============ 1. RECORDS ============
function RecordsScreen() {
  const { patients, currentPatient, setCurrentPatientId, advancePatient, pushToast, anonymous } = useHIS();
  const [smartCardLoaded, setSC] = uS(false);
  const [scanning, setScanning] = uS(false);
  const [form, setForm] = uS({ name:'', hn:'', dob:'', sex:'', phone:'', address:'', citizen:'', scheme:'' });

  const tapCard = () => {
    setScanning(true);
    setTimeout(() => {
      setForm({
        name:'ชยุตม์ ภักดี', hn:'710892', dob:'08 ส.ค. 2537', sex:'M', phone:'08x-xxx-3380',
        address:'ต.บางพระ อ.ศรีราชา จ.ชลบุรี 20210', citizen:'1-2098-xxxxx-37-1', scheme:'บัตรทอง (UC)'
      });
      setSC(true); setScanning(false);
      pushToast('Smart Card อ่านสำเร็จ · ดึงข้อมูลจาก ThaID API', 'ok');
    }, 1400);
  };

  return (
    <div className="content scroll-y">
      <div style={{display:'grid', gridTemplateColumns:'1.2fr 1.4fr 1fr', gap:14, height:'100%'}}>
        {/* Smart card panel */}
        <div className="card" style={{display:'flex', flexDirection:'column'}}>
          <div className="card-header">
            <div>
              <h3>ลงทะเบียนผู้ป่วยใหม่</h3>
              <div className="sub">Smart Card / ThaID API</div>
            </div>
            <span className="chip teal"><Icon name="shield" size={12}/> Encrypted</span>
          </div>
          <div className="card-body" style={{flex:1, display:'flex', flexDirection:'column', gap:14}}>
            <div onClick={tapCard} style={{
              cursor: smartCardLoaded ? 'default' : 'pointer',
              border: '2px dashed var(--teal-300)',
              borderRadius: 14,
              background: smartCardLoaded ? 'var(--teal-50)' : 'linear-gradient(135deg, var(--pink-50), var(--teal-50))',
              padding: 28, textAlign:'center',
              transition: 'all 200ms ease',
            }}>
              <div style={{
                width:80, height:80, borderRadius:'50%',
                background: smartCardLoaded ? 'var(--ok)' : 'var(--surface)',
                color: smartCardLoaded ? 'white' : 'var(--teal-600)',
                margin:'0 auto 12px', display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow: 'var(--sh-2)',
                animation: scanning ? 'pulse 1.2s ease infinite' : 'none',
              }}>
                <Icon name={smartCardLoaded ? 'check' : 'smartCard'} size={36}/>
              </div>
              <div style={{fontWeight:700, fontSize:16}}>
                {scanning ? 'กำลังอ่านบัตร...' : smartCardLoaded ? 'อ่านบัตรสำเร็จ' : 'แตะบัตรประชาชน · Tap Smart Card'}
              </div>
              <div style={{fontSize:12, color:'var(--ink-faint)', marginTop:4}}>
                {smartCardLoaded ? 'ข้อมูลถูกดึงเข้าฟอร์มอัตโนมัติ' : 'หรือกรอกข้อมูลด้วยมือ'}
              </div>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
              <div className="field"><span className="field-label">ชื่อ-สกุล <span className="req">*</span></span>
                <input className="input" value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="กรอกชื่อ"/></div>
              <div className="field"><span className="field-label">HN</span>
                <input className="input num" value={form.hn} onChange={e => setForm({...form, hn:e.target.value})} placeholder="auto"/></div>
              <div className="field"><span className="field-label">วันเกิด</span>
                <input className="input" value={form.dob} onChange={e => setForm({...form, dob:e.target.value})}/></div>
              <div className="field"><span className="field-label">เพศ</span>
                <select className="select" value={form.sex} onChange={e => setForm({...form, sex:e.target.value})}>
                  <option value="">เลือก</option><option>M</option><option>F</option><option>Other</option>
                </select></div>
              <div className="field"><span className="field-label">เลขประชาชน</span>
                <input className="input num" value={form.citizen} onChange={e => setForm({...form, citizen:e.target.value})}/></div>
              <div className="field"><span className="field-label">สิทธิ์การรักษา <span className="req">*</span></span>
                <select className="select" value={form.scheme} onChange={e => setForm({...form, scheme:e.target.value})}>
                  <option value="">เลือก</option>
                  <option>บัตรทอง (UC)</option><option>ประกันสังคม</option><option>ข้าราชการ</option>
                  <option>จ่ายเอง</option><option>โครงการนิรนาม</option>
                </select></div>
              <div className="field" style={{gridColumn:'span 2'}}><span className="field-label">โทรศัพท์</span>
                <input className="input" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})}/></div>
              <div className="field" style={{gridColumn:'span 2'}}><span className="field-label">ที่อยู่</span>
                <textarea className="input" rows={2} value={form.address} onChange={e => setForm({...form, address:e.target.value})}/></div>
            </div>
            <div style={{display:'flex', gap:10, marginTop:'auto'}}>
              <button className="btn ghost" style={{flex:1}}>ล้างฟอร์ม</button>
              <button className="btn primary" style={{flex:2}} disabled={!form.name || !form.scheme}
                onClick={() => { pushToast(`สร้าง Visit สำเร็จ · ส่งต่อพยาบาลคัดกรอง`, 'ok'); }}>
                <Icon name="check" size={16}/> สร้าง Visit + ส่งคัดกรอง
              </button>
            </div>
          </div>
        </div>

        {/* Recent / search existing */}
        <div className="card" style={{display:'flex', flexDirection:'column', minHeight:0}}>
          <div className="card-header">
            <div><h3>ค้นหาผู้ป่วยเก่า</h3><div className="sub">Search by HN, name, citizen ID</div></div>
            <button className="btn sm"><Icon name="refresh" size={14}/> Refresh</button>
          </div>
          <div className="card-body" style={{flex:1, display:'flex', flexDirection:'column', gap:10, overflow:'hidden'}}>
            <Autocomplete items={patients}
              getLabel={p => displayName(p, anonymous)} getCode={p => p.hn}
              getHint={p => `${p.sex} · ${p.age}y · ${p.cc}`}
              placeholder="HN, ชื่อ, queue · พิมพ์เพื่อค้นหา"
              onPick={p => { setCurrentPatientId(p.id); pushToast(`เลือกผู้ป่วย ${displayName(p, anonymous)}`); }}/>
            <div style={{flex:1, overflow:'auto', border:'1px solid var(--line)', borderRadius:10}}>
              <table className="tbl">
                <thead><tr><th>HN</th><th>Patient</th><th>Last visit</th><th>Stage</th><th></th></tr></thead>
                <tbody>
                  {patients.slice(0, 8).map(p => (
                    <tr key={p.id} onClick={() => setCurrentPatientId(p.id)} className={currentPatient?.id === p.id ? 'active' : ''}>
                      <td className="mono">{displayHN(p, anonymous)}</td>
                      <td>{displayName(p, anonymous)}<div style={{fontSize:11, color:'var(--ink-faint)'}}>{p.sex} · {p.age}y</div></td>
                      <td className="mono" style={{fontSize:11}}>30 เม.ย. 2569</td>
                      <td><span className="chip">{p.stage}</span></td>
                      <td><Icon name="chevronRight" size={14} color="var(--ink-faint)"/></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Today's queue */}
        <div className="card" style={{display:'flex', flexDirection:'column', minHeight:0}}>
          <div className="card-header">
            <div><h3>คิววันนี้</h3><div className="sub">{patients.length} visits · 30 เม.ย. 2569</div></div>
            <span className="chip pink"><Icon name="users" size={12}/> {patients.length}</span>
          </div>
          <div className="card-body scroll-y" style={{flex:1, display:'flex', flexDirection:'column', gap:8, overflow:'auto'}}>
            {patients.slice(0, 10).map(p => (
              <div key={p.id} style={{display:'flex', gap:10, alignItems:'center', padding:'8px 10px', background:'var(--surface-2)', borderRadius:10, cursor:'pointer'}}
                   onClick={() => setCurrentPatientId(p.id)}>
                <div className="avatar" style={{width:30, height:30, fontSize:11}}>{p.q}</div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontSize:13, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>
                    {displayName(p, anonymous)}
                  </div>
                  <div style={{fontSize:11, color:'var(--ink-faint)'}}>{p.stage} · {fmtTimer(p.wait)}</div>
                </div>
                <StageBar stage={p.stage} size="sm"/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ 2. NURSE (variation B — single page V/S + STI risk) ============
function NurseScreen() {
  const { currentPatient, anonymous, advancePatient, pushToast } = useHIS();
  const [vitals, setV] = uS({ sbp:'', dbp:'', hr:'', temp:'', spo2:'', wt:'', ht:'', rr:'' });
  const [stiRisk, setSTI] = uS({ partners:false, condom:false, ivdu:false, sexwork:false, prior:false });
  const [stiNote, setStiNote] = uS('');
  const refs = uR({});

  const fields = ['sbp','dbp','hr','temp','spo2','wt','ht','rr'];
  const onEnter = (i) => (e) => {
    if (e.key === 'Enter' && refs.current[fields[i+1]]) {
      e.preventDefault();
      refs.current[fields[i+1]].focus();
    }
  };
  const riskCount = Object.values(stiRisk).filter(Boolean).length;
  const riskLabel = riskCount >= 3 ? 'HIGH' : riskCount >= 1 ? 'MEDIUM' : 'LOW';
  const riskColor = riskCount >= 3 ? 'warn' : riskCount >= 1 ? 'amber' : 'ok';

  return (
    <>
      <PatientBanner patient={currentPatient}/>
      <div className="content scroll-y">
        <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr', gap:14}}>
          {/* V/S input — single page, Enter-key navigation */}
          <div className="card">
            <div className="card-header">
              <div><h3>Vital signs · สัญญาณชีพ</h3><div className="sub">กด Enter ↵ เพื่อข้ามไปช่องถัดไป — ไม่มี modal คั่น</div></div>
              <span className="chip teal"><Icon name="activity" size={12}/> Auto-validate</span>
            </div>
            <div className="card-body">
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:18}}>
                {/* Left: BP + HR + RR */}
                <div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="heartRate" size={14} color="var(--pink-500)"/> BP (Systolic)</span>
                    <input ref={el => refs.current.sbp = el} className={`v-input ${vitals.sbp ? 'filled' : ''}`} value={vitals.sbp}
                      onChange={e => setV({...vitals, sbp:e.target.value.replace(/\D/g,'').slice(0,3)})} onKeyDown={onEnter(0)} placeholder="—"/>
                    <span className="v-unit">mmHg</span>
                    <span className="v-range">90 – 130</span>
                    {vitals.sbp && <span className={`v-status ${parseInt(vitals.sbp) > 140 ? 'high' : parseInt(vitals.sbp) < 90 ? 'warn' : 'normal'}`}>
                      {parseInt(vitals.sbp) > 140 ? 'HIGH' : parseInt(vitals.sbp) < 90 ? 'LOW' : 'OK'}</span>}
                  </div>
                  <div className="vitals-row">
                    <span className="label">BP (Diastolic)</span>
                    <input ref={el => refs.current.dbp = el} className={`v-input ${vitals.dbp ? 'filled' : ''}`} value={vitals.dbp}
                      onChange={e => setV({...vitals, dbp:e.target.value.replace(/\D/g,'').slice(0,3)})} onKeyDown={onEnter(1)} placeholder="—"/>
                    <span className="v-unit">mmHg</span>
                    <span className="v-range">60 – 85</span>
                    {vitals.dbp && <span className={`v-status normal`}>OK</span>}
                  </div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="activity" size={14} color="var(--teal-600)"/> Pulse</span>
                    <input ref={el => refs.current.hr = el} className={`v-input ${vitals.hr ? 'filled' : ''}`} value={vitals.hr}
                      onChange={e => setV({...vitals, hr:e.target.value.replace(/\D/g,'').slice(0,3)})} onKeyDown={onEnter(2)} placeholder="—"/>
                    <span className="v-unit">bpm</span>
                    <span className="v-range">60 – 100</span>
                  </div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="lungs" size={14} color="var(--info)"/> RR</span>
                    <input ref={el => refs.current.rr = el} className={`v-input ${vitals.rr ? 'filled' : ''}`} value={vitals.rr}
                      onChange={e => setV({...vitals, rr:e.target.value.replace(/\D/g,'').slice(0,2)})} onKeyDown={onEnter(7)} placeholder="—"/>
                    <span className="v-unit">/min</span>
                    <span className="v-range">12 – 20</span>
                  </div>
                </div>
                {/* Right */}
                <div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="thermometer" size={14} color="var(--warn)"/> Temperature</span>
                    <input ref={el => refs.current.temp = el} className={`v-input ${vitals.temp ? 'filled' : ''}`} value={vitals.temp}
                      onChange={e => setV({...vitals, temp:e.target.value.replace(/[^\d.]/g,'').slice(0,4)})} onKeyDown={onEnter(3)} placeholder="—"/>
                    <span className="v-unit">°C</span>
                    <span className="v-range">36.0 – 37.5</span>
                    {vitals.temp && parseFloat(vitals.temp) >= 37.5 && <span className="v-status warn">FEVER</span>}
                  </div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="drop" size={14} color="var(--info)"/> SpO₂</span>
                    <input ref={el => refs.current.spo2 = el} className={`v-input ${vitals.spo2 ? 'filled' : ''}`} value={vitals.spo2}
                      onChange={e => setV({...vitals, spo2:e.target.value.replace(/\D/g,'').slice(0,3)})} onKeyDown={onEnter(4)} placeholder="—"/>
                    <span className="v-unit">%</span>
                    <span className="v-range">95 – 100</span>
                  </div>
                  <div className="vitals-row">
                    <span className="label"><Icon name="scale" size={14}/> Weight</span>
                    <input ref={el => refs.current.wt = el} className={`v-input ${vitals.wt ? 'filled' : ''}`} value={vitals.wt}
                      onChange={e => setV({...vitals, wt:e.target.value.replace(/[^\d.]/g,'').slice(0,5)})} onKeyDown={onEnter(5)} placeholder="—"/>
                    <span className="v-unit">kg</span>
                    <span className="v-range">—</span>
                  </div>
                  <div className="vitals-row">
                    <span className="label">Height</span>
                    <input ref={el => refs.current.ht = el} className={`v-input ${vitals.ht ? 'filled' : ''}`} value={vitals.ht}
                      onChange={e => setV({...vitals, ht:e.target.value.replace(/\D/g,'').slice(0,3)})} onKeyDown={onEnter(6)} placeholder="—"/>
                    <span className="v-unit">cm</span>
                    <span className="v-range">—</span>
                  </div>
                </div>
              </div>
              <div className="divider"/>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
                <div className="field"><span className="field-label">CC · อาการสำคัญ</span>
                  <textarea className="input" rows={2} placeholder="พิมพ์อาการ หรือใช้ macro F2"
                    defaultValue={currentPatient?.cc || ''}/></div>
                <div className="field"><span className="field-label">HPI · ประวัติ</span>
                  <textarea className="input" rows={2} placeholder="ระยะเวลา · อาการร่วม · การรักษามาก่อน"/></div>
              </div>
            </div>
          </div>

          {/* STI risk — with freehand */}
          <div className="card">
            <div className="card-header">
              <div><h3>STI risk · ประเมินความเสี่ยง</h3><div className="sub">5 คำถามมาตรฐาน + บันทึกอิสระ</div></div>
              <span className={`chip ${riskColor}`}>{riskLabel} · {riskCount}/5</span>
            </div>
            <div className="card-body">
              {[
                ['partners', '> 1 partner past 3 months · มากกว่า 1 คู่ใน 3 เดือน'],
                ['condom', 'Inconsistent condom use · ไม่ใช้ถุงยางสม่ำเสมอ'],
                ['ivdu', 'IVDU history · เคยใช้สารเสพติดฉีด'],
                ['sexwork', 'Sex work involvement · เกี่ยวข้องการค้าประเวณี'],
                ['prior', 'Prior STI · เคยติด STI'],
              ].map(([k, label]) => (
                <label key={k} style={{display:'flex', alignItems:'center', gap:10, padding:'10px 0', borderBottom:'1px solid var(--line)', cursor:'pointer'}}>
                  <input type="checkbox" checked={stiRisk[k]} onChange={() => setSTI({...stiRisk, [k]:!stiRisk[k]})}
                    style={{width:18, height:18, accentColor:'var(--teal-600)'}}/>
                  <span style={{fontSize:13, flex:1}}>{label}</span>
                </label>
              ))}
              <div style={{marginTop:14}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6}}>
                  <span className="field-label" style={{margin:0}}><Icon name="pencil" size={11}/> Free-hand · บันทึกเพิ่ม</span>
                  <span style={{fontSize:10, color:'var(--ink-faint)'}}>{stiNote.length}/500</span>
                </div>
                <textarea className="input" rows={4} placeholder="คู่นอนต่างชาติ, ดื่มแอลกอฮอล์ก่อน, เคย screen 6 เดือนก่อน — neg, ฯลฯ"
                  value={stiNote} onChange={e => setStiNote(e.target.value.slice(0,500))}/>
              </div>
            </div>
          </div>

          {/* Allergies + actions */}
          <div style={{display:'flex', flexDirection:'column', gap:14}}>
            <div className="card" style={{borderColor:'oklch(80% 0.14 25)'}}>
              <div className="card-header" style={{background:'var(--warn-tint)', borderBottom:'1px solid oklch(85% 0.10 25)'}}>
                <div>
                  <h3 style={{color:'var(--warn)'}}><Icon name="alertTriangle" size={16} style={{marginRight:6, marginBottom:-2}}/>Allergy · แพ้ยา</h3>
                  <div className="sub">Confirm at every triage · ยืนยันทุกครั้ง</div>
                </div>
              </div>
              <div className="card-body" style={{display:'flex', flexDirection:'column', gap:8}}>
                {(currentPatient?.allergies || []).map(a => (
                  <div key={a} style={{display:'flex', gap:8, alignItems:'center', padding:10, background:'var(--warn-tint)', border:'1px solid oklch(85% 0.10 25)', borderRadius:8}}>
                    <Icon name="alertTriangle" size={16} color="var(--warn)"/>
                    <span style={{flex:1, fontSize:13, fontWeight:600}}>{a}</span>
                    <span className="chip warn" style={{fontSize:10}}>severe</span>
                  </div>
                ))}
                <button className="btn sm ghost" style={{justifyContent:'center'}}><Icon name="plus" size={14}/> เพิ่มประวัติแพ้ยา</button>
              </div>
            </div>

            <div className="card">
              <div className="card-header"><h3>Underlying · โรคประจำตัว</h3></div>
              <div className="card-body" style={{display:'flex', flexWrap:'wrap', gap:6}}>
                {['DM','HT','CKD','HIV','Hep B','Hep C','TB','none'].map(d => (
                  <label key={d} className="chip" style={{cursor:'pointer'}}>
                    <input type="checkbox" style={{accentColor:'var(--teal-600)', marginRight:4}}/>{d}
                  </label>
                ))}
              </div>
            </div>

            <button className="btn primary lg" style={{width:'100%'}}
              onClick={() => { advancePatient(currentPatient.id); pushToast('ส่งต่อแพทย์ · Doctor', 'ok'); }}>
              <Icon name="arrowRight" size={16}/> ส่งต่อแพทย์ · Send to Doctor
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ============ 3. DOCTOR (variation A — sidebar dossier) ============
function DoctorScreen() {
  const { currentPatient, anonymous, advancePatient, pushToast } = useHIS();
  const [icd, setIcd] = uS([{ code:'A56.0', name:'Chlamydial infection, lower genitourinary tract' }]);
  const [orders, setOrders] = uS([]);
  const [rx, setRx] = uS([
    { code:'AZI500', name:'Azithromycin 500mg', dose:'1g PO single dose', shape:'tab-shape' },
    { code:'DOX100', name:'Doxycycline 100mg', dose:'100mg PO BID × 7d', shape:'cap' },
  ]);
  const [adviceMacros, setAM] = uS(['/safe-sex','/condoms','/return-7d']);
  const [tab, setTab] = uS('soap');

  return (
    <>
      <PatientBanner patient={currentPatient}/>
      <div className="content scroll-y">
        <div style={{display:'grid', gridTemplateColumns:'280px 1fr 360px', gap:14, height:'calc(100vh - 150px)'}}>
          {/* LEFT: dossier */}
          <div className="card scroll-y" style={{display:'flex', flexDirection:'column'}}>
            <div className="card-header"><h3>Patient dossier</h3></div>
            <div className="card-body" style={{display:'flex', flexDirection:'column', gap:12}}>
              <div>
                <div className="field-label">V/S (nurse)</div>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginTop:6}}>
                  <div style={{padding:'6px 10px', background:'var(--surface-2)', borderRadius:6}}>
                    <div style={{fontSize:10, color:'var(--ink-faint)'}}>BP</div>
                    <div className="num" style={{fontSize:14, fontWeight:600}}>{currentPatient?.vitals?.bp || '—'}</div>
                  </div>
                  <div style={{padding:'6px 10px', background:'var(--surface-2)', borderRadius:6}}>
                    <div style={{fontSize:10, color:'var(--ink-faint)'}}>HR</div>
                    <div className="num" style={{fontSize:14, fontWeight:600}}>{currentPatient?.vitals?.hr || '—'}</div>
                  </div>
                  <div style={{padding:'6px 10px', background:'var(--surface-2)', borderRadius:6}}>
                    <div style={{fontSize:10, color:'var(--ink-faint)'}}>Temp</div>
                    <div className="num" style={{fontSize:14, fontWeight:600}}>{currentPatient?.vitals?.temp || '—'}°</div>
                  </div>
                  <div style={{padding:'6px 10px', background:'var(--surface-2)', borderRadius:6}}>
                    <div style={{fontSize:10, color:'var(--ink-faint)'}}>SpO₂</div>
                    <div className="num" style={{fontSize:14, fontWeight:600}}>{currentPatient?.vitals?.spo2 || '—'}%</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="field-label">CC</div>
                <div style={{padding:10, background:'var(--surface-2)', borderRadius:8, fontSize:12, marginTop:6}}>{currentPatient?.cc || '—'}</div>
              </div>
              <div>
                <div className="field-label">STI risk · {currentPatient?.riskScore || 0}/5</div>
                <div style={{padding:10, background:'var(--pink-50)', borderRadius:8, marginTop:6}}>
                  <div style={{fontSize:18, fontWeight:700, color:'var(--warn)'}}>{currentPatient?.risk}</div>
                </div>
              </div>
              <div>
                <div className="field-label">Allergies</div>
                <div style={{display:'flex', flexDirection:'column', gap:4, marginTop:6}}>
                  {(currentPatient?.allergies || []).map(a => (
                    <div key={a} className="chip warn" style={{fontSize:11, justifyContent:'flex-start'}}>
                      <Icon name="alertTriangle" size={11}/>{a}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="field-label">Last visit</div>
                <div style={{fontSize:12, padding:8, background:'var(--surface-2)', borderRadius:6, marginTop:6}}>
                  04 พ.ย. 2568 · Dx N76.0 · Tx Metronidazole × 7d. Resolved.
                </div>
              </div>
            </div>
          </div>

          {/* CENTER: SOAP + Dx + Orders */}
          <div className="card" style={{display:'flex', flexDirection:'column', minHeight:0}}>
            <div className="card-header" style={{paddingBottom:0, border:'none'}}>
              <div className="tabs">
                <div className={`tab ${tab==='soap'?'active':''}`} onClick={() => setTab('soap')}><Icon name="edit" size={14}/> SOAP note</div>
                <div className={`tab ${tab==='exam'?'active':''}`} onClick={() => setTab('exam')}><Icon name="stethoscope" size={14}/> Exam</div>
                <div className={`tab ${tab==='dx'?'active':''}`} onClick={() => setTab('dx')}><Icon name="brain" size={14}/> Diagnosis <span className="badge">{icd.length}</span></div>
                <div className={`tab ${tab==='orders'?'active':''}`} onClick={() => setTab('orders')}><Icon name="flask" size={14}/> Lab orders</div>
                <div className={`tab ${tab==='rx'?'active':''}`} onClick={() => setTab('rx')}><Icon name="pill" size={14}/> Prescription <span className="badge">{rx.length}</span></div>
              </div>
            </div>
            <div className="card-body scroll-y" style={{flex:1, overflow:'auto'}}>
              {tab === 'soap' && (
                <div style={{display:'flex', flexDirection:'column', gap:14}}>
                  <div className="field"><span className="field-label">S — Subjective</span>
                    <textarea className="input" rows={3} defaultValue={`ผู้ป่วยหญิง 24 ปี มาด้วยอาการ ${currentPatient?.cc}\nมีคู่นอนหลายคน ใช้ถุงยางไม่สม่ำเสมอ`}/></div>
                  <div className="field"><span className="field-label">O — Objective</span>
                    <textarea className="input" rows={3} defaultValue={`V/S: ${currentPatient?.vitals?.bp}, HR ${currentPatient?.vitals?.hr}, T ${currentPatient?.vitals?.temp}°C\nGen: AAW · NAD\nPV: yellowish discharge, cervical motion tenderness`}/></div>
                  <div className="field"><span className="field-label">A — Assessment</span>
                    <textarea className="input" rows={2} defaultValue="Cervicitis · likely chlamydial · pending NAAT"/></div>
                  <div className="field"><span className="field-label">P — Plan</span>
                    <textarea className="input" rows={3} defaultValue="1. NAAT for GC/CT (cervical swab)\n2. VDRL, anti-HIV\n3. Empirical Tx: Azithromycin 1g + Doxycycline\n4. Partner notification\n5. Return 7 วัน"/></div>
                  <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
                    <span className="field-label" style={{width:'100%'}}>Macros · F2</span>
                    {['/safe-sex','/condoms','/return-7d','/partner-tx','/abstain','/follow-vdrl','/contact-tracing'].map(m => (
                      <span key={m} className="chip mono" style={{cursor:'pointer'}}>{m}</span>
                    ))}
                  </div>
                </div>
              )}
              {tab === 'dx' && (
                <div style={{display:'flex', flexDirection:'column', gap:12}}>
                  <Autocomplete items={ICD10}
                    getLabel={i => i.name} getCode={i => i.code} getHint={i => i.th}
                    placeholder="ค้นหา ICD-10 · พิมพ์โค้ดหรือชื่อโรค (TH/EN)"
                    onPick={d => { setIcd([...icd, d]); pushToast(`+ ${d.code} ${d.name}`, 'ok'); }}/>
                  <div>
                    <div className="field-label" style={{marginBottom:8}}>Selected · {icd.length} diagnosis</div>
                    <div style={{display:'flex', flexDirection:'column', gap:8}}>
                      {icd.map((d, i) => (
                        <div key={d.code} style={{display:'flex', gap:10, alignItems:'center', padding:12, background:i===0?'var(--pink-50)':'var(--surface-2)', border:`1px solid ${i===0?'var(--pink-200)':'var(--line)'}`, borderRadius:10}}>
                          <span className="chip" style={{background:'var(--pink-500)', color:'white', border:'none', fontWeight:700}}>{d.code}</span>
                          <div style={{flex:1}}>
                            <div style={{fontSize:13, fontWeight:600}}>{d.name}</div>
                            <div style={{fontSize:11, color:'var(--ink-faint)'}}>{d.th || ''}</div>
                          </div>
                          {i === 0 && <span className="chip teal" style={{fontSize:10}}>Primary</span>}
                          <button className="icon-btn" style={{width:28, height:28}} onClick={() => setIcd(icd.filter(x => x.code !== d.code))}>
                            <Icon name="x" size={14}/>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {tab === 'orders' && (
                <div style={{display:'flex', flexDirection:'column', gap:12}}>
                  <div className="field-label">Lab panels</div>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
                    {[
                      {name:'NAAT GC/CT', specimen:'Cervical swab', th:'หนองในและคลามัยเดีย', icon:'flask'},
                      {name:'VDRL/RPR', specimen:'Serum 3 mL', th:'ซิฟิลิส', icon:'drop'},
                      {name:'Anti-HIV (4th gen)', specimen:'Serum 3 mL', th:'HIV', icon:'drop'},
                      {name:'HBsAg / Anti-HCV', specimen:'Serum 3 mL', th:'ไวรัสตับอักเสบ', icon:'drop'},
                      {name:'Wet mount', specimen:'Vaginal smear', th:'หาเชื้อในช่องคลอด', icon:'microscope'},
                      {name:'Pap smear', specimen:'Cervical brush', th:'ตรวจมะเร็งปากมดลูก', icon:'microscope'},
                    ].map(o => {
                      const sel = orders.includes(o.name);
                      return (
                        <div key={o.name} onClick={() => setOrders(sel ? orders.filter(x=>x!==o.name) : [...orders, o.name])}
                          style={{padding:12, border:`1.5px solid ${sel?'var(--teal-500)':'var(--line)'}`, background:sel?'var(--teal-50)':'var(--surface)', borderRadius:10, cursor:'pointer', display:'flex', gap:10, alignItems:'flex-start'}}>
                          <Icon name={o.icon} size={18} color={sel?'var(--teal-600)':'var(--ink-faint)'}/>
                          <div style={{flex:1}}>
                            <div style={{fontSize:13, fontWeight:600}}>{o.name}</div>
                            <div style={{fontSize:11, color:'var(--ink-faint)'}}>{o.th} · {o.specimen}</div>
                          </div>
                          {sel && <Icon name="check" size={16} color="var(--teal-600)"/>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {tab === 'rx' && (
                <div style={{display:'flex', flexDirection:'column', gap:12}}>
                  <Autocomplete items={DRUGS}
                    getLabel={d => d.name} getCode={d => d.code} getHint={d => `${d.dose} · ${d.th}`}
                    placeholder="ค้นหายา · พิมพ์ชื่อหรือโค้ด"
                    onPick={d => {
                      if (currentPatient?.allergies?.some(a => d.name.toLowerCase().includes(a.toLowerCase()))) {
                        pushToast(`⚠ ผู้ป่วยแพ้ ${d.name} — ตรวจสอบที่ Pharmacy`, 'warn');
                      }
                      setRx([...rx, d]);
                    }}/>
                  <div className="field-label">Current prescription</div>
                  {rx.map((d, i) => (
                    <div key={i} style={{display:'flex', gap:12, alignItems:'center', padding:12, background:'var(--surface-2)', borderRadius:10, border:'1px solid var(--line)'}}>
                      <div className={`med-img ${d.shape || 'tab-shape'}`}/>
                      <div style={{flex:1}}>
                        <div style={{fontSize:14, fontWeight:600}}>{d.name}</div>
                        <div style={{fontSize:12, color:'var(--ink-soft)'}}>{d.dose}</div>
                      </div>
                      <span className="chip mono" style={{fontSize:10}}>{d.code}</span>
                      <button className="icon-btn" style={{width:30, height:30}} onClick={() => setRx(rx.filter((_,j)=>j!==i))}>
                        <Icon name="x" size={14}/>
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'exam' && (
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
                  <div className="body-chart" style={{height:340}}>BODY CHART · click to annotate</div>
                  <div style={{display:'flex', flexDirection:'column', gap:10}}>
                    <div className="field"><span className="field-label">Pelvic exam</span>
                      <textarea className="input" rows={3} placeholder="External: ... / Speculum: ... / Bimanual: ..."/></div>
                    <div className="field"><span className="field-label">External genital</span>
                      <textarea className="input" rows={2} placeholder="Lesions, ulcers, discharge..."/></div>
                    <div className="field"><span className="field-label">LN / Skin</span>
                      <textarea className="input" rows={2}/></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: actions + advice */}
          <div style={{display:'flex', flexDirection:'column', gap:14, minHeight:0}}>
            <div className="card">
              <div className="card-header"><h3>Patient counseling · macros</h3></div>
              <div className="card-body">
                <div style={{display:'flex', flexWrap:'wrap', gap:6, marginBottom:10}}>
                  {adviceMacros.map(m => <span key={m} className="chip teal mono" style={{fontSize:11}}>{m}</span>)}
                </div>
                <textarea className="input" rows={4} placeholder="Counseling note · พิมพ์หรือคลิก macro" defaultValue="Use condom every time. Notify partner for testing. Return in 7 days for results."/>
              </div>
            </div>
            <div className="card" style={{flex:1, display:'flex', flexDirection:'column'}}>
              <div className="card-header"><h3>Encounter summary</h3></div>
              <div className="card-body" style={{flex:1}}>
                <div style={{display:'flex', flexDirection:'column', gap:8}}>
                  <div style={{display:'flex', justifyContent:'space-between', fontSize:12}}><span style={{color:'var(--ink-faint)'}}>Diagnosis</span><span>{icd.length} item</span></div>
                  <div style={{display:'flex', justifyContent:'space-between', fontSize:12}}><span style={{color:'var(--ink-faint)'}}>Lab orders</span><span>{orders.length} panels</span></div>
                  <div style={{display:'flex', justifyContent:'space-between', fontSize:12}}><span style={{color:'var(--ink-faint)'}}>Prescription</span><span>{rx.length} drugs</span></div>
                  <div style={{display:'flex', justifyContent:'space-between', fontSize:12}}><span style={{color:'var(--ink-faint)'}}>Follow-up</span><span>7 วัน</span></div>
                </div>
              </div>
              <div style={{padding:14, borderTop:'1px solid var(--line)', display:'flex', flexDirection:'column', gap:8}}>
                <button className="btn" style={{width:'100%'}}>บันทึกร่าง · Save draft</button>
                <button className="btn primary" style={{width:'100%'}}
                  onClick={() => { advancePatient(currentPatient.id); pushToast('ส่งต่อห้อง Lab', 'ok'); }}>
                  <Icon name="check" size={16}/> ปิด encounter · ส่งต่อ Lab
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ============ 4. PHARMACY (with hard-stop allergy modal) ============
function PharmacyScreen() {
  const { patients, currentPatient, setModal, pushToast, advancePatient, anonymous, setCurrentPatientId } = useHIS();
  const queue = patients.filter(p => p.stage === 'Pharmacy');
  const [selected, setSel] = uS(queue[0]?.id || patients.find(p=>p.allergies?.length>0)?.id);
  const sel = patients.find(p => p.id === selected) || queue[0];
  const [rx, setRx] = uS([
    { id:1, code:'AZI500', name:'Azithromycin 500mg', dose:'1g PO single dose', shape:'tab-shape', counseled:false, dispensed:false },
    { id:2, code:'BPN24',  name:'Benzathine Penicillin G 2.4MU', dose:'2.4MU IM × 1', shape:'inj', counseled:false, dispensed:false, conflict:true },
  ]);

  const checkAllergy = (drug) => {
    const conflict = sel?.allergies?.some(a => drug.name.toLowerCase().includes(a.toLowerCase()));
    if (conflict || drug.conflict) {
      setModal({
        kind: 'warn', dismissable: false,
        content: (
          <>
            <div className="modal-header">
              <div className="icon-bubble"><Icon name="alertTriangle" size={26}/></div>
              <div>
                <h2>หยุด — ผู้ป่วยแพ้ยานี้</h2>
                <div style={{fontSize:13, color:'var(--ink-faint)', marginTop:4}}>HARD STOP · Drug allergy detected</div>
              </div>
            </div>
            <div className="modal-body">
              <div style={{display:'flex', gap:12, padding:14, background:'var(--warn-tint)', border:'1px solid oklch(85% 0.10 25)', borderRadius:10, marginBottom:12}}>
                <div className="med-img inj"/>
                <div>
                  <div style={{fontWeight:700}}>{drug.name}</div>
                  <div style={{fontSize:12, color:'var(--ink-faint)'}}>{drug.dose}</div>
                </div>
              </div>
              <div style={{fontSize:14}}>ผู้ป่วย <strong>{displayName(sel, anonymous)}</strong> มีประวัติแพ้:</div>
              <div style={{display:'flex', gap:6, marginTop:8, flexWrap:'wrap'}}>
                {sel.allergies.map(a => <span key={a} className="chip warn">{a}</span>)}
              </div>
              <div style={{marginTop:14, padding:12, background:'var(--surface-2)', borderRadius:8, fontSize:13}}>
                <strong>คำแนะนำ:</strong> ติดต่อแพทย์เพื่อเปลี่ยนยา · แนะนำ Doxycycline 100mg PO BID × 14d แทน
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn" onClick={() => setModal(null)}>ติดต่อแพทย์</button>
              <button className="btn danger" onClick={() => { setRx(rx.filter(r => r.id !== drug.id)); setModal(null); pushToast('ยกเลิกยานี้แล้ว · กำลังแจ้งแพทย์', 'warn'); }}>
                <Icon name="x" size={14}/> ยกเลิกยานี้ · Cancel order
              </button>
            </div>
          </>
        )
      });
      return false;
    }
    return true;
  };

  return (
    <div className="content scroll-y">
      <div style={{display:'grid', gridTemplateColumns:'320px 1fr 360px', gap:14, height:'calc(100vh - 86px)'}}>
        {/* Queue */}
        <div className="card" style={{display:'flex', flexDirection:'column', minHeight:0}}>
          <div className="card-header"><div><h3>Rx Queue</h3><div className="sub">{queue.length} ผู้ป่วยรอจ่ายยา</div></div></div>
          <div className="card-body scroll-y" style={{flex:1, padding:8, display:'flex', flexDirection:'column', gap:6}}>
            {queue.map(p => (
              <div key={p.id} onClick={() => setSel(p.id)}
                style={{padding:12, background:sel?.id===p.id?'var(--teal-50)':'var(--surface-2)', borderRadius:10, border:`1px solid ${sel?.id===p.id?'var(--teal-300)':'var(--line)'}`, cursor:'pointer'}}>
                <div style={{display:'flex', gap:8, alignItems:'center'}}>
                  <div className="avatar" style={{width:30, height:30, fontSize:11}}>{p.q}</div>
                  <div style={{flex:1, minWidth:0}}>
                    <div style={{fontSize:13, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{displayName(p, anonymous)}</div>
                    <div style={{fontSize:11, color:'var(--ink-faint)'}}>HN {displayHN(p, anonymous)}</div>
                  </div>
                  {p.allergies?.length > 0 && <Icon name="alertTriangle" size={14} color="var(--warn)"/>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dispensing */}
        <div className="card" style={{display:'flex', flexDirection:'column', minHeight:0}}>
          <div className="card-header">
            <div><h3>Dispensing · {displayName(sel, anonymous)}</h3><div className="sub">HN {displayHN(sel, anonymous)} · Visit {sel?.visit}</div></div>
            {sel?.allergies?.length > 0 && (
              <div className="allergy-alert"><Icon name="alertTriangle" size={14}/>แพ้ยา: {sel.allergies.join(', ')}</div>
            )}
          </div>
          <div className="card-body scroll-y" style={{flex:1, overflow:'auto', display:'flex', flexDirection:'column', gap:10}}>
            {rx.map(d => (
              <div key={d.id} style={{display:'flex', gap:14, padding:14, background:d.dispensed?'var(--ok-soft)':'var(--surface-2)', border:`1px solid ${d.conflict?'oklch(85% 0.10 25)':'var(--line)'}`, borderRadius:12}}>
                <div className={`med-img ${d.shape}`} style={{width:64, height:64}}/>
                <div style={{flex:1}}>
                  <div style={{display:'flex', justifyContent:'space-between'}}>
                    <div>
                      <div style={{fontSize:15, fontWeight:600}}>{d.name}</div>
                      <div style={{fontSize:12, color:'var(--ink-soft)'}}>{d.dose}</div>
                    </div>
                    <span className="chip mono" style={{fontSize:10}}>{d.code}</span>
                  </div>
                  {d.conflict && (
                    <div style={{marginTop:8, padding:'6px 10px', background:'var(--warn-tint)', border:'1px solid oklch(85% 0.10 25)', borderRadius:6, fontSize:12, color:'var(--warn)'}}>
                      <Icon name="alertTriangle" size={12} style={{marginRight:4, marginBottom:-1}}/>
                      เตือน: ผู้ป่วยแพ้ Penicillin
                    </div>
                  )}
                  <div style={{display:'flex', gap:8, marginTop:10}}>
                    <button className="btn sm" onClick={() => setRx(rx.map(r => r.id === d.id ? {...r, counseled:!r.counseled} : r))}>
                      <Icon name={d.counseled ? 'check' : 'edit'} size={12}/>
                      {d.counseled ? 'ให้คำแนะนำแล้ว' : 'ให้คำแนะนำการใช้'}
                    </button>
                    <button className={`btn sm ${d.dispensed?'':'primary'}`} disabled={d.dispensed}
                      onClick={() => { if (checkAllergy(d)) { setRx(rx.map(r => r.id === d.id ? {...r, dispensed:true} : r)); pushToast(`จ่าย ${d.name} แล้ว`, 'ok'); } }}>
                      <Icon name={d.dispensed ? 'check' : 'pill'} size={12}/>
                      {d.dispensed ? 'จ่ายแล้ว' : 'จ่ายยา'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {rx.length === 0 && <div className="empty-state">ไม่มีรายการยาในขณะนี้</div>}
          </div>
        </div>

        {/* Counseling */}
        <div className="card" style={{display:'flex', flexDirection:'column'}}>
          <div className="card-header"><h3>Counseling note</h3></div>
          <div className="card-body" style={{flex:1, display:'flex', flexDirection:'column', gap:10}}>
            <div className="field-label">Quick templates · ใช้ macro</div>
            <div style={{display:'flex', flexWrap:'wrap', gap:6}}>
              {['/take-with-food','/avoid-alcohol','/full-course','/return-if-rash','/safe-sex'].map(m => (
                <span key={m} className="chip teal mono" style={{cursor:'pointer', fontSize:11}}>{m}</span>
              ))}
            </div>
            <textarea className="input" rows={6} placeholder="ให้คำแนะนำ..." defaultValue="• กินยาต่อเนื่องจนหมด แม้อาการดีขึ้น&#10;• งดแอลกอฮอล์ระหว่างกินยา&#10;• ใช้ถุงยางทุกครั้งจนกว่าจะตรวจซ้ำ"/>
            <button className="btn primary" style={{marginTop:'auto'}}
              onClick={() => { advancePatient(sel.id); pushToast(`${displayName(sel, anonymous)} → Cashier`, 'ok'); }}>
              <Icon name="arrowRight" size={14}/> เสร็จสิ้น · ส่งการเงิน
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ 5. LAB ============
function LabScreen() {
  const { patients, anonymous, advancePatient, pushToast } = useHIS();
  const queue = patients.filter(p => p.stage === 'Lab');
  const [selId, setSelId] = uS(queue[0]?.id);
  const sel = patients.find(p => p.id === selId) || queue[0];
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
      const egfr = Math.round(142 * Math.pow(Math.min(cr/k, 1), a) * Math.pow(Math.max(cr/k, 1), -1.200) * Math.pow(0.9938, age) * f);
      if (!isNaN(egfr)) setResults(r => ({...r, eGFR: String(egfr)}));
    }
  }, [results.Cr]);

  return (
    <div className="content scroll-y">
      <div style={{display:'grid', gridTemplateColumns:'300px 1fr 320px', gap:14, height:'calc(100vh - 86px)'}}>
        <div className="card" style={{display:'flex', flexDirection:'column'}}>
          <div className="card-header"><h3>Pending lab</h3><span className="chip">{queue.length}</span></div>
          <div className="card-body" style={{flex:1, display:'flex', flexDirection:'column', gap:6, padding:8}}>
            {queue.map(p => (
              <div key={p.id} onClick={() => setSelId(p.id)}
                style={{padding:10, background:sel?.id===p.id?'var(--teal-50)':'var(--surface-2)', borderRadius:8, border:`1px solid ${sel?.id===p.id?'var(--teal-300)':'var(--line)'}`, cursor:'pointer'}}>
                <div style={{display:'flex', alignItems:'center', gap:8}}>
                  <Icon name="flask" size={16} color="var(--teal-600)"/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13, fontWeight:600}}>{displayName(p, anonymous)}</div>
                    <div style={{fontSize:11, color:'var(--ink-faint)'}}>HN {displayHN(p, anonymous)}</div>
                  </div>
                  <span className="chip mono" style={{fontSize:10}}>{p.q}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{display:'flex', flexDirection:'column'}}>
          <div className="card-header">
            <div><h3>Result entry · {displayName(sel, anonymous)}</h3><div className="sub">Visit {sel?.visit} · {sel?.cc}</div></div>
            <div style={{display:'flex', gap:8}}>
              <button className="btn sm"><Icon name="filter" size={12}/> Date filter</button>
              <button className="btn sm"><Icon name="printer" size={12}/> Print</button>
            </div>
          </div>
          <div className="card-body scroll-y" style={{flex:1, overflow:'auto', display:'flex', flexDirection:'column', gap:14}}>
            {[
              { panel: 'NAAT — Cervical swab', items: ['GC NAAT','CT NAAT'], spec:'Specimen: cervical swab · received 09:42' },
              { panel: 'Serology', items: ['VDRL','TPHA','Anti-HIV','HBsAg'], spec:'Specimen: serum 5 mL · received 09:48' },
              { panel: 'Microscopy', items: ['Wet mount','pH'], spec:'Specimen: vaginal smear · received 09:42' },
              { panel: 'Renal — eGFR auto-calc', items: ['Cr','eGFR'], spec:'Cr in mg/dL · eGFR auto-calculated (CKD-EPI 2021)' },
            ].map(panel => (
              <div key={panel.panel} className="card" style={{boxShadow:'none', background:'var(--surface-2)'}}>
                <div className="card-header" style={{padding:'10px 14px'}}>
                  <div><h3 style={{fontSize:13}}>{panel.panel}</h3><div className="sub">{panel.spec}</div></div>
                </div>
                <div className="card-body" style={{padding:'10px 14px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
                  {panel.items.map(item => (
                    <div key={item} style={{display:'flex', alignItems:'center', gap:8}}>
                      <span style={{flex:1, fontSize:12}}>{item}</span>
                      <input className="input" style={{width:140, fontFamily:'IBM Plex Mono', textAlign:'right'}}
                        value={results[item] || ''} placeholder={item==='eGFR' ? 'auto' : '—'}
                        readOnly={item === 'eGFR'}
                        onChange={e => setResults({...results, [item]: e.target.value})}/>
                      {item === 'eGFR' && results.eGFR && (
                        <span className={`chip ${parseInt(results.eGFR)<60?'warn':'ok'}`} style={{fontSize:10}}>
                          {parseInt(results.eGFR)<60?'CKD':'normal'}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{display:'flex', flexDirection:'column'}}>
          <div className="card-header"><h3>Workflow</h3></div>
          <div className="card-body" style={{flex:1, display:'flex', flexDirection:'column', gap:10}}>
            {[
              {label:'Specimen received', done:true, time:'09:42'},
              {label:'Centrifugation', done:true, time:'09:50'},
              {label:'Run NAAT', done:true, time:'10:08'},
              {label:'QC validation', done:false, time:'pending'},
              {label:'Verified by lab tech', done:false, time:'—'},
              {label:'Released to doctor', done:false, time:'—'},
            ].map((s, i) => (
              <div key={i} style={{display:'flex', gap:10, alignItems:'center'}}>
                <div style={{width:24, height:24, borderRadius:'50%', background:s.done?'var(--ok)':'var(--surface-sunken)', color:s.done?'white':'var(--ink-faint)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                  {s.done ? <Icon name="check" size={12}/> : i+1}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12, fontWeight:s.done?500:600}}>{s.label}</div>
                  <div style={{fontSize:10, color:'var(--ink-faint)', fontFamily:'IBM Plex Mono'}}>{s.time}</div>
                </div>
              </div>
            ))}
            <div style={{flex:1}}/>
            <button className="btn primary" onClick={() => { advancePatient(sel.id); pushToast('ผลแลปส่งกลับให้แพทย์', 'ok'); }}>
              <Icon name="check" size={14}/> Verify + Release
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ 6. CASHIER ============
function CashierScreen() {
  const { patients, anonymous, advancePatient, pushToast } = useHIS();
  const queue = patients.filter(p => p.stage === 'Cashier');
  const [selId, setSelId] = uS(queue[0]?.id);
  const sel = patients.find(p => p.id === selId) || queue[0];
  const [paid, setPaid] = uS(false);

  const items = [
    { type:'service', name:'OPD consultation · STI clinic', th:'ค่าตรวจ OPD', amount: 150 },
    { type:'service', name:'Pelvic examination', th:'ค่าตรวจภายใน', amount: 80 },
    { type:'lab',     name:'NAAT GC/CT', th:'หนองใน + คลามัยเดีย', amount: 800 },
    { type:'lab',     name:'VDRL + TPHA', th:'ซิฟิลิส', amount: 220 },
    { type:'lab',     name:'Anti-HIV (4th gen)', th:'HIV', amount: 280 },
    { type:'med',     name:'Azithromycin 500mg × 2', th:'อะซิโทรมัยซิน', amount: 60 },
    { type:'med',     name:'Doxycycline 100mg × 14', th:'ด็อกซีซัยคลีน', amount: 70 },
  ];
  const grouped = { service: items.filter(i=>i.type==='service'), lab: items.filter(i=>i.type==='lab'), med: items.filter(i=>i.type==='med') };
  const total = items.reduce((s,i) => s + i.amount, 0);
  const covered = sel?.scheme?.includes('UC') ? Math.round(total * 0.92) : 0;
  const due = total - covered;

  return (
    <div className="content scroll-y">
      <div style={{display:'grid', gridTemplateColumns:'320px 1.4fr 1fr', gap:14, height:'calc(100vh - 86px)'}}>
        <div className="card" style={{display:'flex', flexDirection:'column'}}>
          <div className="card-header"><h3>Cashier queue</h3><span className="chip">{queue.length}</span></div>
          <div className="card-body" style={{flex:1, padding:8, display:'flex', flexDirection:'column', gap:6}}>
            {queue.map(p => (
              <div key={p.id} onClick={() => { setSelId(p.id); setPaid(false); }}
                style={{padding:12, background:sel?.id===p.id?'var(--teal-50)':'var(--surface-2)', borderRadius:10, border:`1px solid ${sel?.id===p.id?'var(--teal-300)':'var(--line)'}`, cursor:'pointer'}}>
                <div style={{display:'flex', alignItems:'center', gap:8}}>
                  <div className="avatar" style={{width:32, height:32, fontSize:11}}>{p.q}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13, fontWeight:600}}>{displayName(p, anonymous)}</div>
                    <div style={{fontSize:11, color:'var(--ink-faint)'}}>{p.scheme}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{display:'flex', flexDirection:'column'}}>
          <div className="card-header">
            <div><h3>Bill · {displayName(sel, anonymous)}</h3><div className="sub">Visit {sel?.visit} · {sel?.scheme}</div></div>
            <button className="btn sm"><Icon name="copy" size={12}/> Duplicate prev</button>
          </div>
          <div className="card-body scroll-y" style={{flex:1, overflow:'auto'}}>
            {[
              { key:'service', title:'Services · ค่าบริการ', items:grouped.service, color:'var(--teal-100)' },
              { key:'lab', title:'Laboratory · ค่าตรวจ', items:grouped.lab, color:'var(--info-soft)' },
              { key:'med', title:'Medications · ค่ายา', items:grouped.med, color:'var(--pink-100)' },
            ].map(group => (
              <div key={group.key} style={{marginBottom:14}}>
                <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'8px 12px', background:group.color, borderRadius:'8px 8px 0 0'}}>
                  <span style={{fontSize:13, fontWeight:600}}>{group.title}</span>
                  <span className="num" style={{fontSize:13, fontWeight:600}}>฿ {group.items.reduce((s,i)=>s+i.amount,0).toLocaleString()}</span>
                </div>
                <table className="tbl" style={{borderRadius:'0 0 8px 8px', overflow:'hidden'}}>
                  <tbody>
                    {group.items.map((it, i) => (
                      <tr key={i} style={{cursor:'default'}}>
                        <td style={{width:'70%'}}>
                          <div style={{fontSize:13}}>{it.name}</div>
                          <div style={{fontSize:11, color:'var(--ink-faint)'}}>{it.th}</div>
                        </td>
                        <td className="num" style={{textAlign:'right', fontWeight:600}}>฿ {it.amount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          <div style={{padding:18, borderTop:'1px solid var(--line)', background:'var(--surface-2)'}}>
            <div style={{display:'flex', justifyContent:'space-between', fontSize:13}}><span>Subtotal</span><span className="num">฿ {total.toLocaleString()}</span></div>
            <div style={{display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--ok)'}}><span>{sel?.scheme} (92%)</span><span className="num">- ฿ {covered.toLocaleString()}</span></div>
            <div className="divider"/>
            <div style={{display:'flex', justifyContent:'space-between', fontSize:18, fontWeight:700}}><span>Patient pays</span><span className="num">฿ {due.toLocaleString()}</span></div>
          </div>
        </div>

        <div className="card" style={{display:'flex', flexDirection:'column'}}>
          <div className="card-header"><h3>Payment</h3></div>
          <div className="card-body" style={{flex:1, display:'flex', flexDirection:'column', gap:14}}>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
              {[
                {k:'cash', l:'เงินสด', icon:'cash'},
                {k:'qr', l:'PromptPay', icon:'qr'},
                {k:'card', l:'บัตร', icon:'idCard'},
                {k:'free', l:'ฟรี (UC)', icon:'shield'},
              ].map(m => (
                <button key={m.k} className="btn" style={{flexDirection:'column', height:64, gap:6}}>
                  <Icon name={m.icon} size={20}/>
                  <span style={{fontSize:11}}>{m.l}</span>
                </button>
              ))}
            </div>
            <div style={{padding:14, background:'linear-gradient(135deg, var(--pink-50), var(--teal-50))', borderRadius:14, textAlign:'center', border:'1px dashed var(--line-strong)'}}>
              <div style={{width:160, height:160, margin:'0 auto', background:'white', border:'1px solid var(--line)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center'}}>
                <Icon name="qr" size={120} color="var(--ink)"/>
              </div>
              <div style={{fontSize:12, color:'var(--ink-faint)', marginTop:8}}>สแกนเพื่อชำระ ฿ {due.toLocaleString()}</div>
            </div>
            <button className="btn primary lg" disabled={paid}
              onClick={() => { setPaid(true); pushToast(`รับชำระ ฿ ${due.toLocaleString()} แล้ว · พิมพ์ใบเสร็จ`, 'ok'); setTimeout(() => advancePatient(sel.id), 800); }}>
              <Icon name={paid?'check':'receipt'} size={16}/> {paid ? 'ชำระแล้ว · ส่งกลับบ้าน' : 'รับชำระ + พิมพ์ใบเสร็จ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ 7. DIRECTOR ============
function DirectorScreen() {
  const { patients } = useHIS();
  const counts = STAGES.map(s => ({ stage: s.k, count: patients.filter(p => p.stage === s.k).length }));
  const totalIn = patients.length;
  const slaOver = patients.filter(p => slaStatus(p.wait) === 'over').length;
  const slaWarn = patients.filter(p => slaStatus(p.wait) === 'warn').length;
  const avgWait = Math.round(patients.reduce((s,p)=>s+p.wait,0) / patients.length / 60);

  // Mock heatmap (24×7)
  const heatVals = [];
  for (let i=0;i<7;i++) for (let j=0;j<14;j++) heatVals.push(Math.random());

  return (
    <div className="content scroll-y">
      <div style={{display:'flex', flexDirection:'column', gap:14}}>
        {/* KPIs */}
        <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:14}}>
          {[
            { l:'Patients in clinic', v: totalIn, sub:'ปัจจุบัน', t:'+12 vs avg', up:true },
            { l:'Avg wait', v: `${avgWait}m`, sub:'นาที/ผู้ป่วย', t:'-2m', up:true },
            { l:'SLA over', v: slaOver, sub:'> 15 นาที', t:'+1', up:false },
            { l:'Today revenue', v:'฿ 48,260', sub:'รายได้', t:'+8.2%', up:true },
            { l:'STI dx today', v: 9, sub:'รายใหม่', t:'+3', up:true },
          ].map((k, i) => (
            <div key={i} className="kpi">
              <div className="kpi-label">{k.l}</div>
              <div className="kpi-value">{k.v}</div>
              <div className={`kpi-trend ${k.up?'up':'down'}`}>
                <Icon name={k.up?'trendingUp':'trendingDown'} size={12}/>
                {k.t} <span style={{color:'var(--ink-faint)', marginLeft:4}}>{k.sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:14}}>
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
                    const stagePts = patients.filter(p => p.stage === s.k);
                    const avg = stagePts.length ? Math.round(stagePts.reduce((sum,p)=>sum+p.wait,0)/stagePts.length/60) : 0;
                    const p95 = Math.max(...stagePts.map(p=>Math.round(p.wait/60)), 0);
                    const ok = Math.round(80 + Math.random()*15);
                    return (
                      <tr key={s.k}>
                        <td><div style={{display:'flex', gap:8, alignItems:'center'}}><Icon name={s.icon} size={16} color="var(--teal-600)"/>{s.en}<span style={{color:'var(--ink-faint)', fontSize:11}}>{s.th}</span></div></td>
                        <td>{stagePts.length}</td>
                        <td className="num">{avg}m</td>
                        <td className="num">{p95}m</td>
                        <td>
                          <div style={{display:'flex', gap:6, alignItems:'center'}}>
                            <div style={{width:80, height:6, background:'var(--surface-sunken)', borderRadius:3, overflow:'hidden'}}>
                              <div style={{width:`${ok}%`, height:'100%', background:ok>85?'var(--ok)':ok>70?'var(--amber)':'var(--warn)'}}/>
                            </div>
                            <span className="num" style={{fontSize:11}}>{ok}%</span>
                          </div>
                        </td>
                        <td><svg width="60" height="20"><polyline points="0,12 10,8 20,15 30,6 40,10 50,4 60,8" stroke="var(--teal-600)" strokeWidth="1.5" fill="none"/></svg></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Disease burden */}
          <div className="card">
            <div className="card-header"><h3>Top STI dx · 30 days</h3></div>
            <div className="card-body" style={{display:'flex', flexDirection:'column', gap:10}}>
              {[
                {code:'A56.0', name:'Chlamydial', th:'คลามัยเดีย', count:42, w:90},
                {code:'A54.0', name:'Gonococcal', th:'หนองในแท้', count:31, w:68},
                {code:'A60.0', name:'Genital herpes', th:'เริม', count:18, w:40},
                {code:'A53.9', name:'Syphilis', th:'ซิฟิลิส', count:14, w:32},
                {code:'A63.0', name:'Anogenital warts', th:'หูดหงอนไก่', count:9, w:21},
                {code:'B20',   name:'HIV', th:'HIV', count:6, w:14},
              ].map(d => (
                <div key={d.code}>
                  <div style={{display:'flex', justifyContent:'space-between', fontSize:12, marginBottom:3}}>
                    <span><strong className="mono" style={{color:'var(--teal-700)'}}>{d.code}</strong> {d.name} <span style={{color:'var(--ink-faint)'}}>· {d.th}</span></span>
                    <span className="num">{d.count}</span>
                  </div>
                  <div style={{height:6, background:'var(--surface-sunken)', borderRadius:3, overflow:'hidden'}}>
                    <div style={{width:`${d.w}%`, height:'100%', background:'linear-gradient(90deg, var(--pink-400), var(--pink-600))'}}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Heatmap + revenue */}
        <div style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:14}}>
          <div className="card">
            <div className="card-header"><h3>Visits heatmap · 14 days × hours</h3></div>
            <div className="card-body">
              <div className="heatmap" style={{gridTemplateColumns:'repeat(14, 1fr)'}}>
                {heatVals.map((v, i) => {
                  const intensity = Math.round(v * 9);
                  return <div key={i} className="heat-cell" style={{background:`oklch(${95-intensity*4}% ${0.02+intensity*0.012} 195)`, color: intensity>5 ? 'white' : 'var(--ink-faint)'}}>{Math.round(v*22)}</div>;
                })}
              </div>
              <div style={{display:'flex', justifyContent:'space-between', marginTop:10, fontSize:11, color:'var(--ink-faint)'}}>
                <span>Less</span>
                <div style={{display:'flex', gap:2}}>
                  {[0,1,2,3,4,5,6,7,8].map(i => <div key={i} style={{width:14, height:10, background:`oklch(${95-i*4}% ${0.02+i*0.012} 195)`, borderRadius:2}}/>)}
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
                    <stop offset="0%" stopColor="var(--teal-400)" stopOpacity="0.4"/>
                    <stop offset="100%" stopColor="var(--teal-400)" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <polyline points="0,120 50,100 100,110 150,80 200,90 250,60 320,40" fill="none" stroke="var(--teal-600)" strokeWidth="2"/>
                <polygon points="0,120 50,100 100,110 150,80 200,90 250,60 320,40 320,180 0,180" fill="url(#rev)"/>
                {[0,50,100,150,200,250,320].map((x,i) => <circle key={i} cx={x} cy={[120,100,110,80,90,60,40][i]} r="3" fill="var(--teal-600)"/>)}
              </svg>
              <div style={{display:'flex', justifyContent:'space-between', fontSize:11, color:'var(--ink-faint)'}}>
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
              <div className="divider"/>
              <div style={{display:'flex', justifyContent:'space-between', fontSize:13}}><span>Week total</span><strong className="num">฿ 312,480</strong></div>
              <div style={{display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--ok)', marginTop:4}}><span>vs last week</span><strong className="num">+12.4%</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ 8. IT ADMIN ============
function ITScreen() {
  return (
    <div className="content scroll-y">
      <div style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:14}}>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:14}}>
          {[
            {l:'API uptime', v:'99.97%', s:'30 days', icon:'shield', ok:true},
            {l:'DB latency p95', v:'42ms', s:'last 1h', icon:'server', ok:true},
            {l:'Active sessions', v:'48', s:'staff online', icon:'users', ok:true},
            {l:'Failed logins', v:'3', s:'last 24h', icon:'shieldLock', ok:true},
            {l:'Storage', v:'68%', s:'2.4 / 3.5 TB', icon:'server', ok:false},
            {l:'Backup', v:'OK', s:'last 02:00', icon:'check', ok:true},
          ].map((k, i) => (
            <div key={i} className="kpi">
              <div style={{display:'flex', alignItems:'center', gap:8}}>
                <div style={{width:32, height:32, borderRadius:8, background: k.ok?'var(--teal-100)':'var(--amber-soft)', color: k.ok?'var(--teal-700)':'oklch(45% 0.14 75)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                  <Icon name={k.icon} size={16}/>
                </div>
                <div className="kpi-label">{k.l}</div>
              </div>
              <div className="kpi-value" style={{fontSize:24}}>{k.v}</div>
              <div className="kpi-trend">{k.s}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-header"><h3>System log</h3><span className="chip">live</span></div>
          <div className="card-body scroll-y" style={{maxHeight:280, overflow:'auto', display:'flex', flexDirection:'column', gap:6, fontFamily:'IBM Plex Mono, monospace', fontSize:11}}>
            {[
              ['12:42:08','INFO','auth','user=phar.kotchakorn login OK'],
              ['12:41:55','INFO','sla','patient=p8 wait>900s alert raised'],
              ['12:41:42','WARN','rx','allergy hit · drug=BPN24 patient=p1 blocked'],
              ['12:41:30','INFO','lab','result released visit=OPD-2026-0144'],
              ['12:41:15','INFO','smartcard','ThaID API 200 OK · 42ms'],
              ['12:40:58','INFO','queue','patient=p5 advanced Records→Nurse'],
              ['12:40:30','INFO','db','vacuum analyze patients_2026 done'],
              ['12:39:12','ERR ','sms','provider 503 · retry queued'],
            ].map((l, i) => (
              <div key={i} style={{display:'flex', gap:8, padding:'4px 8px', borderRadius:4, background:l[1]==='ERR '?'var(--warn-tint)':l[1]==='WARN'?'var(--amber-soft)':'transparent', color:l[1]==='ERR '?'var(--warn)':l[1]==='WARN'?'oklch(45% 0.14 75)':'var(--ink-soft)'}}>
                <span style={{color:'var(--ink-faint)'}}>{l[0]}</span>
                <span style={{fontWeight:700, width:40}}>{l[1]}</span>
                <span style={{width:80}}>{l[2]}</span>
                <span style={{flex:1}}>{l[3]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{marginTop:14}}>
        <div className="card-header"><h3>User access</h3><button className="btn sm primary"><Icon name="plus" size={12}/> Add user</button></div>
        <div className="card-body" style={{padding:0}}>
          <table className="tbl">
            <thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Last active</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {[
                {n:'นพ. ชยพล อ.', r:'Doctor', d:'STI Clinic', l:'2 min ago', s:'online'},
                {n:'ภญ. กชกร เ.', r:'Pharmacist', d:'Pharmacy', l:'5 min ago', s:'online'},
                {n:'พว. รัศมี ก.', r:'Nurse', d:'Screening', l:'12 min ago', s:'online'},
                {n:'นาย วิทยา ป.', r:'Lab Tech', d:'Laboratory', l:'1h ago', s:'idle'},
                {n:'นาง สมหมาย ส.', r:'Cashier', d:'Finance', l:'yesterday', s:'offline'},
                {n:'นพ.ผอ. ธนกฤต ม.', r:'Director', d:'Admin', l:'30 min ago', s:'online'},
              ].map((u,i) => (
                <tr key={i}>
                  <td>{u.n}</td>
                  <td><span className="chip">{u.r}</span></td>
                  <td>{u.d}</td>
                  <td className="num" style={{fontSize:11}}>{u.l}</td>
                  <td><span className={`chip ${u.s==='online'?'ok':u.s==='idle'?'amber':''}`} style={{fontSize:10}}><span className="dot"/>{u.s}</span></td>
                  <td><Icon name="cog" size={14} color="var(--ink-faint)"/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============ 9. PATIENT LIST ============
function PatientListScreen() {
  const { patients, anonymous, setCurrentPatientId, setScreen } = useHIS();
  const [filter, setFilter] = uS('all');
  const filtered = filter === 'all' ? patients : patients.filter(p => p.stage === filter);

  return (
    <div className="content scroll-y">
      <div style={{display:'flex', flexDirection:'column', gap:14, height:'100%'}}>
        {/* Stage filter strip */}
        <div className="card">
          <div className="card-body" style={{padding:14, display:'flex', gap:10, alignItems:'center'}}>
            <button className={`btn ${filter==='all'?'primary':''}`} onClick={() => setFilter('all')}>All · {patients.length}</button>
            {STAGES.map(s => {
              const c = patients.filter(p=>p.stage===s.k).length;
              return (
                <button key={s.k} className={`btn ${filter===s.k?'primary':''}`} onClick={() => setFilter(s.k)} style={{flex:1}}>
                  <Icon name={s.icon} size={14}/> {s.en} <span style={{opacity:0.7}}>· {c}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="card" style={{flex:1, display:'flex', flexDirection:'column', minHeight:0}}>
          <div className="card-header">
            <div><h3>Patient List · {filtered.length} active</h3><div className="sub">ทุกบทบาทเห็นว่าใครอยู่สถานีไหน · live</div></div>
            <div style={{display:'flex', gap:8}}>
              <span className="chip teal"><span className="dot"/>auto-refresh</span>
              <button className="btn sm"><Icon name="filter" size={12}/> More filters</button>
              <button className="btn sm"><Icon name="download" size={12}/> Export</button>
            </div>
          </div>
          <div style={{flex:1, overflow:'auto'}}>
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{width:60}}>Q</th>
                  <th style={{width:80}}>HN</th>
                  <th>Patient · ผู้ป่วย</th>
                  <th style={{width:60}}>Age</th>
                  <th style={{width:140}}>Stage progress</th>
                  <th style={{width:90}}>Wait</th>
                  <th style={{width:70}}>SLA</th>
                  <th style={{width:70}}>Risk</th>
                  <th style={{width:120}}>Flags</th>
                  <th>CC · note</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => {
                  const status = slaStatus(p.wait);
                  return (
                    <tr key={p.id} className={status==='over'?'urgent':''}
                      onClick={() => { setCurrentPatientId(p.id); setScreen(p.stage); }}>
                      <td style={{fontWeight:700}}>{p.q}</td>
                      <td className="mono">{displayHN(p, anonymous)}</td>
                      <td>
                        <div style={{display:'flex', alignItems:'center', gap:8}}>
                          {displayName(p, anonymous)}
                          {anonymous && <span className="chip solid-ink" style={{fontSize:9, padding:'1px 6px'}}>นิรนาม</span>}
                        </div>
                      </td>
                      <td>{p.sex} · {p.age}</td>
                      <td>
                        <StageBar stage={p.stage}/>
                        <div style={{fontSize:10, color:'var(--ink-faint)', marginTop:3}}>{p.stage} · step {STAGES.findIndex(s=>s.k===p.stage)+1}/6</div>
                      </td>
                      <td className="mono"><span className={`sla-timer ${status}`} style={{fontSize:11, padding:'2px 8px'}}>{fmtTimer(p.wait)}</span></td>
                      <td><span className={`chip ${status==='over'?'warn':status==='warn'?'amber':'ok'}`} style={{fontSize:10}}>{status.toUpperCase()}</span></td>
                      <td><span className={`chip ${p.risk==='HIGH'?'warn':p.risk==='MED'?'amber':''}`} style={{fontSize:10, fontWeight:700}}>{p.risk}</span></td>
                      <td>
                        <div style={{display:'flex', gap:3, flexWrap:'wrap'}}>
                          {p.flags?.includes('allergy') && <span className="chip warn" style={{fontSize:9, padding:'1px 5px'}}><Icon name="alertTriangle" size={9}/>allergy</span>}
                          {p.flags?.includes('HIV+') && <span className="chip pink" style={{fontSize:9, padding:'1px 5px'}}>HIV+</span>}
                          {p.flags?.includes('preg') && <span className="chip teal" style={{fontSize:9, padding:'1px 5px'}}>preg</span>}
                          {p.flags?.includes('preg?') && <span className="chip teal" style={{fontSize:9, padding:'1px 5px'}}>preg?</span>}
                          {p.flags?.includes('intl') && <span className="chip" style={{fontSize:9, padding:'1px 5px'}}>intl</span>}
                        </div>
                      </td>
                      <td style={{fontSize:12, color:'var(--ink-soft)'}}>{p.cc}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  RecordsScreen, NurseScreen, DoctorScreen, PharmacyScreen,
  LabScreen, CashierScreen, DirectorScreen, ITScreen, PatientListScreen
});
