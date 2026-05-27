// Shared atoms used across slides
const { useState, useEffect, useRef } = React;

// Hand-drawn underline SVG
function HandUnderline({ width = 280, color = "var(--pink-deep)" }) {
  return (
    <svg className="underline-svg" width={width} height="14" viewBox={`0 0 ${width} 14`} fill="none">
      <path d={`M2 8 Q${width*0.25} 2, ${width*0.5} 7 T${width-2} 6`} stroke={color} strokeWidth="3" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

// Slide chrome — header w/ logo and meta
function SlideHeader({ section, role, anonymous = false, showAnonToggle = false }) {
  return (
    <div className="deck-header">
      <div className="brand">
        <img src="assets/pattayarak-logo.png" alt="" />
        <span>HIS Pattayarak<span style={{color:'var(--ink-faint)', fontWeight: 400}}> · STI Clinic</span></span>
      </div>
      <div className="meta">
        {role && <span className="pill" style={{background:'var(--pink)'}}>{role}</span>}
        {section && <span className="hand" style={{fontSize: 16}}>{section}</span>}
        {showAnonToggle && (
          <span className="anon-toggle">
            <span className="dot" style={{background: anonymous ? 'var(--warn)' : 'var(--ink-faint)'}}></span>
            {anonymous ? 'นิรนาม ON' : 'Anon mode'}
          </span>
        )}
      </div>
    </div>
  );
}

function SlideTitle({ eyebrow, en, th, sub, underline = true, underlineWidth = 360 }) {
  return (
    <div style={{marginBottom: 20}}>
      {eyebrow && <div className="slide-eyebrow">{eyebrow}</div>}
      <h1 className="slide-title">{en}</h1>
      {th && <div className="slide-title-th" style={{color:'var(--ink-soft)', marginTop: 4}}>{th}</div>}
      {underline && <HandUnderline width={underlineWidth} />}
      {sub && <div className="slide-sub" style={{marginTop: 12}}>{sub}</div>}
    </div>
  );
}

// Annotation w/ arrow
function Note({ children, top, left, right, bottom, width = 220, arrow = "down-left" }) {
  const arrows = {
    "down-left": "M40 0 Q20 20, 5 30 L0 25 M5 30 L10 22",
    "down-right": "M0 0 Q20 20, 35 30 L40 25 M35 30 L30 22",
    "up-left": "M40 30 Q20 10, 5 0 L0 5 M5 0 L10 8",
    "up-right": "M0 30 Q20 10, 35 0 L40 5 M35 0 L30 8",
    "right": "M0 10 L40 10 M30 4 L40 10 L30 16",
    "left": "M40 10 L0 10 M10 4 L0 10 L10 16",
  };
  return (
    <div className="note" style={{top, left, right, bottom, width}}>
      <div>{children}</div>
      <svg width="40" height="32" style={{display:'block'}}>
        <path d={arrows[arrow]} stroke="var(--warn)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

// Variation tabs
function VarTabs({ value, onChange, options = ['A', 'B', 'C'], labels }) {
  return (
    <div className="var-tabs">
      {options.map((opt, i) => (
        <button key={opt} className={`var-tab ${value === opt ? 'active' : ''}`} onClick={() => onChange(opt)}>
          Option {opt}{labels && labels[i] ? ` — ${labels[i]}` : ''}
        </button>
      ))}
    </div>
  );
}

// Wireframe app frame container
function AppFrame({ title = "PATTAYARAK HIS · v0.1", children, height = 800 }) {
  return (
    <div className="app-frame" style={{height}}>
      <div className="app-titlebar">
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <div className="lights"><span/><span/><span/></div>
          <span>{title}</span>
        </div>
        <span style={{opacity:0.6}}>localhost:5173 · staging</span>
      </div>
      <div style={{flex:1, display:'flex', minHeight:0, background:'var(--bg)'}}>
        {children}
      </div>
    </div>
  );
}

// Sidebar nav — patient stage tracker (mirrors User Journey)
// active = the current station for the patient in focus
function Sidebar({ active = "Doctor", anonymous = false, role, queueCounts = null }) {
  // Order matches the user journey
  const stages = [
    {k:'Records',  th:'เวชระเบียน',     en:'Records',   short:'1' },
    {k:'Nurse',    th:'พยาบาลคัดกรอง',  en:'Screening', short:'2' },
    {k:'Doctor',   th:'แพทย์',           en:'Doctor',    short:'3' },
    {k:'Lab',      th:'ห้องปฏิบัติการ',  en:'Lab',       short:'4' },
    {k:'Pharmacy', th:'เภสัชกร',         en:'Pharmacy',  short:'5' },
    {k:'Cashier',  th:'การเงิน',         en:'Cashier',   short:'6' },
  ];
  const utility = [
    {k:'PatientList', th:'รายชื่อผู้ป่วย', en:'Patient List'},
    {k:'Director',    th:'ผู้บริหาร',      en:'Director'},
    {k:'IT',          th:'IT Admin',       en:'IT'},
  ];

  const activeIdx = stages.findIndex(s => s.k === active);
  const status = (i) => {
    if (activeIdx < 0) return 'idle';
    if (i < activeIdx) return 'done';
    if (i === activeIdx) return 'current';
    return 'pending';
  };

  // demo queue counts if not provided
  const counts = queueCounts || {Records:3, Nurse:5, Doctor:7, Lab:4, Pharmacy:6, Cashier:2};

  return (
    <div className="app-sidebar" style={{width: 218}}>
      <div style={{display:'flex', alignItems:'center', gap:8, padding:'4px 6px 10px', borderBottom:'1.5px dashed var(--rule)', marginBottom:10}}>
        <img src="assets/pattayarak-logo.png" style={{width:26, height:26, objectFit:'contain'}}/>
        <div style={{fontSize:12, lineHeight:1.1}}>
          <div style={{fontWeight:700}}>Pattayarak</div>
          <div style={{color:'var(--ink-faint)', fontSize:10}}>ODPC.6 Chonburi</div>
        </div>
      </div>

      {/* Stage flow header */}
      <div style={{fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ink-faint)', fontWeight:600, padding:'2px 4px 6px'}}>
        Patient Flow · เส้นทางผู้ป่วย
      </div>

      {/* Stage rail */}
      <div style={{position:'relative', display:'flex', flexDirection:'column', gap:0}}>
        {/* connecting line */}
        <div style={{position:'absolute', left:18, top:14, bottom:14, width:1.5, background:'var(--rule)', borderLeft:'1.5px dashed var(--rule)'}}/>
        {stages.map((s, i) => {
          const st = status(i);
          const dotBg = st === 'done' ? 'var(--teal-deep)' : st === 'current' ? 'var(--pink-deep)' : 'var(--paper)';
          const dotColor = st === 'pending' ? 'var(--ink-faint)' : 'var(--paper)';
          const rowBg = st === 'current' ? 'var(--pink)' : 'transparent';
          return (
            <div key={s.k} style={{
              display:'flex', alignItems:'center', gap:10,
              padding:'7px 8px', borderRadius:5, background:rowBg,
              border: st === 'current' ? '1.5px solid var(--rule)' : '1.5px solid transparent',
              position:'relative', zIndex:1,
              fontWeight: st==='current' ? 700 : 500,
              color: st === 'pending' ? 'var(--ink-faint)' : 'var(--ink)',
            }}>
              <div style={{
                width:22, height:22, borderRadius:'50%',
                border:'1.5px solid var(--rule)', background:dotBg, color:dotColor,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:11, fontWeight:700, flex:'0 0 auto',
                fontFamily:'JetBrains Mono, monospace',
              }}>
                {st === 'done' ? '✓' : s.short}
              </div>
              <div style={{flex:1, minWidth:0}}>
                <div style={{fontSize:12, lineHeight:1.1}}>{s.en}</div>
                <div style={{fontSize:10, color:'var(--ink-faint)', lineHeight:1.1, marginTop:1}}>{s.th}</div>
              </div>
              <span className="mono" style={{
                fontSize:10, color:'var(--ink-faint)',
                background: st==='current' ? 'var(--paper)' : 'transparent',
                border:'1px solid var(--rule)', borderRadius:3, padding:'1px 4px',
                minWidth:18, textAlign:'center',
              }}>{counts[s.k] ?? 0}</span>
            </div>
          );
        })}
      </div>

      <div style={{borderTop:'1.5px dashed var(--rule)', marginTop:10, paddingTop:8}}>
        <div style={{fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ink-faint)', fontWeight:600, padding:'2px 4px 6px'}}>
          Workspace
        </div>
        {utility.map(it => (
          <div key={it.k} className={`nav-item ${active === it.k ? 'active' : ''}`} style={{padding:'5px 8px'}}>
            <span className="ico" style={{borderStyle:'dashed'}}/>
            <span>
              <div style={{fontSize:12, lineHeight:1.1}}>{it.en}</div>
              <div style={{fontSize:10, color:'var(--ink-faint)'}}>{it.th}</div>
            </span>
          </div>
        ))}
      </div>

      <div style={{flex:1}}/>
      <div style={{borderTop:'1.5px dashed var(--rule)', paddingTop:8, fontSize:11, color:'var(--ink-faint)'}}>
        <div>👤 {role || 'ภญ. กชกร'}</div>
        <div className="anon-toggle" style={{marginTop:6, fontSize:10}}>
          <span className="dot" style={{background: anonymous ? 'var(--warn)' : 'var(--teal-deep)'}}/>
          {anonymous ? 'นิรนาม ON' : 'Anon: off'}
        </div>
      </div>
    </div>
  );
}

// Patient banner — shows different states for anon mode
function PatientBanner({ anonymous = false, hn = "HN-65-00428", visit = "OPD-2026-0142" }) {
  return (
    <div style={{display:'flex', alignItems:'center', gap:12, padding:'10px 14px', borderBottom:'1.5px solid var(--rule)', background:'var(--paper)'}}>
      <div style={{width:42, height:42, borderRadius:'50%', border:'1.5px solid var(--rule)', background: anonymous ? 'var(--ink)' : 'var(--pink)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:700, color: anonymous ? 'var(--bg)' : 'var(--ink)'}}>
        {anonymous ? '••' : 'NP'}
      </div>
      <div style={{flex:1}}>
        <div style={{fontSize:13, fontWeight:700, fontFamily: anonymous ? 'JetBrains Mono, monospace' : undefined}}>
          {anonymous ? `Patient #${hn.slice(-5)}` : 'นภัสสร พ. (Naphatsorn P.)'}
        </div>
        <div style={{fontSize:11, color:'var(--ink-faint)', display:'flex', gap:14}}>
          <span className="mono">{hn}</span>
          <span>{anonymous ? 'Age 24F' : 'Female · 24y · 14 Mar 2002'}</span>
          <span className="mono">Visit: {visit}</span>
          <span style={{color:'var(--warn)', fontWeight:700}}>⚠ Allergy: Penicillin, Sulfa</span>
        </div>
      </div>
      <div style={{display:'flex', gap:6}}>
        <span className="wf-chip teal">Q-A12 · waited 04:21</span>
        <span className="wf-chip">สิทธิ์ บัตรทอง (UC)</span>
      </div>
    </div>
  );
}

// Used by other slides
window.Atoms = { HandUnderline, SlideHeader, SlideTitle, Note, VarTabs, AppFrame, Sidebar, PatientBanner };
Object.assign(window, { HandUnderline, SlideHeader, SlideTitle, Note, VarTabs, AppFrame, Sidebar, PatientBanner, FreehandBox });

// A "free-hand notes" placeholder — sketched lines suggesting drawing/writing surface
function FreehandBox({ label = "Free-hand notes · จดเพิ่มเติม", height = 80, sample, compact = false, color = "var(--teal-deep)" }) {
  // sample = handwritten-style sample text to render inside (uses Patrick Hand)
  const lines = [];
  const lineGap = compact ? 12 : 16;
  const startY = compact ? 18 : 22;
  const count = Math.max(2, Math.floor((height - startY) / lineGap));
  for (let i = 0; i < count; i++) lines.push(startY + i * lineGap);

  return (
    <div className="wf-card" style={{padding: compact ? 6 : 8, position:'relative', background:'var(--paper)'}}>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:10, color:'var(--ink-faint)', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom: compact ? 2 : 4}}>
        <span>✎ {label}</span>
        <span style={{display:'flex', gap:4, alignItems:'center'}}>
          <span style={{width:8, height:8, borderRadius:'50%', background:color, border:'1px solid var(--rule)'}}/>
          <span>pen</span>
        </span>
      </div>
      <div style={{position:'relative', height, background:`repeating-linear-gradient(transparent 0 ${lineGap-1}px, rgba(31,29,27,0.10) ${lineGap-1}px ${lineGap}px)`, backgroundPosition:`0 ${startY-2}px`, borderRadius:3, overflow:'hidden'}}>
        {sample && (
          <div style={{position:'absolute', inset:0, padding:'2px 6px', fontFamily:'"Patrick Hand", "Caveat", cursive', fontSize: compact ? 13 : 14, color:'var(--ink)', lineHeight:`${lineGap}px`, whiteSpace:'pre-wrap'}}>{sample}</div>
        )}
        {/* a tiny squiggle hint when no sample */}
        {!sample && (
          <svg width="100%" height={height} style={{position:'absolute', inset:0, opacity:0.35}}>
            <path d={`M8 ${startY+4} q 18 -6, 36 0 t 36 0 t 36 0`} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </svg>
        )}
      </div>
    </div>
  );
}
