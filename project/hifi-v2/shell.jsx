// Pattayarak HIS — App shell (sidebar + topbar + patient banner + toast/modal)

const { useState: useS, useEffect: useE, useRef: useR } = React;

// ---------- Sidebar ----------
function Sidebar() {
  const { screen, goTo, currentPatient, counts, anonymous } = useHIS();

  // For each stage, status relative to currentPatient.stage
  const activeIdx = STAGES.findIndex(s => s.k === currentPatient?.stage);

  return (
    <aside className="sidebar">
      <div className="brand">
        <img src={(window.__resources && window.__resources.logo) || "hifi/assets/pattayarak-logo.png"} alt=""/>
        <div>
          <div className="name">Pattayarak</div>
          <div className="sub">ODPC.6 Chonburi</div>
        </div>
      </div>

      <div className="sidebar-section-label">Patient flow · เส้นทางผู้ป่วย</div>
      <div className="flow-rail">
        {STAGES.map((s, i) => {
          const isCurrent = screen === s.k;
          const stageStatus = i < activeIdx ? 'done' : i === activeIdx ? 'patient' : 'pending';
          return (
            <a key={s.k} className={`flow-step ${isCurrent ? 'current' : ''} ${stageStatus}`}
               onClick={() => goTo(s.k)} role="button" tabIndex={0}>
              <div className="flow-dot">
                {stageStatus === 'done' ? <Icon name="check" size={14} color="white"/> : (i+1)}
              </div>
              <div className="flow-meta">
                <div className="flow-en">{s.en}</div>
                <div className="flow-th">{s.th}</div>
              </div>
              <div className="flow-count">{counts[s.k] ?? 0}</div>
            </a>
          );
        })}
      </div>

      <div className="sidebar-section-label" style={{marginTop:8}}>Workspace</div>
      <a className={`nav-item ${screen === 'PatientList' ? 'active' : ''}`} onClick={() => goTo('PatientList')}>
        <Icon name="list" size={18}/>
        <div style={{flex:1}}>
          <div>Patient List</div>
          <div className="nav-th">รายชื่อผู้ป่วย</div>
        </div>
      </a>
      <a className={`nav-item ${screen === 'Director' ? 'active' : ''}`} onClick={() => goTo('Director')}>
        <Icon name="dashboard" size={18}/>
        <div style={{flex:1}}>
          <div>Director</div>
          <div className="nav-th">ผู้บริหาร</div>
        </div>
      </a>
      <a className={`nav-item ${screen === 'IT' ? 'active' : ''}`} onClick={() => goTo('IT')}>
        <Icon name="server" size={18}/>
        <div style={{flex:1}}>
          <div>IT Admin</div>
          <div className="nav-th">ระบบ</div>
        </div>
      </a>

      <div className="user-card">
        <div className="avatar">{anonymous ? '••' : 'ภญ'}</div>
        <div style={{flex:1, minWidth:0}}>
          <div style={{fontSize:13, fontWeight:600, lineHeight:1.1}}>ภญ. กชกร เ.</div>
          <div style={{fontSize:11, color:'var(--ink-faint)'}}>Pharmacist · ID 00428</div>
        </div>
        <Icon name="cog" size={16} color="var(--ink-faint)"/>
      </div>
    </aside>
  );
}

// ---------- Topbar ----------
function Topbar({ crumbs }) {
  const { anonymous, setAnonymous, pushToast, screen } = useHIS();
  const [searchOpen, setSearchOpen] = useS(false);
  const [q, setQ] = useS('');

  const toggleAnon = () => {
    const next = !anonymous;
    setAnonymous(next);
    pushToast(next ? 'Anonymous mode ON · ชื่อทั้งหมดถูกซ่อน' : 'Anonymous mode OFF · กลับสู่ชื่อจริง', next ? 'warn' : 'ok');
  };

  return (
    <div className="topbar">
      <div className="crumbs">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <Icon name="chevronRight" size={12}/>}
            <span className={i === crumbs.length - 1 ? 'crumb-active' : ''}>
              {i === crumbs.length - 1 ? <strong>{c}</strong> : c}
            </span>
          </React.Fragment>
        ))}
      </div>

      <div className="search">
        <span className="search-icon"><Icon name="search" size={16}/></span>
        <input
          placeholder="ค้นหาผู้ป่วย, HN, queue, ICD-10, ยา · search anything"
          value={q} onChange={e => setQ(e.target.value)}
          onFocus={() => setSearchOpen(true)}
          onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
        />
        <kbd>⌘K</kbd>
      </div>

      <button className={`anon-toggle ${anonymous ? 'on' : ''}`} onClick={toggleAnon}>
        <Icon name={anonymous ? 'eyeOff' : 'eye'} size={14}/>
        <span>{anonymous ? 'Anon ON' : 'Anonymous'}</span>
        <span className="switch"/>
      </button>

      <button className="icon-btn" title="Notifications">
        <Icon name="bell" size={18}/>
        <span className="badge"/>
      </button>
      <button className="icon-btn" title="Settings"><Icon name="settings" size={18}/></button>
    </div>
  );
}

// ---------- Patient banner ----------
function PatientBanner({ patient, sla = true, actions = null }) {
  const { anonymous } = useHIS();
  if (!patient) return null;
  const status = slaStatus(patient.wait);
  return (
    <div className={`patient-banner ${anonymous ? 'anon' : ''}`}>
      <div className="pat-avatar">
        {anonymous ? '••' : (patient.name.split(' ')[0]?.[0] || 'P')}
      </div>
      <div style={{minWidth:0}}>
        <div className="pat-name">
          {displayName(patient, anonymous)}
          {anonymous && <span className="chip solid-ink" style={{marginLeft:10, fontSize:10, padding:'2px 8px'}}>นิรนาม</span>}
        </div>
        <div className="pat-meta">
          <span className="num">HN {displayHN(patient, anonymous)}</span>
          <span>{patient.sex} · {patient.age}y · {anonymous ? 'DOB ••••' : patient.dob}</span>
          <span className="num">Visit · {patient.visit}</span>
          <span className="chip teal" style={{marginLeft:4}}>Q-{patient.q}</span>
          <span>{patient.scheme}</span>
        </div>
      </div>
      <div className="pat-actions">
        {patient.allergies && patient.allergies.length > 0 && (
          <div className="allergy-alert">
            <Icon name="alertTriangle" size={14}/>
            แพ้ยา · {patient.allergies.join(', ')}
          </div>
        )}
        {sla && (
          <div className={`sla-timer ${status}`}>
            <span className="pulse"/>
            <Icon name="clock" size={12}/>
            <span>SLA {fmtTimer(patient.wait)}</span>
          </div>
        )}
        {actions}
      </div>
    </div>
  );
}

// ---------- Toasts ----------
function ToastStack() {
  const { toasts } = useHIS();
  return (
    <div className="toast-stack">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.kind}`}>
          <span className="ti">
            <Icon name={t.kind === 'warn' ? 'alertTriangle' : t.kind === 'ok' ? 'check' : 'alertCircle'} size={18}/>
          </span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

// ---------- Modal host ----------
function ModalHost() {
  const { modal, setModal } = useHIS();
  if (!modal) return null;
  return (
    <div className="modal-backdrop" onClick={() => modal.dismissable !== false && setModal(null)}>
      <div className={`modal ${modal.kind || ''}`} onClick={e => e.stopPropagation()}>
        {modal.content}
      </div>
    </div>
  );
}

Object.assign(window, { Sidebar, Topbar, PatientBanner, ToastStack, ModalHost });
