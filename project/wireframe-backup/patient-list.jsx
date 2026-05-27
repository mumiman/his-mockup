// Patient List — shared queue board, every role can see who's where
// Stages mirror the user-journey rail in the Sidebar.

function PatientListSlide() {
  // Demo cohort — 14 patients across stages
  const patients = [
    {q:'A12', hn:'••428', name:'นภัสสร พ.', age:'24F', stage:'Doctor',   wait:'04:21', sla:'ok',   risk:'HIGH', alerts:['allergy'], note:'ตกขาวผิดปกติ', anon:false},
    {q:'A13', hn:'••109', name:'Patient #00109', age:'31M', stage:'Doctor', wait:'12:08', sla:'warn', risk:'MED',  alerts:[],         note:'แผลที่อวัยวะเพศ', anon:true},
    {q:'A14', hn:'••772', name:'อนุสรณ์ ก.', age:'42M', stage:'Lab',      wait:'02:45', sla:'ok',   risk:'LOW',  alerts:[],         note:'follow-up VDRL', anon:false},
    {q:'A15', hn:'••051', name:'Patient #00051', age:'19F', stage:'Nurse',  wait:'00:48', sla:'ok',   risk:'HIGH', alerts:['preg?'],  note:'PEP request', anon:true},
    {q:'A16', hn:'••893', name:'Daniel R.',     age:'36M', stage:'Records', wait:'00:12', sla:'ok',   risk:'—',    alerts:['intl'],   note:'walk-in screen', anon:false},
    {q:'A17', hn:'••204', name:'Patient #00204', age:'28F', stage:'Pharmacy', wait:'01:32', sla:'ok',   risk:'MED',  alerts:['allergy'], note:'doxy 100 BID', anon:true},
    {q:'A18', hn:'••661', name:'พิมพ์ใจ ส.',   age:'27F', stage:'Cashier', wait:'00:21', sla:'ok',   risk:'LOW',  alerts:[],         note:'paid 480฿', anon:false},
    {q:'A19', hn:'••318', name:'สมศักดิ์ บ.',   age:'45M', stage:'Doctor',  wait:'18:55', sla:'over', risk:'HIGH', alerts:['HIV+'],   note:'recurrent', anon:false},
    {q:'A20', hn:'••502', name:'Patient #00502', age:'22M', stage:'Nurse',   wait:'06:14', sla:'warn', risk:'MED',  alerts:[],         note:'urethritis', anon:true},
    {q:'A21', hn:'••117', name:'กฤษณา จ.',     age:'33F', stage:'Lab',      wait:'08:02', sla:'warn', risk:'MED',  alerts:[],         note:'NAAT pending', anon:false},
    {q:'A22', hn:'••449', name:'Patient #00449', age:'29M', stage:'Pharmacy',wait:'00:55', sla:'ok',   risk:'LOW',  alerts:[],         note:'azithro 1g', anon:true},
    {q:'A23', hn:'••608', name:'วิภาดา น.',     age:'26F', stage:'Doctor',   wait:'09:48', sla:'warn', risk:'HIGH', alerts:['preg'],   note:'PV exam', anon:false},
    {q:'A24', hn:'••733', name:'Tomás L.',     age:'34M', stage:'Records',  wait:'00:04', sla:'ok',   risk:'—',    alerts:['intl'],   note:'new HN', anon:false},
    {q:'A25', hn:'••080', name:'Patient #00080', age:'30F', stage:'Cashier', wait:'00:38', sla:'ok',   risk:'LOW',  alerts:[],         note:'free (anon prog)', anon:true},
  ];

  const stages = [
    {k:'Records',  th:'เวชระเบียน',     icon:'1'},
    {k:'Nurse',    th:'พยาบาลคัดกรอง',  icon:'2'},
    {k:'Doctor',   th:'แพทย์',           icon:'3'},
    {k:'Lab',      th:'ห้องปฏิบัติการ',  icon:'4'},
    {k:'Pharmacy', th:'เภสัชกร',         icon:'5'},
    {k:'Cashier',  th:'การเงิน',         icon:'6'},
  ];

  const counts = Object.fromEntries(stages.map(s => [s.k, patients.filter(p => p.stage === s.k).length]));
  const total = patients.length;
  const slaOver = patients.filter(p => p.sla === 'over').length;
  const slaWarn = patients.filter(p => p.sla === 'warn').length;

  const slaColor = (s) => s === 'over' ? 'var(--warn)' : s === 'warn' ? 'oklch(70% 0.14 75)' : 'var(--teal-deep)';
  const riskColor = (r) => r === 'HIGH' ? 'var(--warn)' : r === 'MED' ? 'oklch(70% 0.14 75)' : 'var(--ink-faint)';

  return (
    <>
      <SlideHeader section="Shared screen · Patient List"/>
      <div style={{paddingTop:60, height:'100%', display:'flex', flexDirection:'column'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Shared across all roles</div>
            <h1 className="slide-title" style={{fontSize:42}}>Patient List · who's where, right now.</h1>
            <div className="slide-title-th" style={{color:'var(--ink-soft)', marginTop:4}}>รายชื่อผู้ป่วย — ทุกบทบาทเห็นว่าใครอยู่สถานีไหน</div>
            <HandUnderline width={420}/>
          </div>
          <div style={{display:'flex', gap:18, alignItems:'flex-end'}}>
            <div style={{textAlign:'center'}}>
              <div className="hand" style={{fontSize:46, lineHeight:0.9, color:'var(--pink-deep)'}}>{total}</div>
              <div style={{fontSize:11, color:'var(--ink-faint)', textTransform:'uppercase', letterSpacing:'0.08em'}}>in clinic</div>
            </div>
            <div style={{textAlign:'center'}}>
              <div className="hand" style={{fontSize:46, lineHeight:0.9, color:'var(--warn)'}}>{slaOver}</div>
              <div style={{fontSize:11, color:'var(--ink-faint)', textTransform:'uppercase', letterSpacing:'0.08em'}}>SLA over</div>
            </div>
            <div style={{textAlign:'center'}}>
              <div className="hand" style={{fontSize:46, lineHeight:0.9, color:'oklch(70% 0.14 75)'}}>{slaWarn}</div>
              <div style={{fontSize:11, color:'var(--ink-faint)', textTransform:'uppercase', letterSpacing:'0.08em'}}>at risk</div>
            </div>
          </div>
        </div>

        <AppFrame title="PATTAYARAK · PATIENT LIST" height={690}>
          <Sidebar active="PatientList"/>
          <div style={{flex:1, display:'flex', flexDirection:'column', minWidth:0}}>
            {/* toolbar */}
            <div style={{padding:'10px 14px', borderBottom:'1.5px solid var(--rule)', background:'var(--paper)', display:'flex', gap:10, alignItems:'center'}}>
              <div className="wf-input" style={{flex:1, maxWidth:340}}>
                <span style={{fontSize:11, color:'var(--ink-faint)'}}>⌕</span>
                <span style={{color:'var(--ink-faint)', fontSize:12}}>ค้นหา · HN, ชื่อ, queue, Smart Card</span>
              </div>
              <span className="wf-chip pink">Today · 30 Apr 2026</span>
              <span className="wf-chip">All stages</span>
              <span className="wf-chip">SLA: any</span>
              <div style={{flex:1}}/>
              <span className="wf-chip teal">⟲ Auto-refresh 30s</span>
              <button className="wf-btn">Kanban view</button>
              <button className="wf-btn primary">+ New visit</button>
            </div>

            {/* stage strip — counts + flow */}
            <div style={{padding:'12px 14px', borderBottom:'1.5px solid var(--rule)', background:'var(--bg)', display:'flex', alignItems:'center', gap:6}}>
              {stages.map((s, i) => (
                <React.Fragment key={s.k}>
                  <div className="wf-card" style={{padding:'8px 12px', minWidth:120, flex:1, background:'var(--paper)'}}>
                    <div style={{display:'flex', alignItems:'center', gap:8}}>
                      <div style={{width:22, height:22, borderRadius:'50%', border:'1.5px solid var(--rule)', background:'var(--pink)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, fontFamily:'JetBrains Mono, monospace'}}>{s.icon}</div>
                      <div style={{flex:1, minWidth:0}}>
                        <div style={{fontSize:12, fontWeight:600}}>{s.k}</div>
                        <div style={{fontSize:10, color:'var(--ink-faint)'}}>{s.th}</div>
                      </div>
                      <div className="hand" style={{fontSize:28, color:'var(--ink)', lineHeight:1}}>{counts[s.k]}</div>
                    </div>
                  </div>
                  {i < stages.length - 1 && <div style={{fontSize:18, color:'var(--ink-faint)'}}>→</div>}
                </React.Fragment>
              ))}
            </div>

            {/* patient table */}
            <div style={{flex:1, overflow:'hidden', display:'flex', flexDirection:'column'}}>
              <table className="wf-table" style={{flex:'0 0 auto'}}>
                <thead>
                  <tr>
                    <th style={{width:60}}>Q</th>
                    <th style={{width:80}}>HN</th>
                    <th>Patient · ผู้ป่วย</th>
                    <th style={{width:60}}>Age</th>
                    <th style={{width:140}}>Stage progress</th>
                    <th style={{width:80}}>Wait</th>
                    <th style={{width:70}}>SLA</th>
                    <th style={{width:70}}>Risk</th>
                    <th style={{width:120}}>Flags</th>
                    <th>CC · note</th>
                  </tr>
                </thead>
              </table>
              <div style={{flex:1, overflow:'auto'}}>
                <table className="wf-table">
                  <tbody>
                    {patients.map(p => {
                      const stageIdx = stages.findIndex(s => s.k === p.stage);
                      return (
                        <tr key={p.q} style={{background: p.sla === 'over' ? 'oklch(96% 0.04 25)' : (p.q === 'A12' ? 'var(--pink)' : 'var(--paper)')}}>
                          <td style={{width:60, fontWeight:700}}>{p.q}</td>
                          <td style={{width:80}}>{p.hn}</td>
                          <td style={{fontFamily: p.anon ? 'JetBrains Mono, monospace' : undefined}}>
                            {p.anon ? <span style={{color:'var(--ink)'}}>{p.name}</span> : p.name}
                            {p.anon && <span className="wf-chip" style={{marginLeft:6, fontSize:9, padding:'0 6px', background:'var(--ink)', color:'var(--bg)', border:'none'}}>นิรนาม</span>}
                          </td>
                          <td style={{width:60}}>{p.age}</td>
                          <td style={{width:140}}>
                            <div style={{display:'flex', gap:2}}>
                              {stages.map((s, i) => (
                                <div key={s.k} style={{
                                  flex:1, height:8, borderRadius:2,
                                  border:'1px solid var(--rule)',
                                  background: i < stageIdx ? 'var(--teal-deep)' : i === stageIdx ? 'var(--pink-deep)' : 'var(--paper)',
                                }} title={s.k}/>
                              ))}
                            </div>
                            <div style={{fontSize:9, color:'var(--ink-faint)', marginTop:2}}>{p.stage} · step {stageIdx+1}/6</div>
                          </td>
                          <td style={{width:80, fontFamily:'JetBrains Mono, monospace'}}>{p.wait}</td>
                          <td style={{width:70}}>
                            <span className="wf-chip" style={{fontSize:10, padding:'1px 6px', background: slaColor(p.sla), color:'var(--paper)', border:'none'}}>
                              {p.sla.toUpperCase()}
                            </span>
                          </td>
                          <td style={{width:70, color: riskColor(p.risk), fontWeight:700}}>{p.risk}</td>
                          <td style={{width:120}}>
                            <div style={{display:'flex', gap:3, flexWrap:'wrap'}}>
                              {p.alerts.includes('allergy') && <span className="wf-chip warn" style={{fontSize:9, padding:'0 5px'}}>⚠ allergy</span>}
                              {p.alerts.includes('HIV+') && <span className="wf-chip" style={{fontSize:9, padding:'0 5px', background:'var(--pink)'}}>HIV+</span>}
                              {p.alerts.includes('preg') && <span className="wf-chip" style={{fontSize:9, padding:'0 5px', background:'var(--teal)'}}>preg</span>}
                              {p.alerts.includes('preg?') && <span className="wf-chip" style={{fontSize:9, padding:'0 5px', background:'var(--teal)'}}>preg?</span>}
                              {p.alerts.includes('intl') && <span className="wf-chip" style={{fontSize:9, padding:'0 5px'}}>intl</span>}
                            </div>
                          </td>
                          <td style={{color:'var(--ink-soft)'}}>{p.note}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* footer */}
            <div style={{padding:'8px 14px', borderTop:'1.5px solid var(--rule)', background:'var(--paper)', fontSize:11, color:'var(--ink-faint)', display:'flex', justifyContent:'space-between'}}>
              <span>Live board · auto-updates from each station's queue · last refresh 11s ago</span>
              <span className="mono">{total} active · {slaOver} overdue · {slaWarn} warn</span>
            </div>
          </div>
        </AppFrame>

        <Note top={210} left={70} width={170} arrow="down-left">Stage flow strip — same icons + order as the journey rail; click to filter</Note>
        <Note top={520} right={60} width={180} arrow="up-right">Highlighted row = patient currently in your station's queue</Note>
        <Note top={420} right={300} width={170} arrow="up-right">Six-segment progress bar — at-a-glance "how far through the visit?"</Note>
      </div>
    </>
  );
}

window.PatientListSlide = PatientListSlide;
Object.assign(window, { PatientListSlide });
