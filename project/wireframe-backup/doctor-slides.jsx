// Doctor's Consultation view — 3 variations

function DoctorIntro() {
  return (
    <>
      <SlideHeader section="Critical screen 01"/>
      <div style={{paddingTop:60, height:'100%', display:'flex', flexDirection:'column', justifyContent:'center'}}>
        <div className="hand" style={{fontSize:200, color:'var(--pink-deep)', lineHeight:0.85}}>01</div>
        <SlideTitle eyebrow="Critical screen · doctor" en="Doctor's consultation view." th="หน้าจอแพทย์ตรวจ · ๓ แนวทาง" sub="Combines triage notes, exam input, ICD-10 search, lab ordering, and e-prescription with macros — without the 3-screen pulls of the legacy system." underlineWidth={620}/>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:18, marginTop:32}}>
          {[
            ['A', 'Sidebar + dossier', 'Classic two-pane: persistent left nav, right column = patient dossier. Familiar, dense, keyboard-first.'],
            ['B', 'Top tabs + canvas', 'Clinical tabs across top (Hx · Exam · Dx · Orders). One canvas focuses one task at a time.'],
            ['C', 'Command palette + inline', 'Single scrolling SOAP note. Everything via "/" — order labs, dx, Rx without leaving the textarea.']
          ].map(([k, h, d]) => (
            <div key={k} className="sketch rough" style={{padding:18, background: k === 'A' ? 'var(--pink)' : k === 'B' ? 'var(--teal)' : 'var(--paper)'}}>
              <div className="hand" style={{fontSize:48, color:'var(--ink)'}}>Option {k}</div>
              <div style={{fontSize:18, fontWeight:700, marginTop:4}}>{h}</div>
              <div className="divider-h dashed"/>
              <div style={{fontSize:13, color:'var(--ink-soft)', lineHeight:1.5}}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ============ DOCTOR A — Sidebar + Dossier (compact) ============
function DoctorA({ density = 'comfortable' }) {
  return (
    <>
      <SlideHeader section="Doctor · A" role="แพทย์" showAnonToggle={true}/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Doctor · variation A</div>
            <h2 className="slide-title" style={{fontSize:44}}>Sidebar + dossier.</h2>
            <div style={{fontSize:13, color:'var(--ink-soft)'}}>Compact density · keyboard-first · everything in one frame.</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-chip pink">density: compact</span>
            <span className="wf-chip">nav: sidebar</span>
          </div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Doctor · /encounter/0142" height={840}>
          <Sidebar active="Doctor"/>
          <div style={{flex:1, display:'flex', flexDirection:'column', minWidth:0}}>
            <PatientBanner/>

            {/* Main canvas */}
            <div style={{flex:1, display:'grid', gridTemplateColumns:'1.05fr 1.4fr 1fr', gap:0, minHeight:0}}>
              {/* Col 1 — Triage + History */}
              <div style={{borderRight:'1.5px solid var(--rule)', padding:12, overflow:'hidden'}}>
                <div className="hand" style={{fontSize:22}}>Triage & history</div>
                <div className="divider-h dashed"/>
                <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:6, marginBottom:10}}>
                  {[['BP','118/76'],['HR','82'],['Temp','36.7'],['SpO₂','99%'],['RR','16'],['Wt','58']].map(([k,v]) => (
                    <div key={k} className="wf-card" style={{padding:'6px 8px'}}>
                      <div style={{fontSize:9, color:'var(--ink-faint)', textTransform:'uppercase'}}>{k}</div>
                      <div className="mono" style={{fontSize:14, fontWeight:600}}>{v}</div>
                    </div>
                  ))}
                </div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginBottom:4}}>Chief complaint</div>
                <div className="wf-card" style={{padding:8, fontSize:12, lineHeight:1.4, background:'var(--paper)', minHeight:50}}>
                  ตกขาวผิดปกติ 5 วัน · มีกลิ่น · คันบริเวณช่องคลอด<br/>
                  <span style={{color:'var(--ink-faint)'}}>Abnormal vaginal discharge × 5 days, with odor and itching.</span>
                </div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:10}}>STI risk (nurse logged)</div>
                <div style={{display:'flex', flexDirection:'column', gap:4, marginTop:4, fontSize:12}}>
                  <div style={{display:'flex', gap:6, alignItems:'center'}}><span className="cb on"/><span>Unprotected sex × 2 partners (3 mo)</span></div>
                  <div style={{display:'flex', gap:6, alignItems:'center'}}><span className="cb"/><span>IVDU</span></div>
                  <div style={{display:'flex', gap:6, alignItems:'center'}}><span className="cb"/><span>Sex work</span></div>
                  <div style={{display:'flex', gap:6, alignItems:'center'}}><span className="cb on"/><span>No condom use, last 30d</span></div>
                </div>
                <div style={{marginTop:8}}>
                  <FreehandBox label="Free-hand · บันทึกเพิ่ม" height={62} compact={true} sample={"คู่นอนต่างชาติ, ดื่มแอลกอฮอล์ก่อน\nเคยตรวจ HIV เมื่อ 6 เดือนก่อน — neg"}/>
                </div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:10}}>Underlying / Allergy</div>
                <div className="wf-card" style={{padding:8, fontSize:12, background:'oklch(96% 0.04 25)', borderColor:'var(--warn)'}}>
                  <div style={{color:'var(--warn)', fontWeight:700}}>⚠ Penicillin (rash, 2019)</div>
                  <div style={{color:'var(--warn)', fontWeight:700}}>⚠ Sulfa (anaphylaxis, 2021)</div>
                  <div style={{marginTop:4}}>· No DM / HT · No HIV (-)</div>
                </div>
              </div>

              {/* Col 2 — SOAP / exam */}
              <div style={{borderRight:'1.5px solid var(--rule)', padding:12, display:'flex', flexDirection:'column', minWidth:0}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                  <div className="hand" style={{fontSize:22}}>Consult note (SOAP)</div>
                  <div style={{display:'flex', gap:6}}>
                    <span className="wf-chip teal">macros · F2</span>
                    <span className="wf-chip">templates</span>
                  </div>
                </div>
                <div className="divider-h dashed"/>
                <div style={{display:'flex', flexDirection:'column', gap:8, flex:1, minHeight:0}}>
                  <div className="wf-card" style={{padding:8}}>
                    <div style={{fontSize:10, fontWeight:700, color:'var(--ink-faint)'}}>S — SUBJECTIVE</div>
                    <div style={{fontSize:12, marginTop:2}}>Pt c/o vaginal discharge × 5d. New partner 6 wks ago. No fever, no abd pain. LMP 2 wk ago. <span style={{background:'var(--highlight)'}}>/no-fever</span> <span style={{background:'var(--highlight)'}}>/lmp</span></div>
                  </div>
                  <div className="wf-card" style={{padding:8}}>
                    <div style={{fontSize:10, fontWeight:700, color:'var(--ink-faint)'}}>O — OBJECTIVE · Pelvic exam</div>
                    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginTop:4, fontSize:12}}>
                      <div>External: <strong>nl</strong></div>
                      <div>Cervix: <strong>friable</strong></div>
                      <div>Speculum: yellow-green discharge</div>
                      <div>Bimanual: no CMT</div>
                    </div>
                  </div>
                  <div className="wf-card" style={{padding:8, flex:1}}>
                    <div style={{display:'flex', justifyContent:'space-between'}}>
                      <span style={{fontSize:10, fontWeight:700, color:'var(--ink-faint)'}}>A — ASSESSMENT (ICD-10)</span>
                      <span style={{fontSize:10, color:'var(--ink-faint)'}}>fuzzy search — type code or text</span>
                    </div>
                    <div className="wf-input" style={{marginTop:4}}>
                      <span className="mono" style={{fontSize:12, color:'var(--ink-faint)'}}>/</span>
                      <span style={{fontSize:12}}>cervic</span>
                      <span style={{flex:1}}/>
                      <span className="mono" style={{fontSize:10, color:'var(--ink-faint)'}}>↵</span>
                    </div>
                    <div style={{marginTop:6, border:'1.5px solid var(--rule)', borderRadius:4, background:'var(--paper)', maxHeight:140}}>
                      {[
                        ['N72','Inflammatory disease of cervix uteri', true],
                        ['N76.0','Acute vaginitis', false],
                        ['A54.0','Gonococcal inf. of lower GU tract w/o periurethral abscess', false],
                        ['A56.0','Chlamydial inf. of lower GU tract', false],
                      ].map(([c, n, hl], i) => (
                        <div key={i} style={{display:'flex', gap:10, padding:'6px 10px', borderBottom: i < 3 ? '1px dashed var(--grid)' : 'none', background: hl ? 'var(--pink)' : 'transparent', fontSize:12}}>
                          <span className="mono" style={{fontWeight:700, minWidth:50}}>{c}</span>
                          <span style={{flex:1}}>{n}</span>
                          {hl && <span className="mono" style={{fontSize:10, color:'var(--ink-faint)'}}>↵ to add</span>}
                        </div>
                      ))}
                    </div>
                    <div style={{display:'flex', gap:6, marginTop:6, flexWrap:'wrap'}}>
                      <span className="wf-chip pink">N72 · Cervicitis ✕</span>
                      <span className="wf-chip">+ secondary dx</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Col 3 — Orders + Rx */}
              <div style={{padding:12, display:'flex', flexDirection:'column', minHeight:0, position:'relative'}}>
                <div className="hand" style={{fontSize:22}}>Orders</div>
                <div className="divider-h dashed"/>
                <div style={{fontSize:11, color:'var(--ink-faint)'}}>Lab orders</div>
                <div style={{display:'flex', flexDirection:'column', gap:5, marginTop:5, fontSize:12}}>
                  {[
                    ['NAAT GC/CT', 'Endocervical swab', true],
                    ['VDRL · TPHA', 'Serum (3mL)', true],
                    ['HIV Ag/Ab', 'Serum (3mL)', true],
                    ['HBsAg / Anti-HCV', 'Serum (3mL)', false],
                    ['Wet mount + KOH', 'Vaginal swab', true],
                    ['eGFR (auto from Cr)', 'Serum', false],
                  ].map(([t, sp, on], i) => (
                    <div key={i} style={{display:'flex', alignItems:'center', gap:6, padding:'4px 6px', border:'1px dashed var(--grid)', borderRadius:3, background: on ? 'var(--teal)' : 'transparent'}}>
                      <span className={`cb ${on ? 'on' : ''}`}/>
                      <span style={{flex:1, fontSize:11}}>{t}</span>
                      <span className="mono" style={{fontSize:9, color:'var(--ink-faint)'}}>{sp}</span>
                    </div>
                  ))}
                </div>

                <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:12}}>e-Prescription</div>
                <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:5}}>
                  {[
                    ['Azithromycin 500mg', '2 tab PO × 1', 'pink'],
                    ['Metronidazole 500mg', '1 tab PO bid × 7d', 'teal'],
                  ].map(([n, sig, c], i) => (
                    <div key={i} className="wf-card" style={{padding:6, display:'flex', gap:8, alignItems:'center'}}>
                      <div className="wf-img" style={{width:42, height:32, fontSize:8}}>PILL</div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:12, fontWeight:600}}>{n}</div>
                        <div className="mono" style={{fontSize:10, color:'var(--ink-faint)'}}>{sig}</div>
                      </div>
                    </div>
                  ))}
                  <div className="wf-input dashed" style={{minHeight:28, fontSize:11}}>
                    <span style={{color:'var(--ink-faint)'}}>+ add medication · type or scan…</span>
                  </div>
                </div>

                <div style={{flex:1}}/>

                <div className="wf-card" style={{background:'var(--pink)', padding:8, marginTop:10}}>
                  <div style={{fontSize:10, fontWeight:700, marginBottom:4}}>P · PLAN · macros</div>
                  <div style={{display:'flex', flexWrap:'wrap', gap:4}}>
                    {['/safe-sex', '/condoms', '/return-7d', '/partner-tx', '/abstain'].map(m => (
                      <span key={m} className="wf-chip mono" style={{fontSize:10, background:'var(--paper)'}}>{m}</span>
                    ))}
                  </div>
                </div>

                <div style={{display:'flex', gap:6, marginTop:8}}>
                  <button className="wf-btn ghost" style={{flex:1}}>Save draft</button>
                  <button className="wf-btn primary" style={{flex:2}}>Sign &amp; send → Pharm/Lab</button>
                </div>

                <Note top={295} right={-10} width={170} arrow="left">
                  Allergy chip mirrors banner — visible while prescribing
                </Note>
              </div>
            </div>
          </div>
        </AppFrame>

        <Note top={290} left={210} width={180} arrow="up-left">Persistent sidebar — same nav as legacy users expect</Note>
        <Note top={420} left={680} width={170} arrow="up-right">"/" prefix triggers fuzzy ICD-10 from anywhere in note</Note>
      </div>
    </>
  );
}

// ============ DOCTOR B — Top tabs + canvas ============
function DoctorB() {
  const [tab, setTab] = useState('Dx');
  return (
    <>
      <SlideHeader section="Doctor · B" role="แพทย์" showAnonToggle={true}/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Doctor · variation B</div>
            <h2 className="slide-title" style={{fontSize:44}}>Top tabs + focused canvas.</h2>
            <div style={{fontSize:13, color:'var(--ink-soft)'}}>Comfortable density · one task per tab · always-visible patient context.</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-chip teal">density: comfortable</span>
            <span className="wf-chip">nav: top tabs</span>
          </div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Doctor · Encounter view" height={840}>
          <div style={{flex:1, display:'flex', flexDirection:'column', minWidth:0}}>
            <PatientBanner/>
            <div className="app-topbar">
              {['Review','History','Exam','Dx','Orders','Plan'].map(t => (
                <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</div>
              ))}
              <div style={{flex:1}}/>
              <div style={{padding:'8px 12px', display:'flex', gap:6, alignItems:'center', borderLeft:'1.5px solid var(--rule)'}}>
                <span className="wf-chip">⌘K command</span>
                <span className="wf-chip">F2 macros</span>
              </div>
            </div>

            <div style={{flex:1, display:'grid', gridTemplateColumns:'1.6fr 1fr', minHeight:0}}>
              {/* Canvas */}
              <div style={{padding:24, borderRight:'1.5px solid var(--rule)', display:'flex', flexDirection:'column', gap:14, overflow:'hidden'}}>
                <div className="hand" style={{fontSize:32}}>Diagnosis · ICD-10</div>
                <div className="wf-input" style={{padding:'14px 16px', fontSize:18}}>
                  <span style={{color:'var(--ink-faint)'}}>🔍</span>
                  <span>cervic</span>
                  <span style={{flex:1}}/>
                  <span className="mono" style={{fontSize:12, color:'var(--ink-faint)'}}>23 results · ↵ to pick · ↑↓ navigate</span>
                </div>

                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, flex:1, minHeight:0}}>
                  <div className="wf-card" style={{padding:14, overflow:'auto'}}>
                    <div style={{fontSize:11, color:'var(--ink-faint)', marginBottom:6}}>Suggestions · sorted by relevance + history</div>
                    {[
                      ['N72','Inflammatory disease of cervix uteri', '47% of similar Hx', true],
                      ['N76.0','Acute vaginitis', '28%', false],
                      ['A54.0','Gonococcal inf. of lower GU tract', '12%', false],
                      ['A56.0','Chlamydial inf. of lower GU tract', '9%', false],
                      ['N89','Other noninflammatory disorders of vagina', '3%', false],
                    ].map(([c, n, p, hl], i) => (
                      <div key={i} style={{display:'flex', gap:10, padding:'10px 0', borderBottom: i < 4 ? '1px dashed var(--grid)' : 'none', background: hl ? 'var(--pink)' : 'transparent', borderRadius: hl ? 4 : 0, paddingLeft: hl ? 10 : 0, paddingRight: hl ? 10 : 0}}>
                        <span className="mono" style={{fontWeight:700, minWidth:60, fontSize:14}}>{c}</span>
                        <div style={{flex:1}}>
                          <div style={{fontSize:13}}>{n}</div>
                          <div style={{fontSize:10, color:'var(--ink-faint)'}}>{p}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="wf-card" style={{padding:14, background:'var(--paper)'}}>
                    <div style={{fontSize:11, color:'var(--ink-faint)', marginBottom:6}}>Selected diagnoses</div>
                    <div className="sketch" style={{padding:10, background:'var(--pink)', marginBottom:8}}>
                      <div style={{display:'flex', gap:8, alignItems:'center'}}>
                        <span className="mono" style={{fontWeight:700}}>N72</span>
                        <span style={{flex:1}}>Cervicitis</span>
                        <span style={{fontSize:11, color:'var(--ink-faint)'}}>primary</span>
                        <span>✕</span>
                      </div>
                    </div>
                    <button className="wf-btn ghost" style={{width:'100%'}}>+ Add secondary diagnosis</button>

                    <div style={{marginTop:18, fontSize:11, color:'var(--ink-faint)'}}>STI suggestions for this dx</div>
                    <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:6}}>
                      <div className="wf-card" style={{padding:8, fontSize:12, background:'var(--teal)'}}>
                        <strong>Suggested labs:</strong> NAAT GC/CT, VDRL, HIV — <span style={{textDecoration:'underline'}}>add all</span>
                      </div>
                      <div className="wf-card" style={{padding:8, fontSize:12, background:'var(--teal)'}}>
                        <strong>Suggested Rx:</strong> Azithromycin 1g + Metronidazole 500mg bid × 7d
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{display:'flex', gap:10, justifyContent:'flex-end'}}>
                  <button className="wf-btn">← Exam</button>
                  <button className="wf-btn primary">Continue → Orders</button>
                </div>
              </div>

              {/* Side context */}
              <div style={{padding:18, overflow:'hidden'}}>
                <div className="hand" style={{fontSize:22}}>Context</div>
                <div className="divider-h dashed"/>
                <div style={{fontSize:11, color:'var(--ink-faint)'}}>Triage summary</div>
                <div className="wf-card" style={{padding:10, fontSize:12, marginTop:4}}>
                  118/76 · 82 · 36.7°C · SpO₂ 99 · Wt 58 kg<br/>
                  CC: ตกขาวผิดปกติ 5 วัน, มีกลิ่น
                </div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:10}}>STI risk score</div>
                <div className="wf-card" style={{padding:10, marginTop:4}}>
                  <div style={{display:'flex', alignItems:'baseline', gap:8}}>
                    <div className="hand" style={{fontSize:48, color:'var(--warn)', lineHeight:1}}>HIGH</div>
                    <div style={{fontSize:11, color:'var(--ink-faint)'}}>3 of 5 risk factors logged</div>
                  </div>
                  <div style={{marginTop:8}}>
                    <FreehandBox label="Free-hand" height={48} compact={true} sample={"foreign partner, ETOH+\nno HPV vaccine"}/>
                  </div>
                </div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:10}}>Last visit · 2025-11-04</div>
                <div className="wf-card" style={{padding:10, fontSize:12, marginTop:4}}>
                  Dx N76.0 · Tx Metronidazole × 7d. Resolved.
                </div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:10}}>Allergies (hard-stop)</div>
                <div className="wf-card" style={{padding:10, background:'oklch(96% 0.04 25)', borderColor:'var(--warn)', marginTop:4}}>
                  <div style={{color:'var(--warn)', fontWeight:700, fontSize:12}}>⚠ Penicillin · Sulfa</div>
                </div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:10}}>Macros (F2)</div>
                <div style={{display:'flex', flexWrap:'wrap', gap:4, marginTop:4}}>
                  {['/safe-sex','/condoms','/return-7d','/partner-tx','/abstain','/follow-vdrl'].map(m => (
                    <span key={m} className="wf-chip mono" style={{fontSize:10}}>{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AppFrame>
        <Note top={250} left={140} width={170} arrow="down-left">Tabs match SOAP order — wizard-y but skippable</Note>
        <Note top={340} right={120} width={170} arrow="up-right">Right rail is read-only context — never an input</Note>
      </div>
    </>
  );
}

// ============ DOCTOR C — Command palette + inline ============
function DoctorC() {
  return (
    <>
      <SlideHeader section="Doctor · C" role="แพทย์" showAnonToggle={true}/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Doctor · variation C</div>
            <h2 className="slide-title" style={{fontSize:44}}>Single canvas + command palette.</h2>
            <div style={{fontSize:13, color:'var(--ink-soft)'}}>Spacious density · type-first · everything via "/" inside the note.</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-chip">density: spacious</span>
            <span className="wf-chip pink">nav: command palette</span>
          </div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Doctor · canvas mode" height={840}>
          <div style={{flex:1, display:'flex', flexDirection:'column', minWidth:0, position:'relative'}}>
            <PatientBanner/>
            <div style={{flex:1, display:'grid', gridTemplateColumns:'1fr 320px', minHeight:0}}>
              <div style={{padding:'30px 60px', overflow:'hidden', position:'relative'}}>
                <div className="hand" style={{fontSize:18, color:'var(--ink-faint)'}}>SOAP note · auto-saves · backdate ⇧⌘B</div>
                <div style={{fontSize:14, lineHeight:1.7, marginTop:14, fontFamily:'IBM Plex Sans Thai'}}>
                  <p style={{margin:'0 0 12px'}}>
                    <strong>S:</strong> Pt 24F c/o ตกขาวผิดปกติ × 5 วัน, with odor and itching. New partner ~6 wks ago, inconsistent condom use. Denies fever, abdominal pain, dysuria. <span style={{background:'var(--highlight)', padding:'1px 4px', borderRadius:3, fontFamily:'JetBrains Mono', fontSize:12}}>/lmp</span> 14 days ago, regular.
                  </p>
                  <p style={{margin:'0 0 12px'}}>
                    <strong>O:</strong> V/S BP 118/76 · HR 82 · T 36.7°C · SpO₂ 99% · Wt 58 kg. Pelvic exam: external nl. Speculum — yellow-green discharge, friable cervix. Bimanual — no CMT, no adnexal tenderness.
                  </p>
                  <p style={{margin:'0 0 12px'}}>
                    <strong>A:</strong> {' '}
                    <span className="sketch" style={{display:'inline-flex', padding:'2px 8px', background:'var(--pink)', fontFamily:'JetBrains Mono', fontSize:13, gap:6, alignItems:'center'}}>
                      N72 · Cervicitis <span>✕</span>
                    </span>
                    {' '}— likely STI etiology, awaiting NAAT confirmation.
                  </p>
                  <p style={{margin:'0 0 12px'}}>
                    <strong>P:</strong> Empirical Tx for cervicitis pending labs.
                  </p>
                </div>

                {/* Inline command palette */}
                <div className="sketch" style={{position:'absolute', top:200, left:60, right:60, padding:0, background:'var(--paper)', boxShadow:'4px 6px 0 var(--ink)'}}>
                  <div style={{padding:'14px 18px', borderBottom:'1.5px solid var(--rule)', display:'flex', alignItems:'center', gap:12}}>
                    <span style={{color:'var(--ink-faint)', fontFamily:'JetBrains Mono'}}>/</span>
                    <span style={{fontSize:18}}>azith</span>
                    <span style={{flex:1}}/>
                    <span className="mono" style={{fontSize:11, color:'var(--ink-faint)'}}>cmd palette · ESC to close</span>
                  </div>
                  <div style={{maxHeight:260, overflow:'hidden'}}>
                    <div style={{padding:'4px 18px', fontSize:10, color:'var(--ink-faint)', textTransform:'uppercase', letterSpacing:0.1, marginTop:6}}>Medications</div>
                    {[
                      ['Rx', 'Azithromycin 500 mg tab', '2 tab PO × 1', true, true],
                      ['Rx', 'Azithromycin 250 mg tab', '4 tab PO × 1', false, false],
                      ['Rx', 'Azithromycin 200 mg/5 mL susp', '15 mL PO × 1', false, false],
                    ].map(([t, n, sig, hl, img], i) => (
                      <div key={i} style={{display:'flex', alignItems:'center', gap:12, padding:'10px 18px', background: hl ? 'var(--pink)' : 'transparent'}}>
                        <span className="mono wf-chip" style={{fontSize:9, padding:'1px 6px'}}>{t}</span>
                        <div className="wf-img" style={{width:42, height:30, fontSize:8}}>PILL</div>
                        <div style={{flex:1}}>
                          <div style={{fontSize:13, fontWeight:600}}>{n}</div>
                          <div className="mono" style={{fontSize:10, color:'var(--ink-faint)'}}>typical · {sig}</div>
                        </div>
                        {hl && <span className="mono" style={{fontSize:10, color:'var(--ink-faint)'}}>↵ to insert</span>}
                      </div>
                    ))}
                    <div style={{padding:'4px 18px', fontSize:10, color:'var(--ink-faint)', textTransform:'uppercase', letterSpacing:0.1, marginTop:8}}>Macros</div>
                    <div style={{padding:'8px 18px', fontSize:13}}>
                      <span className="mono" style={{color:'var(--ink-faint)'}}>/azith-cervicitis</span> — Azith 1g + return 7d advice
                    </div>
                  </div>
                  <div style={{padding:'8px 18px', borderTop:'1.5px solid var(--rule)', background:'var(--bg)', fontSize:10, color:'var(--ink-faint)', display:'flex', gap:14}}>
                    <span><span className="mono">/</span> commands</span>
                    <span><span className="mono">@</span> patient</span>
                    <span><span className="mono">#</span> labs</span>
                    <span><span className="mono">!</span> macros</span>
                    <span style={{marginLeft:'auto'}}>powered by fuzzy index · 47ms</span>
                  </div>
                </div>
              </div>

              {/* Right inspector */}
              <div style={{padding:18, borderLeft:'1.5px solid var(--rule)', overflow:'hidden'}}>
                <div className="hand" style={{fontSize:22}}>Inspector</div>
                <div className="divider-h dashed"/>
                <div style={{fontSize:11, color:'var(--ink-faint)'}}>Items captured from note</div>
                <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:6}}>
                  <div className="wf-card" style={{padding:8, fontSize:12, background:'var(--pink)'}}>
                    <div className="mono" style={{fontSize:10, color:'var(--ink-faint)'}}>Dx · ICD-10</div>
                    <div style={{fontWeight:600}}>N72 — Cervicitis</div>
                  </div>
                  <div className="wf-card" style={{padding:8, fontSize:12}}>
                    <div className="mono" style={{fontSize:10, color:'var(--ink-faint)'}}>Drafted Rx (1)</div>
                    <div>Azithromycin 500 mg · 2 tab PO × 1</div>
                  </div>
                  <div className="wf-card" style={{padding:8, fontSize:12, background:'var(--bg)', borderStyle:'dashed'}}>
                    <div style={{color:'var(--ink-faint)'}}>No labs ordered yet — type <span className="mono">#naat</span> in note</div>
                  </div>
                </div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:14}}>Allergy guard</div>
                <div className="wf-card" style={{padding:8, background:'oklch(96% 0.04 25)', borderColor:'var(--warn)', fontSize:12}}>
                  <div style={{color:'var(--warn)', fontWeight:700}}>Penicillin · Sulfa</div>
                  <div style={{fontSize:10, color:'var(--ink-faint)'}}>Drafted Rx checked: ✓ no conflicts</div>
                </div>
                <div style={{flex:1}}/>
                <div style={{display:'flex', gap:6, marginTop:14}}>
                  <button className="wf-btn ghost" style={{flex:1}}>Save draft</button>
                  <button className="wf-btn primary" style={{flex:1}}>Sign &amp; route</button>
                </div>
              </div>
            </div>
          </div>
        </AppFrame>
        <Note top={460} left={500} width={180} arrow="up-left">"/" opens palette anywhere — meds, dx, labs, macros, jumps</Note>
        <Note top={420} right={140} width={170} arrow="up-right">Right rail mirrors what got captured — not an input</Note>
      </div>
    </>
  );
}

window.DoctorSlides = { DoctorIntro, DoctorA, DoctorB, DoctorC };
Object.assign(window, { DoctorIntro, DoctorA, DoctorB, DoctorC });
