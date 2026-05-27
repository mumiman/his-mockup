// Pattayarak HIS — Text Templates & Medication Order Sets
// Provides:
//   - useTemplates() — global state hook (mock library, seeded with examples)
//   - <TemplateMenu> — popover button that lives next to a textarea, inserts
//     selected snippet
//   - <OrderSetMenu> — popover button for the Rx tab, inserts a whole drug bundle
//   - <TemplateSaveModal> — "Save as template" form
//   - <LibraryManager> — full-page modal to browse / edit / share / delete

const { useState: tS, useMemo: tM, useEffect: tE, useRef: tR } = React;

// ---- Mock current user ------------------------------------------------------
const ME = { id: 'u_chayapon', name: 'นพ. ชยพล อ.', role: 'Doctor' };

// ---- Seed library -----------------------------------------------------------
// scope: 'mine' (private), 'public' (shared by anyone), 'mine-public' (mine but shared)
// `field` = which textarea this snippet plugs into:
//   cc | hpi | pmh | problem | plan
const SEED_TEXT = [
  // ---- Mine (private) ----
  { id:'t1', field:'plan', name:'STI empirical Tx · Cervicitis', owner:ME, scope:'mine',
    tags:['STI','Cervicitis'], usage:42, updated:'2 วันที่แล้ว',
    body:'1. NAAT for GC/CT (cervical swab)\n2. VDRL, anti-HIV, HBsAg\n3. Empirical Tx: Azithromycin 1g PO + Doxycycline 100mg BID × 7d\n4. Partner notification + safe-sex counseling\n5. Return 7 วัน' },
  { id:'t2', field:'hpi', name:'HPI · ตกขาวผิดปกติ', owner:ME, scope:'mine',
    tags:['HPI','Vaginal'], usage:18, updated:'5 วัน',
    body:'ผู้ป่วยหญิง [age] ปี มาด้วยอาการตกขาว [color/odor] [duration]\nไม่มีไข้ · ไม่ปวดท้องน้อย · LMP [date]\nคู่นอน: [n], ใช้ถุงยาง: [yes/no/sometimes]' },
  { id:'t3', field:'cc', name:'CC · Walk-in screening', owner:ME, scope:'mine-public',
    tags:['CC','Screening'], usage:67, updated:'วันนี้',
    body:'มาขอตรวจคัดกรอง STI · ไม่มีอาการ' },

  // ---- Public (others) ----
  { id:'t4', field:'plan', name:'PEP regimen 28 วัน', owner:{id:'u_pim', name:'นพ. พิมพ์ใจ ส.'}, scope:'public',
    tags:['PEP','HIV','HIGH'], usage:204, updated:'3 สัปดาห์',
    body:'1. Anti-HIV (rapid + 4th gen) baseline\n2. HBsAg, anti-HCV, VDRL\n3. PEP: TDF/FTC + DTG × 28 วัน — เริ่มภายใน 72 ชม.\n4. Counsel: side effects, adherence\n5. Re-test HIV 4 / 12 wk\n6. Follow-up 7 วัน' },
  { id:'t5', field:'hpi', name:'HPI · Genital ulcer (M)', owner:{id:'u_chai', name:'นพ. ชาย ม.'}, scope:'public',
    tags:['HPI','Ulcer'], usage:88, updated:'1 เดือน',
    body:'ผู้ป่วยชาย [age] ปี มาด้วยแผลที่อวัยวะเพศ [n แผล] · เริ่ม [duration]\nปวด: yes/no · มีน้ำเหลือง: yes/no\nคู่นอนใหม่ภายใน 90 วัน: [n] · MSM: yes/no' },
  { id:'t6', field:'pmh', name:'PMH · ผู้ติดเชื้อ HIV on ART', owner:{id:'u_pim', name:'นพ. พิมพ์ใจ ส.'}, scope:'public',
    tags:['PMH','HIV'], usage:56, updated:'2 เดือน',
    body:'HIV+ since [year], on ART regimen [TDF/FTC/DTG]\nLast CD4: [n] cells/µL · VL: [undetectable/copies]\nNo OI history · TB screening negative' },
  { id:'t7', field:'problem', name:'Problem · Recurrent BV', owner:{id:'u_chai', name:'นพ. ชาย ม.'}, scope:'public',
    tags:['Problem','BV'], usage:31, updated:'2 เดือน',
    body:'1. Recurrent BV (≥3 ตอน/ปี)\n2. ปัจจัยเสี่ยง: douching, partner change\n3. R/O Trichomoniasis' },
  { id:'t8', field:'plan', name:'Genital herpes — first episode', owner:{id:'u_pim', name:'นพ. พิมพ์ใจ ส.'}, scope:'public',
    tags:['Plan','HSV'], usage:74, updated:'3 เดือน',
    body:'1. HSV PCR · type 1/2\n2. HIV, VDRL, HBsAg\n3. Acyclovir 400mg PO TID × 7-10d\n4. Counseling: transmission, suppression\n5. Sitz bath + analgesic prn' },
];

const SEED_ORDERSETS = [
  { id:'o1', name:'Cervicitis · empirical', owner:ME, scope:'mine-public',
    tags:['Cervicitis','GC/CT'], usage:122, updated:'วันนี้',
    drugs:[
      { code:'AZI500', name:'Azithromycin 500mg', dose:'1g PO single dose', shape:'tab-shape' },
      { code:'DOX100', name:'Doxycycline 100mg', dose:'100mg PO BID × 7d', shape:'cap' },
    ] },
  { id:'o2', name:'Trichomoniasis · partner Tx', owner:ME, scope:'mine',
    tags:['Trichomonas'], usage:34, updated:'1 สัปดาห์',
    drugs:[
      { code:'MTZ500', name:'Metronidazole 500mg', dose:'500mg PO BID × 7d', shape:'tab-shape' },
    ] },
  { id:'o3', name:'Syphilis early · stage 1-2', owner:{id:'u_pim', name:'นพ. พิมพ์ใจ ส.'}, scope:'public',
    tags:['Syphilis'], usage:88, updated:'2 สัปดาห์',
    drugs:[
      { code:'BPN24', name:'Benzathine Penicillin G 2.4MU', dose:'2.4MU IM single dose', shape:'inj' },
    ] },
  { id:'o4', name:'PEP — non-occupational', owner:{id:'u_pim', name:'นพ. พิมพ์ใจ ส.'}, scope:'public',
    tags:['PEP','HIV'], usage:156, updated:'1 เดือน',
    drugs:[
      { code:'TDF300', name:'Tenofovir/Emtricitabine', dose:'1 tab PO OD × 28d', shape:'tab-shape' },
      { code:'DTG50', name:'Dolutegravir 50mg', dose:'50mg PO OD × 28d', shape:'tab-shape' },
    ] },
  { id:'o5', name:'Genital herpes · first episode', owner:{id:'u_chai', name:'นพ. ชาย ม.'}, scope:'public',
    tags:['HSV'], usage:67, updated:'3 สัปดาห์',
    drugs:[
      { code:'ACY400', name:'Acyclovir 400mg', dose:'400mg PO TID × 7d', shape:'tab-shape' },
    ] },
  { id:'o6', name:'PID outpatient regimen', owner:{id:'u_chai', name:'นพ. ชาย ม.'}, scope:'public',
    tags:['PID'], usage:43, updated:'2 เดือน',
    drugs:[
      { code:'CEF250', name:'Ceftriaxone 250mg', dose:'500mg IM single', shape:'inj' },
      { code:'DOX100', name:'Doxycycline 100mg', dose:'100mg PO BID × 14d', shape:'cap' },
      { code:'MTZ500', name:'Metronidazole 500mg', dose:'500mg PO BID × 14d', shape:'tab-shape' },
    ] },
];

// ---- Global hook ------------------------------------------------------------
const TemplatesContext = React.createContext(null);
function TemplatesProvider({ children }) {
  const [text, setText] = tS(SEED_TEXT);
  const [sets, setSets] = tS(SEED_ORDERSETS);
  const [manager, setManager] = tS(null);  // { tab: 'text'|'sets' } | null

  const value = {
    text, sets, setText, setSets,
    manager, setManager,
    saveText: (t) => setText(prev => {
      const i = prev.findIndex(x => x.id === t.id);
      if (i < 0) return [{ ...t, id: 't' + Math.random().toString(36).slice(2,7) }, ...prev];
      return prev.map(x => x.id === t.id ? t : x);
    }),
    deleteText: (id) => setText(prev => prev.filter(x => x.id !== id)),
    duplicateText: (t) => setText(prev => [{ ...t, id: 't' + Math.random().toString(36).slice(2,7), name: t.name + ' (สำเนา)', owner: ME, scope:'mine', usage:0, updated:'เมื่อกี้' }, ...prev]),
    saveSet: (s) => setSets(prev => {
      const i = prev.findIndex(x => x.id === s.id);
      if (i < 0) return [{ ...s, id: 'o' + Math.random().toString(36).slice(2,7) }, ...prev];
      return prev.map(x => x.id === s.id ? s : x);
    }),
    deleteSet: (id) => setSets(prev => prev.filter(x => x.id !== id)),
    duplicateSet: (s) => setSets(prev => [{ ...s, id: 'o' + Math.random().toString(36).slice(2,7), name: s.name + ' (สำเนา)', owner: ME, scope:'mine', usage:0, updated:'เมื่อกี้' }, ...prev]),
    me: ME,
  };
  return <TemplatesContext.Provider value={value}>{children}</TemplatesContext.Provider>;
}
function useTemplates() { return React.useContext(TemplatesContext); }

// ---- Helpers ----------------------------------------------------------------
const FIELD_LABEL = {
  cc: 'Chief complaint', hpi: 'Present illness', pmh: 'Past history',
  problem: 'Problem list', plan: 'Plan',
};

function ScopeBadge({ scope, owner, me, size = 'sm' }) {
  const isMine = owner?.id === me?.id;
  const isPublic = scope === 'public' || scope === 'mine-public';
  const label = isPublic ? (isMine ? 'แชร์โดยคุณ' : 'ส่วนกลาง') : 'ส่วนตัว';
  const icon = isPublic ? 'globe' : 'lock';
  const color = isPublic ? 'teal' : 'pink';
  return (
    <span className={`chip ${color}`} style={{fontSize: size === 'sm' ? 10 : 11, padding:'2px 7px'}}>
      <Icon name={icon} size={11}/>{label}
    </span>
  );
}

// ============================================================================
// TemplateMenu — popover next to a Consult-note textarea
// ============================================================================
function TemplateMenu({ field, onInsert }) {
  const { text, setManager } = useTemplates();
  const [open, setOpen] = tS(false);
  const [tab, setTab] = tS('mine'); // mine | public
  const [q, setQ] = tS('');
  const ref = tR(null);

  tE(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const list = tM(() => {
    const matchTab = (t) => tab === 'mine'
      ? (t.scope === 'mine' || t.scope === 'mine-public')
      : (t.scope === 'public' || t.scope === 'mine-public');
    const matchField = (t) => t.field === field;
    const matchQ = (t) => !q.trim() || (t.name + ' ' + (t.tags||[]).join(' ') + ' ' + t.body).toLowerCase().includes(q.toLowerCase());
    return text.filter(t => matchTab(t) && matchField(t) && matchQ(t)).sort((a,b) => b.usage - a.usage);
  }, [text, tab, q, field]);

  return (
    <div ref={ref} style={{position:'relative'}}>
      <button className="btn sm" onClick={() => setOpen(o => !o)} title="ชุดคำใช้บ่อย">
        <Icon name="template" size={12}/> Templates
      </button>
      {open && (
        <div style={{
          position:'absolute', top:'calc(100% + 6px)', right:0, zIndex:50,
          width:380, maxHeight:440, background:'white',
          border:'1px solid var(--line)', borderRadius:12,
          boxShadow:'0 10px 32px rgba(28,26,23,0.18)',
          display:'flex', flexDirection:'column', overflow:'hidden',
        }}>
          {/* Header */}
          <div style={{padding:'10px 12px 6px', borderBottom:'1px solid var(--line)'}}>
            <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:8}}>
              <div style={{fontSize:12, fontWeight:700}}>ชุดคำ · {FIELD_LABEL[field]}</div>
              <span className="chip mono" style={{fontSize:10}}>{list.length}</span>
              <div style={{flex:1}}/>
              <button className="icon-btn" style={{width:24, height:24}} onClick={() => setOpen(false)}>
                <Icon name="x" size={12}/>
              </button>
            </div>
            <div style={{display:'flex', gap:4, padding:2, background:'var(--surface-2)', borderRadius:8}}>
              {[
                { v:'mine', l:'ของฉัน', icon:'lock' },
                { v:'public', l:'ส่วนกลาง', icon:'globe' },
              ].map(t => (
                <button key={t.v} onClick={() => setTab(t.v)}
                  style={{
                    flex:1, padding:'6px 8px', border:'none', borderRadius:6,
                    background: tab === t.v ? 'white' : 'transparent',
                    boxShadow: tab === t.v ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                    fontSize:12, fontWeight:600, cursor:'pointer',
                    display:'flex', alignItems:'center', justifyContent:'center', gap:5,
                    color: tab === t.v ? 'var(--ink)' : 'var(--ink-faint)',
                  }}>
                  <Icon name={t.icon} size={11}/>{t.l}
                </button>
              ))}
            </div>
            <div style={{position:'relative', marginTop:8}}>
              <input className="input" style={{width:'100%', height:32, paddingLeft:30, fontSize:12}}
                placeholder="ค้นหาชื่อหรือ tag…" value={q} onChange={e => setQ(e.target.value)}/>
              <span style={{position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'var(--ink-faint)'}}>
                <Icon name="search" size={12}/>
              </span>
            </div>
          </div>
          {/* List */}
          <div style={{flex:1, overflow:'auto', padding:'4px 0'}}>
            {list.length === 0 && (
              <div style={{padding:'30px 16px', textAlign:'center', color:'var(--ink-faint)', fontSize:12}}>
                ยังไม่มี template ในส่วนนี้
              </div>
            )}
            {list.map(t => (
              <div key={t.id}
                onClick={() => { onInsert(t.body); setOpen(false); }}
                style={{padding:'10px 12px', borderBottom:'1px solid var(--surface-2)', cursor:'pointer'}}
                onMouseEnter={e => e.currentTarget.style.background='var(--pink-50)'}
                onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                <div style={{display:'flex', alignItems:'center', gap:6, marginBottom:3}}>
                  <div style={{fontSize:13, fontWeight:600, flex:1}}>{t.name}</div>
                  <ScopeBadge scope={t.scope} owner={t.owner} me={ME}/>
                </div>
                <div style={{fontSize:11, color:'var(--ink-soft)', lineHeight:1.4, whiteSpace:'pre-wrap', overflow:'hidden', textOverflow:'ellipsis', maxHeight:32, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical'}}>
                  {t.body}
                </div>
                <div style={{display:'flex', alignItems:'center', gap:8, marginTop:5, fontSize:10, color:'var(--ink-faint)'}}>
                  <span><Icon name="user" size={9}/> {t.owner.name}</span>
                  <span>·</span>
                  <span>ใช้ {t.usage}×</span>
                  <span>·</span>
                  <span>{t.updated}</span>
                </div>
              </div>
            ))}
          </div>
          {/* Footer */}
          <div style={{padding:8, borderTop:'1px solid var(--line)', background:'var(--surface-2)', display:'flex', gap:6}}>
            <button className="btn sm" style={{flex:1}} onClick={() => { setOpen(false); setManager({ tab:'text' }); }}>
              <Icon name="settings" size={11}/> จัดการทั้งหมด
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// OrderSetMenu — popover for the Rx tab
// ============================================================================
function OrderSetMenu({ onApply }) {
  const { sets, setManager } = useTemplates();
  const [open, setOpen] = tS(false);
  const [tab, setTab] = tS('mine');
  const [q, setQ] = tS('');
  const ref = tR(null);

  tE(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const list = tM(() => {
    const matchTab = (s) => tab === 'mine'
      ? (s.scope === 'mine' || s.scope === 'mine-public')
      : (s.scope === 'public' || s.scope === 'mine-public');
    const matchQ = (s) => !q.trim() || (s.name + ' ' + (s.tags||[]).join(' ') + ' ' + s.drugs.map(d=>d.name).join(' ')).toLowerCase().includes(q.toLowerCase());
    return sets.filter(s => matchTab(s) && matchQ(s)).sort((a,b) => b.usage - a.usage);
  }, [sets, tab, q]);

  return (
    <div ref={ref} style={{position:'relative'}}>
      <button className="btn sm primary" onClick={() => setOpen(o => !o)}>
        <Icon name="package" size={12}/> สูตรยา · Order sets
      </button>
      {open && (
        <div style={{
          position:'absolute', top:'calc(100% + 6px)', right:0, zIndex:50,
          width:420, maxHeight:480, background:'white',
          border:'1px solid var(--line)', borderRadius:12,
          boxShadow:'0 10px 32px rgba(28,26,23,0.18)',
          display:'flex', flexDirection:'column', overflow:'hidden',
        }}>
          <div style={{padding:'10px 12px 6px', borderBottom:'1px solid var(--line)'}}>
            <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:8}}>
              <div style={{fontSize:12, fontWeight:700}}>สูตรยา · Medication order sets</div>
              <span className="chip mono" style={{fontSize:10}}>{list.length}</span>
              <div style={{flex:1}}/>
              <button className="icon-btn" style={{width:24, height:24}} onClick={() => setOpen(false)}>
                <Icon name="x" size={12}/>
              </button>
            </div>
            <div style={{display:'flex', gap:4, padding:2, background:'var(--surface-2)', borderRadius:8}}>
              {[
                { v:'mine', l:'ของฉัน', icon:'lock' },
                { v:'public', l:'ส่วนกลาง', icon:'globe' },
              ].map(t => (
                <button key={t.v} onClick={() => setTab(t.v)}
                  style={{
                    flex:1, padding:'6px 8px', border:'none', borderRadius:6,
                    background: tab === t.v ? 'white' : 'transparent',
                    boxShadow: tab === t.v ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                    fontSize:12, fontWeight:600, cursor:'pointer',
                    display:'flex', alignItems:'center', justifyContent:'center', gap:5,
                    color: tab === t.v ? 'var(--ink)' : 'var(--ink-faint)',
                  }}>
                  <Icon name={t.icon} size={11}/>{t.l}
                </button>
              ))}
            </div>
            <div style={{position:'relative', marginTop:8}}>
              <input className="input" style={{width:'100%', height:32, paddingLeft:30, fontSize:12}}
                placeholder="ค้นหาสูตรยา…" value={q} onChange={e => setQ(e.target.value)}/>
              <span style={{position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'var(--ink-faint)'}}>
                <Icon name="search" size={12}/>
              </span>
            </div>
          </div>
          <div style={{flex:1, overflow:'auto', padding:'4px 0'}}>
            {list.length === 0 && (
              <div style={{padding:'30px 16px', textAlign:'center', color:'var(--ink-faint)', fontSize:12}}>
                ยังไม่มีสูตรยาในส่วนนี้
              </div>
            )}
            {list.map(s => (
              <div key={s.id}
                style={{padding:'10px 12px', borderBottom:'1px solid var(--surface-2)'}}>
                <div style={{display:'flex', alignItems:'center', gap:6, marginBottom:5}}>
                  <Icon name="package" size={13} color="var(--teal-600)"/>
                  <div style={{fontSize:13, fontWeight:600, flex:1}}>{s.name}</div>
                  <ScopeBadge scope={s.scope} owner={s.owner} me={ME}/>
                </div>
                <div style={{display:'flex', flexDirection:'column', gap:3, marginLeft:18, marginBottom:6}}>
                  {s.drugs.map((d, i) => (
                    <div key={i} style={{fontSize:11, color:'var(--ink-soft)', display:'flex', gap:6}}>
                      <span style={{color:'var(--ink-faint)'}}>•</span>
                      <span style={{fontWeight:600}}>{d.name}</span>
                      <span>·</span>
                      <span>{d.dose}</span>
                    </div>
                  ))}
                </div>
                <div style={{display:'flex', alignItems:'center', gap:8, fontSize:10, color:'var(--ink-faint)', marginLeft:18}}>
                  <span><Icon name="user" size={9}/> {s.owner.name}</span>
                  <span>·</span>
                  <span>ใช้ {s.usage}×</span>
                  <div style={{flex:1}}/>
                  <button className="btn sm primary" style={{padding:'3px 10px', fontSize:11}}
                    onClick={() => { onApply(s.drugs); setOpen(false); }}>
                    <Icon name="plus" size={11}/> ใช้สูตรนี้
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div style={{padding:8, borderTop:'1px solid var(--line)', background:'var(--surface-2)', display:'flex', gap:6}}>
            <button className="btn sm" style={{flex:1}} onClick={() => { setOpen(false); setManager({ tab:'sets' }); }}>
              <Icon name="settings" size={11}/> จัดการสูตรยา
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// "Save as template" inline form (modal-friendly)
// ============================================================================
function TemplateSaveForm({ initial, onSave, onCancel, kind = 'text' }) {
  const [name, setName] = tS(initial?.name || '');
  const [scope, setScope] = tS(initial?.scope || 'mine');
  const [tags, setTags] = tS((initial?.tags || []).join(', '));
  const [field, setField] = tS(initial?.field || 'plan');
  const [body, setBody] = tS(initial?.body || '');

  const isPublic = scope === 'mine-public' || scope === 'public';
  return (
    <div style={{display:'flex', flexDirection:'column', gap:14}}>
      <div className="field">
        <span className="field-label">ชื่อ template <span className="req">*</span></span>
        <input className="input" autoFocus value={name} onChange={e => setName(e.target.value)}
          placeholder={kind === 'text' ? 'เช่น Plan · STI empirical Tx' : 'เช่น Cervicitis · empirical'}/>
      </div>

      {kind === 'text' && (
        <div className="field">
          <span className="field-label">ใช้กับฟิลด์</span>
          <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
            {Object.entries(FIELD_LABEL).map(([k, l]) => (
              <label key={k} className={`chip ${field === k ? 'teal' : ''}`} style={{cursor:'pointer'}}>
                <input type="radio" checked={field === k} onChange={() => setField(k)} style={{display:'none'}}/>
                {l}
              </label>
            ))}
          </div>
        </div>
      )}

      {kind === 'text' && (
        <div className="field">
          <span className="field-label">เนื้อหา</span>
          <textarea className="input" rows={6} value={body} onChange={e => setBody(e.target.value)}
            placeholder="ใส่ข้อความ · ใช้ [placeholder] เพื่อให้กรอกตอนใช้งาน"/>
        </div>
      )}

      {kind === 'set' && initial?.drugs && (
        <div className="field">
          <span className="field-label">ยาในสูตร · {initial.drugs.length} รายการ</span>
          <div style={{display:'flex', flexDirection:'column', gap:6, padding:10, background:'var(--surface-2)', borderRadius:8}}>
            {initial.drugs.map((d, i) => (
              <div key={i} style={{display:'flex', gap:8, alignItems:'center', fontSize:12}}>
                <span className="chip mono" style={{fontSize:10}}>{d.code}</span>
                <span style={{fontWeight:600}}>{d.name}</span>
                <span style={{color:'var(--ink-soft)'}}>· {d.dose}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="field">
        <span className="field-label">Tags · คั่นด้วย ,</span>
        <input className="input" value={tags} onChange={e => setTags(e.target.value)}
          placeholder="เช่น STI, Cervicitis, GC/CT"/>
      </div>

      <div className="field">
        <span className="field-label">การมองเห็น · Visibility</span>
        <div style={{display:'flex', flexDirection:'column', gap:8}}>
          {[
            { v:'mine', icon:'lock', title:'ส่วนตัว · Private', sub:'เห็นเฉพาะคุณ คนอื่นเข้าไม่ถึง' },
            { v:'mine-public', icon:'globe', title:'ส่วนกลาง · Public', sub:'แชร์ให้บุคลากรทั้งคลินิกใช้ได้ ยังเป็นเจ้าของ' },
          ].map(opt => {
            const sel = scope === opt.v;
            return (
              <div key={opt.v} onClick={() => setScope(opt.v)}
                style={{
                  padding:12, border:`1.5px solid ${sel?'var(--teal-500)':'var(--line)'}`,
                  background:sel?'var(--teal-50)':'var(--surface)', borderRadius:10,
                  cursor:'pointer', display:'flex', gap:12, alignItems:'flex-start',
                }}>
                <div style={{
                  width:32, height:32, borderRadius:8,
                  background: sel ? 'var(--teal-500)' : 'var(--surface-2)',
                  color: sel ? 'white' : 'var(--ink-faint)',
                  display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                }}>
                  <Icon name={opt.icon} size={14}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13, fontWeight:600}}>{opt.title}</div>
                  <div style={{fontSize:11, color:'var(--ink-soft)', marginTop:2}}>{opt.sub}</div>
                </div>
                {sel && <Icon name="check" size={16} color="var(--teal-600)"/>}
              </div>
            );
          })}
        </div>
        {isPublic && (
          <div style={{display:'flex', gap:8, alignItems:'flex-start', padding:'8px 10px', background:'var(--pink-50)', borderRadius:6, marginTop:6, fontSize:11, color:'var(--ink-soft)'}}>
            <Icon name="alertCircle" size={12} color="var(--warn)"/>
            <span>ก่อนแชร์เป็นส่วนกลาง โปรดตรวจสอบว่า template ไม่มีข้อมูลผู้ป่วยรายบุคคล (PHI)</span>
          </div>
        )}
      </div>

      <div style={{display:'flex', gap:8, justifyContent:'flex-end', marginTop:4}}>
        <button className="btn" onClick={onCancel}>ยกเลิก</button>
        <button className="btn primary" disabled={!name.trim()}
          onClick={() => onSave({
            ...initial,
            id: initial?.id,
            name: name.trim(),
            scope,
            tags: tags.split(',').map(s => s.trim()).filter(Boolean),
            field: kind === 'text' ? field : undefined,
            body: kind === 'text' ? body : undefined,
            drugs: kind === 'set' ? initial.drugs : undefined,
            owner: initial?.owner?.id === ME.id ? initial.owner : ME,
            usage: initial?.usage || 0,
            updated: 'เมื่อกี้',
          })}>
          <Icon name="check" size={14}/> {initial?.id ? 'บันทึก' : 'สร้าง template'}
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// LibraryManager — full modal: browse / edit / share toggle / delete
// ============================================================================
function LibraryManager() {
  const T = useTemplates();
  const { manager, setManager } = T;
  if (!manager) return null;

  return (
    <div className="modal-backdrop" onClick={() => setManager(null)}>
      <div className="modal" style={{maxWidth:980, width:'92vw', maxHeight:'88vh', display:'flex', flexDirection:'column'}}
        onClick={e => e.stopPropagation()}>
        <LibraryManagerInner initialTab={manager.tab}/>
      </div>
    </div>
  );
}

function LibraryManagerInner({ initialTab }) {
  const T = useTemplates();
  const [tab, setTab] = tS(initialTab || 'text');
  const [scope, setScope] = tS('all'); // all | mine | public
  const [q, setQ] = tS('');
  const [editing, setEditing] = tS(null); // template object being edited
  const [creating, setCreating] = tS(false);

  const items = tab === 'text' ? T.text : T.sets;
  const filtered = tM(() => {
    return items.filter(it => {
      if (scope === 'mine' && !(it.scope === 'mine' || it.scope === 'mine-public')) return false;
      if (scope === 'public' && !(it.scope === 'public' || it.scope === 'mine-public')) return false;
      if (q.trim()) {
        const hay = (it.name + ' ' + (it.tags||[]).join(' ') + ' ' + (it.body || (it.drugs||[]).map(d=>d.name).join(' '))).toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      return true;
    }).sort((a,b) => b.usage - a.usage);
  }, [items, scope, q]);

  if (editing || creating) {
    const blank = tab === 'text'
      ? { name:'', scope:'mine', tags:[], field:'plan', body:'', owner: T.me, usage:0 }
      : { name:'', scope:'mine', tags:[], drugs:[], owner: T.me, usage:0 };
    const initial = editing || blank;
    return (
      <>
        <div className="modal-header" style={{padding:'18px 22px 8px'}}>
          <div style={{flex:1}}>
            <h2 style={{fontSize:18}}>{editing ? 'แก้ไข' : 'สร้าง'} {tab === 'text' ? 'ชุดคำ' : 'สูตรยา'}</h2>
            <div style={{fontSize:12, color:'var(--ink-soft)', marginTop:2}}>
              {tab === 'text' ? 'Text template' : 'Medication order set'}
            </div>
          </div>
          <button className="icon-btn" onClick={() => { setEditing(null); setCreating(false); }}>
            <Icon name="x" size={16}/>
          </button>
        </div>
        <div className="modal-body" style={{padding:'8px 22px 22px', overflow:'auto'}}>
          <TemplateSaveForm
            kind={tab === 'text' ? 'text' : 'set'}
            initial={initial}
            onCancel={() => { setEditing(null); setCreating(false); }}
            onSave={(t) => {
              if (tab === 'text') T.saveText(t); else T.saveSet(t);
              setEditing(null); setCreating(false);
            }}/>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="modal-header" style={{padding:'18px 22px 8px', alignItems:'center'}}>
        <div style={{
          width:40, height:40, borderRadius:10, background:'var(--pink-50)',
          color:'var(--pink-600)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
        }}>
          <Icon name="folder" size={20}/>
        </div>
        <div style={{flex:1}}>
          <h2 style={{fontSize:18}}>คลังเทมเพลต · Library</h2>
          <div style={{fontSize:12, color:'var(--ink-soft)', marginTop:2}}>
            จัดการชุดคำใช้บ่อย และสูตรยา · ตั้งค่าส่วนตัวหรือแชร์ส่วนกลาง
          </div>
        </div>
        <button className="btn primary" onClick={() => setCreating(true)}>
          <Icon name="plus" size={14}/> สร้างใหม่
        </button>
        <button className="icon-btn" onClick={() => T.setManager(null)}>
          <Icon name="x" size={16}/>
        </button>
      </div>

      {/* Top tabs */}
      <div style={{padding:'0 22px', borderBottom:'1px solid var(--line)', display:'flex', gap:0}}>
        {[
          { v:'text', l:'ชุดคำ · Text templates', icon:'template', n: T.text.length },
          { v:'sets', l:'สูตรยา · Order sets', icon:'package', n: T.sets.length },
        ].map(t => (
          <button key={t.v} onClick={() => setTab(t.v)}
            style={{
              border:'none', background:'none', padding:'10px 14px',
              borderBottom: tab === t.v ? '2px solid var(--pink-500)' : '2px solid transparent',
              color: tab === t.v ? 'var(--ink)' : 'var(--ink-faint)',
              fontSize:13, fontWeight: tab === t.v ? 600 : 500, cursor:'pointer',
              display:'flex', alignItems:'center', gap:6, marginBottom:-1,
            }}>
            <Icon name={t.icon} size={14}/> {t.l}
            <span className="chip mono" style={{fontSize:10, padding:'1px 6px'}}>{t.n}</span>
          </button>
        ))}
      </div>

      {/* Filter strip */}
      <div style={{padding:'12px 22px', display:'flex', gap:10, alignItems:'center', borderBottom:'1px solid var(--surface-2)'}}>
        <div style={{display:'flex', gap:4, padding:2, background:'var(--surface-2)', borderRadius:8}}>
          {[
            { v:'all', l:'ทั้งหมด' },
            { v:'mine', l:'ของฉัน', icon:'lock' },
            { v:'public', l:'ส่วนกลาง', icon:'globe' },
          ].map(s => (
            <button key={s.v} onClick={() => setScope(s.v)}
              style={{
                padding:'6px 12px', border:'none', borderRadius:6,
                background: scope === s.v ? 'white' : 'transparent',
                boxShadow: scope === s.v ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                fontSize:12, fontWeight:600, cursor:'pointer',
                display:'flex', alignItems:'center', gap:5,
                color: scope === s.v ? 'var(--ink)' : 'var(--ink-faint)',
              }}>
              {s.icon && <Icon name={s.icon} size={11}/>}{s.l}
            </button>
          ))}
        </div>
        <div style={{position:'relative', flex:1}}>
          <input className="input" style={{width:'100%', paddingLeft:36, height:34}}
            placeholder="ค้นหาชื่อ, tag, ยา…" value={q} onChange={e => setQ(e.target.value)}/>
          <span style={{position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--ink-faint)'}}>
            <Icon name="search" size={14}/>
          </span>
        </div>
        <span className="chip" style={{fontSize:11}}>
          <Icon name="filter" size={11}/> {filtered.length} รายการ
        </span>
      </div>

      {/* List */}
      <div style={{flex:1, overflow:'auto', padding:'8px 14px 16px'}}>
        {filtered.length === 0 && (
          <div style={{padding:'60px 16px', textAlign:'center', color:'var(--ink-faint)'}}>
            <Icon name="folder" size={32} color="var(--ink-faint)"/>
            <div style={{fontSize:13, marginTop:8}}>ไม่พบรายการที่ตรงกับเงื่อนไข</div>
          </div>
        )}
        <div style={{display:'flex', flexDirection:'column', gap:8}}>
          {filtered.map(it => {
            const isMine = it.owner?.id === T.me?.id;
            return (
              <div key={it.id} style={{
                padding:14, border:'1px solid var(--line)', borderRadius:10,
                background:'var(--surface)', display:'flex', gap:14, alignItems:'flex-start',
              }}>
                <div style={{
                  width:36, height:36, borderRadius:8,
                  background: tab === 'text' ? 'var(--pink-50)' : 'var(--teal-50)',
                  color: tab === 'text' ? 'var(--pink-600)' : 'var(--teal-600)',
                  display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                }}>
                  <Icon name={tab === 'text' ? 'template' : 'package'} size={16}/>
                </div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:4, flexWrap:'wrap'}}>
                    <div style={{fontSize:14, fontWeight:600}}>{it.name}</div>
                    <ScopeBadge scope={it.scope} owner={it.owner} me={T.me}/>
                    {tab === 'text' && it.field && (
                      <span className="chip" style={{fontSize:10}}>{FIELD_LABEL[it.field]}</span>
                    )}
                    {(it.tags || []).map(tg => (
                      <span key={tg} className="chip mono" style={{fontSize:10}}>#{tg}</span>
                    ))}
                  </div>
                  {tab === 'text' ? (
                    <div style={{fontSize:12, color:'var(--ink-soft)', lineHeight:1.5, whiteSpace:'pre-wrap', maxHeight:54, overflow:'hidden', display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical'}}>
                      {it.body}
                    </div>
                  ) : (
                    <div style={{display:'flex', flexWrap:'wrap', gap:4, marginTop:2}}>
                      {it.drugs.map((d, i) => (
                        <span key={i} className="chip" style={{fontSize:11}}>
                          <span className="mono" style={{color:'var(--ink-faint)'}}>{d.code}</span> {d.name}
                        </span>
                      ))}
                    </div>
                  )}
                  <div style={{display:'flex', alignItems:'center', gap:10, marginTop:8, fontSize:11, color:'var(--ink-faint)'}}>
                    <span><Icon name="user" size={10}/> {it.owner.name}</span>
                    <span>·</span>
                    <span><Icon name="trendingUp" size={10}/> ใช้ {it.usage}×</span>
                    <span>·</span>
                    <span><Icon name="clock" size={10}/> {it.updated}</span>
                  </div>
                </div>
                <div style={{display:'flex', gap:4}}>
                  {isMine && (
                    <button className="icon-btn" title={it.scope === 'mine' ? 'แชร์ส่วนกลาง' : 'ทำเป็นส่วนตัว'}
                      onClick={() => {
                        const next = it.scope === 'mine' ? 'mine-public' : 'mine';
                        if (tab === 'text') T.saveText({ ...it, scope: next, updated:'เมื่อกี้' });
                        else T.saveSet({ ...it, scope: next, updated:'เมื่อกี้' });
                      }}>
                      <Icon name={it.scope === 'mine' ? 'share' : 'lock'} size={14}/>
                    </button>
                  )}
                  <button className="icon-btn" title="ทำสำเนา"
                    onClick={() => tab === 'text' ? T.duplicateText(it) : T.duplicateSet(it)}>
                    <Icon name="copy" size={14}/>
                  </button>
                  {isMine && (
                    <>
                      <button className="icon-btn" title="แก้ไข" onClick={() => setEditing(it)}>
                        <Icon name="edit" size={14}/>
                      </button>
                      <button className="icon-btn" title="ลบ"
                        onClick={() => {
                          if (confirm(`ลบ "${it.name}"?`)) {
                            tab === 'text' ? T.deleteText(it.id) : T.deleteSet(it.id);
                          }
                        }}>
                        <Icon name="trash" size={14} color="var(--warn)"/>
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// Save modal triggered from "Save current as template" buttons
function QuickSaveModal({ open, kind, draft, onClose }) {
  const T = useTemplates();
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={() => onClose(false)}>
      <div className="modal" style={{maxWidth:560, width:'90vw'}} onClick={e => e.stopPropagation()}>
        <div className="modal-header" style={{padding:'18px 22px 8px', alignItems:'center'}}>
          <div style={{
            width:40, height:40, borderRadius:10, background:'var(--teal-50)',
            color:'var(--teal-600)', display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <Icon name="bookmark" size={18}/>
          </div>
          <div style={{flex:1}}>
            <h2 style={{fontSize:17}}>บันทึกเป็น template</h2>
            <div style={{fontSize:12, color:'var(--ink-soft)', marginTop:2}}>
              {kind === 'text' ? 'เก็บข้อความนี้ไว้ใช้กับผู้ป่วยในอนาคต' : 'เก็บสูตรยานี้ไว้ใช้กับผู้ป่วยในอนาคต'}
            </div>
          </div>
          <button className="icon-btn" onClick={() => onClose(false)}>
            <Icon name="x" size={16}/>
          </button>
        </div>
        <div className="modal-body" style={{padding:'8px 22px 22px', maxHeight:'70vh', overflow:'auto'}}>
          <TemplateSaveForm
            kind={kind}
            initial={draft}
            onCancel={() => onClose(false)}
            onSave={(t) => {
              if (kind === 'text') T.saveText(t); else T.saveSet(t);
              onClose(true);
            }}/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  TemplatesProvider, useTemplates,
  TemplateMenu, OrderSetMenu,
  LibraryManager, QuickSaveModal,
  ScopeBadge, FIELD_LABEL,
});
