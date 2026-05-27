// Lo-fi wireframe kit for HIS Nurse Intake design exploration
// Grayscale + 1 accent (red for annotations); ALL grayscale primitives.

const C = {
  ink: '#1a1a1a', soft: '#444', mute: '#777', faint: '#9c9c9c',
  line: '#cfcfcf', lineLt: '#e5e5e5', surface: '#fafafa', white: '#fff',
  prefill: '#fffbe6', prefillBd: '#e8d97a',
  risk: '#fff0ee', riskBd: '#e0a8a0', riskInk: '#a83227',
  ok: '#3a8064', okBd: '#bcd9c9', okBg: '#eef6f1',
  annot: '#c83a3a',
};

const F = `'IBM Plex Sans Thai', system-ui, -apple-system, sans-serif`;
const FM = `'IBM Plex Mono', ui-monospace, monospace`;

// Sticker-style outer frame for any wireframe screen
function WScreen({ title, sub, children, w = 1280 }) {
  return (
    <div style={{ width: w, background: C.white, border: `1.5px solid ${C.ink}`, fontFamily: F, color: C.ink, fontSize: 13, lineHeight: 1.45 }}>
      <div style={{ padding: '14px 22px', borderBottom: `1.5px solid ${C.ink}`, background: C.surface, display: 'flex', alignItems: 'baseline', gap: 14 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: C.mute }}>WIREFRAME · LO-FI</div>
        <div style={{ flex: 1 }}/>
        <div style={{ fontSize: 13, fontWeight: 600 }}>{title}</div>
        {sub && <div style={{ fontSize: 11, color: C.mute }}>{sub}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}

// Sticky patient banner (consistent across all screens)
function WPatientHeader({ state = 'followup', overrides = {} }) {
  const isNew = state === 'new';
  const name = isNew ? 'นภัสสร พ.' : 'นภัสสร พ.';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 22px', borderBottom: `1px solid ${C.line}`, background: C.surface }}>
      <div style={{ width: 42, height: 42, border: `1.5px solid ${C.ink}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>นภ</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{name} <span style={{ fontSize: 11, fontWeight: 500, color: C.mute, marginLeft: 6 }}>F · 24y · DOB 14 มี.ค. 2545</span></div>
        <div style={{ fontSize: 11, color: C.soft, display: 'flex', gap: 14, marginTop: 2 }}>
          <span style={{ fontFamily: FM }}>HN 650428</span>
          <span style={{ fontFamily: FM }}>Visit OPD-2026-0142</span>
          <span>บัตรทอง (UC)</span>
          {!isNew && <span style={{ color: C.riskInk, fontWeight: 600 }}>⚠ แพ้ Penicillin · Sulfa</span>}
          {!isNew && <span>เคยมา 4 ครั้ง · ครั้งล่าสุด 14 ก.พ. 2569</span>}
          {isNew && <span style={{ color: C.mute, fontStyle: 'italic' }}>ผู้ป่วยใหม่ · first visit</span>}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <WBtn>นิรนาม</WBtn>
        <WBtn>📅 พ.ศ.</WBtn>
        <div style={{ fontSize: 10, color: C.mute, padding: '4px 8px', border: `1px dashed ${C.line}`, borderRadius: 4 }}>
          บันทึกล่าสุด 09:42:18
          <div style={{ color: C.ok, fontWeight: 600 }}>● auto-save ON</div>
        </div>
      </div>
    </div>
  );
}

function WBtn({ children, primary, ghost, sm, danger }) {
  return (
    <button style={{
      fontFamily: F, fontSize: sm ? 11 : 12, fontWeight: 600,
      padding: sm ? '4px 10px' : '7px 14px',
      border: `1.5px solid ${primary ? C.ink : danger ? C.riskInk : C.line}`,
      background: primary ? C.ink : ghost ? 'transparent' : C.white,
      color: primary ? C.white : danger ? C.riskInk : C.ink,
      borderRadius: 4, cursor: 'pointer',
    }}>{children}</button>
  );
}

// Section accordion header — open or collapsed
function WSection({ letter, title, status, children, sub, open = true, count }) {
  const stColor = status === 'done' ? C.ok : status === 'partial' ? '#b8842a' : C.faint;
  const stLabel = status === 'done' ? '✓ ครบ' : status === 'partial' ? '⏳ บางส่วน' : '○ ว่าง';
  return (
    <div style={{ borderBottom: `1px solid ${C.line}`, background: open ? C.white : C.surface }}>
      <div style={{ padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 30, height: 30, border: `1.5px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontFamily: FM, fontSize: 14 }}>{letter}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>{title}</div>
          {sub && <div style={{ fontSize: 11, color: C.mute, marginTop: 1 }}>{sub}</div>}
        </div>
        {count != null && <div style={{ fontSize: 11, color: C.mute, fontFamily: FM }}>{count} fields</div>}
        <div style={{ fontSize: 11, color: stColor, fontWeight: 600, padding: '3px 8px', border: `1px solid ${stColor}`, borderRadius: 4 }}>{stLabel}</div>
        <div style={{ fontSize: 16, color: C.faint }}>{open ? '−' : '+'}</div>
      </div>
      {open && <div style={{ padding: '6px 22px 22px 60px' }}>{children}</div>}
    </div>
  );
}

// Field row: label + control + optional pre-fill / hint badge
function WField({ label, hint, prefill, children, required, error, sub, w }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 14, padding: '8px 0', alignItems: 'flex-start', width: w }}>
      <div style={{ paddingTop: 4 }}>
        <div style={{ fontSize: 12, fontWeight: 600 }}>{label}{required && <span style={{ color: C.riskInk }}> *</span>}</div>
        {sub && <div style={{ fontSize: 10, color: C.mute, marginTop: 2 }}>{sub}</div>}
      </div>
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          {children}
          {prefill && <WPrefillBadge kind={prefill}/>}
        </div>
        {hint && <div style={{ fontSize: 10, color: C.mute, marginTop: 4 }}>{hint}</div>}
        {error && <div style={{ fontSize: 10, color: C.riskInk, marginTop: 4 }}>⚠ {error}</div>}
      </div>
    </div>
  );
}

function WInput({ value = '', placeholder, w = 200, mono, multiline, h, empty }) {
  const Tag = multiline ? 'div' : 'span';
  return (
    <Tag style={{
      display: 'inline-block', width: w, minHeight: multiline ? (h || 60) : 30,
      border: `1px solid ${empty ? C.line : C.soft}`,
      borderRadius: 3, padding: '6px 10px', fontFamily: mono ? FM : F, fontSize: 12,
      color: value ? C.ink : C.faint, background: C.white, lineHeight: 1.5, verticalAlign: 'middle',
    }}>{value || placeholder || '—'}</Tag>
  );
}

function WSelect({ value, w = 200, ph }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', width: w, minHeight: 30, border: `1px solid ${C.soft}`, borderRadius: 3, padding: '6px 10px', fontSize: 12, background: C.white, color: value ? C.ink : C.faint }}>
      <span>{value || ph || '— เลือก —'}</span><span style={{ color: C.faint }}>▾</span>
    </span>
  );
}

// Pre-fill / data-source badge — appears NEXT to fields auto-filled from
// previous visit or patient registry. Tap to confirm / edit.
function WPrefillBadge({ kind = 'last' }) {
  const map = {
    last: { txt: 'จากครั้งที่แล้ว', icon: '↻' },
    reg:  { txt: 'จากทะเบียน',     icon: '◇' },
    icd:  { txt: 'จาก ICD เดิม',   icon: '⚕' },
    auto: { txt: 'คำนวณอัตโนมัติ', icon: '∑' },
    user: { txt: 'จาก login',      icon: '◉' },
  };
  const m = map[kind] || map.last;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, padding: '2px 8px', border: `1px solid ${C.prefillBd}`, background: C.prefill, color: '#7a5f10', borderRadius: 999, fontWeight: 600 }}>
      <span>{m.icon}</span>{m.txt}
    </span>
  );
}

function WChip({ on, dim, accent, children, count }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 11px',
      border: `${on ? 1.5 : 1}px solid ${on ? C.ink : C.line}`,
      background: on ? C.ink : dim ? 'transparent' : C.white,
      color: on ? C.white : dim ? C.faint : C.soft,
      borderRadius: 999, fontSize: 12, fontWeight: on ? 600 : 500, lineHeight: 1.2,
    }}>
      {on && <span style={{ fontSize: 10 }}>✓</span>}{children}
      {count != null && <span style={{ fontSize: 10, opacity: .7 }}>({count})</span>}
    </span>
  );
}

function WChipGroup({ items, multi, label }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
      {label && <span style={{ fontSize: 11, color: C.mute, marginRight: 4 }}>{label}</span>}
      {items.map((it, i) => <WChip key={i} on={it.on} dim={it.dim}>{it.label}{it.code && <span style={{ fontFamily: FM, fontSize: 10, marginLeft: 4, opacity: .6 }}>{it.code}</span>}</WChip>)}
    </div>
  );
}

function WRadio({ on, label }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
      <span style={{ width: 14, height: 14, border: `1.5px solid ${C.ink}`, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        {on && <span style={{ width: 7, height: 7, background: C.ink, borderRadius: '50%' }}/>}
      </span>{label}
    </span>
  );
}

function WCheck({ on, label, sub }) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'flex-start', gap: 6, fontSize: 12, cursor: 'pointer' }}>
      <span style={{ width: 14, height: 14, border: `1.5px solid ${C.ink}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginTop: 1, background: on ? C.ink : C.white }}>
        {on && <span style={{ color: C.white, fontSize: 10, fontWeight: 700 }}>✓</span>}
      </span>
      <span>{label}{sub && <span style={{ color: C.mute, fontSize: 10, display: 'block' }}>{sub}</span>}</span>
    </label>
  );
}

// Quick stepper — large touch targets, type-able, default 0 dim
function WStepper({ value = 0, lg, w = 64 }) {
  const dim = value === 0;
  const sz = lg ? 36 : 28;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'stretch', border: `1.5px solid ${dim ? C.line : C.ink}`, borderRadius: 4, opacity: dim ? .55 : 1 }}>
      <button style={{ width: sz, height: sz, border: 'none', borderRight: `1px solid ${C.line}`, background: 'transparent', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>−</button>
      <span style={{ width: w, height: sz, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FM, fontSize: 14, fontWeight: 700, background: C.white }}>{value}</span>
      <button style={{ width: sz, height: sz, border: 'none', borderLeft: `1px solid ${C.line}`, background: 'transparent', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>+</button>
    </span>
  );
}

// Pre-fill confirm card — wraps prior-visit data, asks nurse to confirm/edit
function WPrefillCard({ title, items, onConfirm, sub }) {
  return (
    <div style={{ padding: '12px 14px', background: C.prefill, border: `1.5px solid ${C.prefillBd}`, borderRadius: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#7a5f10', textTransform: 'uppercase', letterSpacing: .5 }}>↻ {title}</span>
        {sub && <span style={{ fontSize: 10, color: '#9b7f2c', fontStyle: 'italic' }}>{sub}</span>}
        <div style={{ flex: 1 }}/>
        <WBtn sm>แก้ไข</WBtn>
        <WBtn sm primary>ยืนยัน</WBtn>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
        {items.map((it, i) => (
          <div key={i} style={{ display: 'flex', gap: 8 }}>
            <span style={{ width: 130, color: C.mute }}>{it.k}</span>
            <span style={{ flex: 1, fontWeight: 500 }}>{it.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Risk summary banner — auto-computed from B+C, nurse confirms
function WRiskBanner({ items, level = 'high' }) {
  const c = level === 'high' ? { bg: C.risk, bd: C.riskBd, ink: C.riskInk, label: 'ความเสี่ยงสูง · HIGH RISK' }
          : level === 'med'  ? { bg: '#fff7e6', bd: '#dcb273', ink: '#7d4e0c', label: 'ความเสี่ยงปานกลาง · MEDIUM' }
          :                    { bg: C.okBg,  bd: C.okBd,   ink: C.ok,        label: 'ไม่พบความเสี่ยง 6 ข้อ · NO RISK FLAGGED' };
  return (
    <div style={{ padding: '14px 16px', background: c.bg, border: `2px solid ${c.bd}`, borderRadius: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: items.length ? 10 : 0 }}>
        <span style={{ fontSize: 18 }}>{level === 'high' ? '⚠' : level === 'med' ? '!' : '✓'}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: c.ink, textTransform: 'uppercase', letterSpacing: .5 }}>ระบบตรวจพบ · AUTO-DETECTED</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>{c.label}</div>
        </div>
        <WBtn sm>เพิ่มข้อ</WBtn>
        <WBtn sm primary>ยืนยัน</WBtn>
      </div>
      {items.length > 0 && (
        <ol style={{ margin: 0, paddingLeft: 22, fontSize: 12, color: C.soft, lineHeight: 1.7 }}>
          {items.map((it, i) => (
            <li key={i}>
              <strong style={{ color: C.ink }}>{it.text}</strong>
              {it.from && <span style={{ color: C.mute, marginLeft: 6, fontSize: 11 }}>← {it.from}</span>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

// Body diagram — schematic person, tappable zones reveal symptom chips
function WBodyDiagram({ active = [], showSymptoms = true }) {
  const Z = (label, zone, x, y, w, h) => {
    const on = active.includes(zone);
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={6}
          fill={on ? C.ink : 'transparent'}
          stroke={on ? C.ink : C.line} strokeWidth={1.5} strokeDasharray={on ? '0' : '4 3'}/>
        <text x={x + w/2} y={y + h/2 + 4} textAnchor="middle" fontSize="9"
          fill={on ? C.white : C.mute} fontFamily={F} fontWeight={on ? 700 : 500}>{label}</text>
      </g>
    );
  };
  return (
    <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
      <svg width={200} height={340} viewBox="0 0 200 340" style={{ flex: '0 0 auto' }}>
        {/* Head */}
        <circle cx={100} cy={36} r={26} fill="none" stroke={C.line} strokeWidth={1.5}/>
        {/* Body outline */}
        <path d="M 70 60 L 130 60 L 142 110 L 150 200 L 138 280 L 120 320 L 80 320 L 62 280 L 50 200 L 58 110 Z"
          fill="none" stroke={C.line} strokeWidth={1.5}/>
        {/* Arms */}
        <path d="M 60 110 L 36 200 L 30 250" fill="none" stroke={C.line} strokeWidth={1.5}/>
        <path d="M 140 110 L 164 200 L 170 250" fill="none" stroke={C.line} strokeWidth={1.5}/>
        {/* Tappable zones */}
        {Z('Oropharyngeal', 'oro', 78, 26, 44, 22)}
        {Z('Skin', 'skin', 12, 100, 40, 22)}
        {Z('Genital', 'genital', 76, 220, 48, 22)}
        {Z('Anal', 'anal', 76, 252, 48, 22)}
        {Z('Urethral', 'urethral', 76, 188, 48, 22)}
      </svg>
      {showSymptoms && (
        <div style={{ flex: 1, padding: 12, border: `1px dashed ${C.line}`, borderRadius: 4, minHeight: 200 }}>
          <div style={{ fontSize: 11, color: C.mute, marginBottom: 8 }}>กดบนรูปร่างกายเพื่อเปิดอาการของโซนนั้น · selected zones:</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {active.length === 0 ? <span style={{ fontSize: 11, color: C.faint, fontStyle: 'italic' }}>ยังไม่เลือกโซน</span> :
              active.map(z => <WChip key={z} on>{z}</WChip>)}
          </div>
          {active.includes('genital') && (
            <div style={{ borderTop: `1px solid ${C.lineLt}`, paddingTop: 8, marginTop: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 6 }}>Genital — เลือกอาการ</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {[{ l: 'แผล', on: true }, { l: 'ก้อน-ตุ่ม' }, { l: 'ผื่น' }, { l: 'บวม' }, { l: 'ตกขาวผิดปกติ', on: true }].map((s, i) =>
                  <WChip key={i} on={s.on}>{s.l}</WChip>)}
              </div>
            </div>
          )}
          {active.includes('urethral') && (
            <div style={{ borderTop: `1px solid ${C.lineLt}`, paddingTop: 8, marginTop: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 6 }}>Urethral · ปัสสาวะแสบขัด / มีหนอง</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {['แสบขัด', 'มีหนอง', 'ปวด', 'เลือดออก'].map(s => <WChip key={s}>{s}</WChip>)}
                <WBtn sm>+ Run ID EGASP</WBtn>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Combobox + quick-pick — replaces the 27-item dropdown
function WCombobox({ q, suggestions = [], picked = [], top = [] }) {
  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', border: `1.5px solid ${C.ink}`, borderRadius: 4, background: C.white }}>
        <span style={{ color: C.faint, fontSize: 14 }}>🔍</span>
        <span style={{ flex: 1, fontSize: 12, color: q ? C.ink : C.faint }}>{q || 'พิมพ์เพื่อค้น เช่น "กะทันหัน", "ไว้ใจ"'}</span>
        <span style={{ fontSize: 10, color: C.mute }}>เลือกได้หลายข้อ</span>
      </div>
      {top.length > 0 && (
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 10, color: C.mute, textTransform: 'uppercase', letterSpacing: .4, marginBottom: 5 }}>⚡ ใช้บ่อย · TOP 5</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {top.map((t, i) => <WChip key={i} on={t.on}>{t.l}</WChip>)}
          </div>
        </div>
      )}
      {picked.length > 0 && (
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 10, color: C.mute, textTransform: 'uppercase', letterSpacing: .4, marginBottom: 5 }}>เลือกแล้ว</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {picked.map((p, i) => <WChip key={i} on>{p} ×</WChip>)}
          </div>
        </div>
      )}
    </div>
  );
}

// Annotation pin — numbered red callout in lo-fi style
function WAnnot({ n, children, w = 220 }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '10px 12px', background: '#fff', border: `1.5px solid ${C.annot}`, borderRadius: 4, width: w, fontSize: 11, lineHeight: 1.5 }}>
      <span style={{ flex: '0 0 auto', width: 22, height: 22, borderRadius: '50%', background: C.annot, color: C.white, fontWeight: 700, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n}</span>
      <span>{children}</span>
    </div>
  );
}

// Sidebar progress (sections A B C with completion state)
function WProgressNav({ active = 'A', states = { A: 'partial', B: 'empty', C: 'empty' } }) {
  const sections = [
    { k: 'A', t: 'ซักประวัติ', sub: '8 หัวข้อ' },
    { k: 'B', t: 'ความเสี่ยง 1', sub: 'ประเภท · LSI' },
    { k: 'C', t: 'ความเสี่ยง 2', sub: '3 เดือนก่อน · สรุป' },
  ];
  return (
    <div style={{ width: 200, padding: 18, borderRight: `1px solid ${C.line}`, background: C.surface, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: C.mute, textTransform: 'uppercase', letterSpacing: .5 }}>Section progress</div>
      {sections.map(s => {
        const on = active === s.k;
        const st = states[s.k];
        return (
          <div key={s.k} style={{ display: 'flex', gap: 10, padding: 10, background: on ? C.white : 'transparent', border: `1.5px solid ${on ? C.ink : 'transparent'}`, borderRadius: 4, cursor: 'pointer' }}>
            <div style={{ width: 26, height: 26, border: `1.5px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontFamily: FM, background: st === 'done' ? C.ink : C.white, color: st === 'done' ? C.white : C.ink }}>{st === 'done' ? '✓' : s.k}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{s.t}</div>
              <div style={{ fontSize: 10, color: C.mute }}>{s.sub}</div>
              <div style={{ fontSize: 10, marginTop: 3, color: st === 'done' ? C.ok : st === 'partial' ? '#b8842a' : C.faint, fontWeight: 600 }}>
                {st === 'done' ? '✓ ครบ' : st === 'partial' ? '⏳ บางส่วน' : '○ ว่างเปล่า'}
              </div>
            </div>
          </div>
        );
      })}
      <div style={{ borderTop: `1px dashed ${C.line}`, paddingTop: 12, marginTop: 4, fontSize: 10, color: C.mute, lineHeight: 1.5 }}>
        <div style={{ fontWeight: 700, color: C.soft, marginBottom: 4 }}>เป้าหมาย</div>
        <div>≤ 90 วินาที สำหรับเคส follow-up</div>
        <div style={{ marginTop: 4, fontFamily: FM, fontSize: 11, color: C.ink }}>⏱ 47 วินาที</div>
      </div>
    </div>
  );
}

// Footer: save status + next-step CTA
function WFooter({ next = 'F4 · ตรวจร่างกาย' }) {
  return (
    <div style={{ padding: '14px 22px', borderTop: `1.5px solid ${C.ink}`, background: C.surface, display: 'flex', alignItems: 'center', gap: 14 }}>
      <span style={{ fontSize: 11, color: C.mute }}>● บันทึกอัตโนมัติเมื่อ <span style={{ fontFamily: FM, color: C.ok, fontWeight: 600 }}>09:42:18</span> · ทุก 8 วิ</span>
      <div style={{ flex: 1 }}/>
      <span style={{ fontSize: 11, color: C.mute }}>กด <kbd style={{ fontFamily: FM, padding: '1px 5px', border: `1px solid ${C.line}`, borderRadius: 3 }}>⌘↵</kbd> ส่งต่อขั้นถัดไป</span>
      <WBtn>← ย้อน · เวชระเบียน</WBtn>
      <WBtn primary>ส่งต่อ {next} →</WBtn>
    </div>
  );
}

// Side panel: previous visit comparison
function WPrevPanel({ collapsed }) {
  if (collapsed) {
    return <div style={{ width: 28, borderLeft: `1px solid ${C.line}`, background: C.surface, display: 'flex', alignItems: 'center', justifyContent: 'center', writingMode: 'vertical-rl', fontSize: 10, color: C.mute, padding: 6, cursor: 'pointer' }}>◀ ครั้งก่อน · 14 ก.พ.</div>;
  }
  return (
    <div style={{ width: 280, borderLeft: `1px solid ${C.line}`, background: C.surface, padding: 16, fontSize: 11 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <span style={{ fontWeight: 700, fontSize: 12 }}>↻ ครั้งก่อน · 14 ก.พ. 2569</span>
        <div style={{ flex: 1 }}/>
        <span style={{ color: C.faint }}>▶</span>
      </div>
      <div style={{ fontSize: 10, color: C.mute, marginBottom: 6 }}>เทียบกับครั้งนี้ — กดเพื่อ copy field</div>
      {[
        { k: 'เหตุผลที่มา', v: 'ตรวจสุขภาพประจำ' },
        { k: 'อาการ', v: 'ตกขาว 3 วัน · มีกลิ่น' },
        { k: 'ประเภทผู้ป่วย', v: 'General · FSW' },
        { k: 'การคุมกำเนิด', v: 'ยาเม็ด' },
        { k: 'LSI', v: '7 วันที่ผ่านมา · ใช้ถุงยาง' },
        { k: 'คู่นอน 3 ด.', v: 'ประจำ ×1 · ลูกค้า ×4' },
        { k: 'สรุปเสี่ยง', v: 'ข้อ 3, 4 (sex worker · >1 คน)' },
        { k: 'Dx ครั้งก่อน', v: 'A56.0 · A54.0' },
      ].map((it, i) => (
        <div key={i} style={{ padding: '6px 0', borderBottom: i < 7 ? `1px dashed ${C.lineLt}` : 'none' }}>
          <div style={{ color: C.mute, fontSize: 10 }}>{it.k}</div>
          <div style={{ fontSize: 11, fontWeight: 500, marginTop: 1 }}>{it.v}</div>
        </div>
      ))}
    </div>
  );
}

// Lo-fi label (caps · annotation style)
function WHeading({ children, sub, mt = 0 }) {
  return (
    <div style={{ marginTop: mt, marginBottom: 8 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: C.soft, letterSpacing: .5, textTransform: 'uppercase' }}>{children}</div>
      {sub && <div style={{ fontSize: 11, color: C.mute, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

// LSI entry card (one row of "last sexual intercourse" details — repeatable)
function WLSIEntry({ idx, time, condom, partner, sex, reason }) {
  return (
    <div style={{ padding: 12, border: `1px solid ${C.line}`, borderRadius: 4, background: C.surface, marginBottom: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', background: C.ink, color: C.white, borderRadius: 3 }}>#{idx}</span>
        <span style={{ fontSize: 11, color: C.mute }}>เมื่อ</span>
        <WStepper value={time.n} w={36}/>
        <WChipGroup items={[{ label: 'วัน', on: time.unit === 'd' }, { label: 'สัปดาห์', on: time.unit === 'w' }, { label: 'เดือน', on: time.unit === 'm' }]}/>
        <div style={{ flex: 1 }}/>
        <span style={{ fontSize: 11, color: C.mute, cursor: 'pointer' }}>✕ ลบ</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <div style={{ fontSize: 11, color: C.mute, marginBottom: 4 }}>ใช้ถุงยาง</div>
          <WChipGroup items={[{ label: 'ใช้', on: condom === 'y' }, { label: 'ไม่ใช้', on: condom === 'n' }]}/>
          {condom === 'n' && reason && (
            <div style={{ marginTop: 8, padding: 8, border: `1px dashed ${C.line}`, borderRadius: 4 }}>
              <div style={{ fontSize: 10, color: C.mute, marginBottom: 4 }}>เหตุผลที่ไม่ใช้</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {reason.map((r, i) => <WChip key={i} on>{r}</WChip>)}
              </div>
            </div>
          )}
        </div>
        <div>
          <div style={{ fontSize: 11, color: C.mute, marginBottom: 4 }}>ประเภทคู่</div>
          <WChipGroup items={[
            { label: 'สามี/ภรรยา' },
            { label: 'คู่ประจำ', on: partner === 'reg' },
            { label: 'คู่ชั่วคราว' },
            { label: 'sex worker' },
            { label: 'ลูกค้าประจำ' },
            { label: 'ลูกค้าชั่วคราว', on: partner === 'cust' },
            { label: 'ไม่ทราบ' },
          ]}/>
          <div style={{ fontSize: 11, color: C.mute, marginTop: 8, marginBottom: 4 }}>เพศของคู่</div>
          <WChipGroup items={[
            { label: 'ชาย', on: sex.includes('m') },
            { label: 'หญิง', on: sex.includes('f') },
            { label: 'TG', on: sex.includes('tg') },
            { label: 'TS', on: sex.includes('ts') },
          ]}/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  C, F, FM,
  WScreen, WPatientHeader, WBtn, WSection, WField, WInput, WSelect,
  WPrefillBadge, WChip, WChipGroup, WRadio, WCheck, WStepper,
  WPrefillCard, WRiskBanner, WBodyDiagram, WCombobox, WAnnot,
  WProgressNav, WFooter, WPrevPanel, WHeading, WLSIEntry,
});
