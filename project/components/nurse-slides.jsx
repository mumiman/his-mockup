// Nurse Vitals view — 3 variations

function NurseIntro() {
  return (
    <>
      <SlideHeader section="Critical screen 02"/>
      <div style={{paddingTop:60, height:'100%', display:'flex', flexDirection:'column', justifyContent:'center'}}>
        <div className="hand" style={{fontSize:200, color:'var(--teal-deep)', lineHeight:0.85}}>02</div>
        <SlideTitle eyebrow="Critical screen · screening nurse" en="One-page V/S + triage." th="หน้าจอพยาบาลคัดกรอง · ๓ แนวทาง" sub="Fixes the legacy '3-screen pulls for blood pressure' problem. V/S, history, STI risk, and allergy logging — all in one view, with Enter-to-next on every numeric." underlineWidth={620}/>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:18, marginTop:32}}>
          {[
            ['A', 'Grid form', 'Dense numpad-friendly grid. All V/S visible at once, history below.'],
            ['B', 'Vertical wizard-strip', 'Big inputs, one section at a time but visible — scrolls naturally.'],
            ['C', 'Stations layout', 'Body diagram + station chips. Tap a station to expand inputs in place.']
          ].map(([k, h, d]) => (
            <div key={k} className="sketch rough" style={{padding:18, background: k === 'A' ? 'var(--pink)' : k === 'B' ? 'var(--teal)' : 'var(--paper)'}}>
              <div className="hand" style={{fontSize:48}}>Option {k}</div>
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

// ============ NURSE A — Grid form ============
function NurseA() {
  return (
    <>
      <SlideHeader section="Nurse · A" role="พยาบาล" showAnonToggle={true}/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Nurse vitals · variation A</div>
            <h2 className="slide-title" style={{fontSize:44}}>Grid form · numpad-first.</h2>
            <div style={{fontSize:13, color:'var(--ink-soft)'}}>Comfortable density · all V/S above the fold · Enter advances to next field.</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-chip teal">layout: grid</span>
            <span className="wf-chip">enter-to-next</span>
          </div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Nurse · /triage/0142" height={840}>
          <Sidebar active="Nurse"/>
          <div style={{flex:1, display:'flex', flexDirection:'column', minWidth:0}}>
            <PatientBanner/>
            <div style={{flex:1, padding:18, overflow:'hidden', display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:18, minHeight:0}}>
              <div style={{display:'flex', flexDirection:'column', gap:14, minHeight:0, overflow:'hidden'}}>
                <div>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                    <div className="hand" style={{fontSize:28}}>Vital signs</div>
                    <div style={{fontSize:11, color:'var(--ink-faint)'}}>Tab / Enter to advance · numeric only</div>
                  </div>
                  <div className="divider-h dashed"/>
                  <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:10}}>
                    {[
                      ['BP (sys/dia)', '118 / 76', 'mmHg', true, 'pink'],
                      ['Pulse', '82', '/min', false],
                      ['Temp', '36.7', '°C', false],
                      ['SpO₂', '99', '%', false],
                      ['Resp rate', '16', '/min', false],
                      ['Weight', '58.4', 'kg', false],
                      ['Height', '162', 'cm', false],
                      ['BMI (auto)', '22.3', 'kg/m²', false, 'teal'],
                      ['Pain (0-10)', '2', '', false],
                      ['Cap glucose', '—', 'mg/dL', false],
                      ['LMP', '14d ago', '', false],
                      ['Pregnancy', 'No', '', false],
                    ].map(([l, v, u, focused, bg], i) => (
                      <div key={i} className="wf-card" style={{padding:'10px 12px', background: bg === 'pink' ? 'var(--pink)' : bg === 'teal' ? 'var(--teal)' : focused ? 'oklch(96% 0.05 195)' : 'var(--paper)', border: focused ? '2px solid var(--teal-deep)' : '1.5px solid var(--rule)'}}>
                        <div style={{fontSize:10, color:'var(--ink-faint)', textTransform:'uppercase', letterSpacing:0.05}}>{l}</div>
                        <div style={{display:'flex', alignItems:'baseline', gap:4, marginTop:2}}>
                          <span className="mono" style={{fontSize:20, fontWeight:600}}>{v}</span>
                          <span style={{fontSize:10, color:'var(--ink-faint)'}}>{u}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{flex:1, minHeight:0, overflow:'hidden'}}>
                  <div className="hand" style={{fontSize:24}}>Triage history</div>
                  <div className="divider-h dashed"/>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
                    <div className="wf-card" style={{padding:10}}>
                      <div style={{fontSize:11, color:'var(--ink-faint)'}}>Chief complaint</div>
                      <div style={{fontSize:12, marginTop:4, lineHeight:1.4}}>ตกขาวผิดปกติ 5 วัน · มีกลิ่น · คันบริเวณช่องคลอด</div>
                    </div>
                    <div className="wf-card" style={{padding:10}}>
                      <div style={{fontSize:11, color:'var(--ink-faint)'}}>Underlying disease</div>
                      <div style={{display:'flex', flexWrap:'wrap', gap:4, marginTop:4}}>
                        {['DM','HT','DLP','Asthma','HIV','HepB','HepC','None ✓'].map(t => (
                          <span key={t} className={`wf-chip ${t === 'None ✓' ? 'teal' : ''}`} style={{fontSize:10}}>{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="wf-card" style={{padding:10}}>
                      <div style={{fontSize:11, color:'var(--ink-faint)'}}>STI risk · 5 questions</div>
                      <div style={{display:'flex', flexDirection:'column', gap:4, marginTop:4, fontSize:11}}>
                        <div style={{display:'flex', gap:6, alignItems:'center'}}><span className="cb on"/> &gt; 1 partner past 3 months</div>
                        <div style={{display:'flex', gap:6, alignItems:'center'}}><span className="cb on"/> Inconsistent condom use</div>
                        <div style={{display:'flex', gap:6, alignItems:'center'}}><span className="cb"/> Sex with PWID</div>
                        <div style={{display:'flex', gap:6, alignItems:'center'}}><span className="cb"/> Sex worker / client</div>
                        <div style={{display:'flex', gap:6, alignItems:'center'}}><span className="cb on"/> Prior STI</div>
                      </div>
                      <div style={{marginTop:6, fontSize:11}}>Risk: <span className="hand" style={{fontSize:18, color:'var(--warn)'}}>HIGH</span></div>
                      <div style={{marginTop:6}}>
                        <FreehandBox label="Free-hand · เพิ่มเติม" height={48} compact={true} sample={"foreign partner\nETOH+"}/>
                      </div>
                    </div>
                    <div className="wf-card" style={{padding:10, background:'oklch(96% 0.04 25)', borderColor:'var(--warn)'}}>
                      <div style={{fontSize:11, color:'var(--warn)', fontWeight:700}}>⚠ Allergies (prominent)</div>
                      <div style={{display:'flex', flexDirection:'column', gap:4, marginTop:4}}>
                        <div className="wf-input" style={{padding:'4px 8px', fontSize:11}}>Penicillin · rash · 2019</div>
                        <div className="wf-input" style={{padding:'4px 8px', fontSize:11}}>Sulfa · anaphylaxis · 2021</div>
                        <button className="wf-btn ghost" style={{fontSize:11, padding:'4px 10px'}}>+ Add allergy</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Side */}
              <div style={{display:'flex', flexDirection:'column', gap:14, minHeight:0, overflow:'hidden'}}>
                <div className="wf-card" style={{padding:12, background:'var(--pink)'}}>
                  <div className="hand" style={{fontSize:22}}>Appointment</div>
                  <div className="divider-h dashed"/>
                  <div style={{display:'flex', gap:8, alignItems:'center'}}>
                    <div className="wf-input" style={{flex:1}}>📅 14 May 2026 · 09:30</div>
                    <button className="wf-btn">Edit</button>
                  </div>
                  <div style={{fontSize:11, color:'var(--ink-soft)', marginTop:6}}>Follow-up · Lab results review</div>
                </div>

                <div className="wf-card" style={{padding:12}}>
                  <div className="hand" style={{fontSize:22}}>Injections / vaccines</div>
                  <div className="divider-h dashed"/>
                  {[['HPV9 dose 2/3', '2026-04-30', 'today'], ['Tetanus booster', '—', 'overdue']].map(([n, d, st], i) => (
                    <div key={i} style={{display:'flex', alignItems:'center', gap:8, padding:'6px 0', borderBottom: i < 1 ? '1px dashed var(--grid)' : 'none'}}>
                      <span className="cb"/>
                      <div style={{flex:1}}>
                        <div style={{fontSize:12, fontWeight:600}}>{n}</div>
                        <div className="mono" style={{fontSize:10, color:'var(--ink-faint)'}}>{d}</div>
                      </div>
                      <span className={`wf-chip ${st === 'overdue' ? 'warn' : 'teal'}`} style={{fontSize:10}}>{st}</span>
                    </div>
                  ))}
                </div>

                <div className="wf-card" style={{padding:12, flex:1}}>
                  <div className="hand" style={{fontSize:22}}>Notes for doctor</div>
                  <div className="divider-h dashed"/>
                  <div style={{display:'flex', flexWrap:'wrap', gap:4, marginBottom:6}}>
                    {['/anxious', '/needs-counsel', '/partner-came', '/recheck-bp'].map(m => (
                      <span key={m} className="wf-chip mono" style={{fontSize:10}}>{m}</span>
                    ))}
                  </div>
                  <div className="wf-input dashed" style={{minHeight:80, alignItems:'flex-start', fontSize:12, color:'var(--ink-faint)'}}>
                    Pt anxious about results, asks about partner notification…
                  </div>
                </div>

                <div style={{display:'flex', gap:6}}>
                  <button className="wf-btn ghost" style={{flex:1}}>Save draft (⌘S)</button>
                  <button className="wf-btn primary" style={{flex:1.5}}>Send to doctor →</button>
                </div>
              </div>
            </div>
          </div>
        </AppFrame>

        <Note top={350} left={290} width={210} arrow="down-left">All V/S in one grid · numeric only · Enter advances. Fixes the 3-screen-pulls bug.</Note>
        <Note top={490} right={150} width={180} arrow="up-right">Allergies prominent — same red the doctor sees</Note>
      </div>
    </>
  );
}

// ============ NURSE B — Vertical strip ============
function NurseB() {
  return (
    <>
      <SlideHeader section="Nurse · B" role="พยาบาล" showAnonToggle={true}/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Nurse vitals · variation B</div>
            <h2 className="slide-title" style={{fontSize:44}}>Vertical strip · big touch targets.</h2>
            <div style={{fontSize:13, color:'var(--ink-soft)'}}>Spacious density · tablet-friendly · giant numerics for hand-held BP cuffs.</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-chip pink">layout: vertical strip</span>
            <span className="wf-chip">tablet first</span>
          </div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Nurse · tablet mode" height={840}>
          <div style={{flex:1, display:'flex', flexDirection:'column', minWidth:0}}>
            <PatientBanner/>
            <div style={{flex:1, display:'grid', gridTemplateColumns:'2fr 1fr', minHeight:0}}>
              <div style={{padding:24, overflow:'hidden', borderRight:'1.5px solid var(--rule)'}}>
                {/* Big BP block */}
                <div className="sketch" style={{padding:20, background:'var(--pink)', display:'flex', alignItems:'center', gap:24}}>
                  <div className="hand" style={{fontSize:34}}>Blood pressure</div>
                  <div style={{display:'flex', alignItems:'baseline', gap:8}}>
                    <div className="wf-input" style={{padding:'10px 16px', minWidth:100, justifyContent:'center'}}>
                      <span className="mono" style={{fontSize:38, fontWeight:600}}>118</span>
                    </div>
                    <span className="hand" style={{fontSize:38}}>/</span>
                    <div className="wf-input" style={{padding:'10px 16px', minWidth:100, justifyContent:'center', borderColor:'var(--teal-deep)', borderWidth:2}}>
                      <span className="mono" style={{fontSize:38, fontWeight:600}}>76</span>
                    </div>
                    <span style={{fontSize:14, color:'var(--ink-faint)', marginLeft:4}}>mmHg</span>
                  </div>
                  <div style={{flex:1}}/>
                  <div style={{textAlign:'right', fontSize:12, color:'var(--ink-soft)'}}>
                    <div className="mono">↵ Enter → next</div>
                    <div className="mono">⇥ Tab → field</div>
                  </div>
                </div>

                <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:14, marginTop:14}}>
                  {[['Pulse', '82', '/min'], ['Temp', '36.7', '°C'], ['SpO₂', '99', '%']].map(([l, v, u]) => (
                    <div key={l} className="sketch" style={{padding:14, background:'var(--paper)'}}>
                      <div style={{fontSize:11, color:'var(--ink-faint)', textTransform:'uppercase'}}>{l}</div>
                      <div style={{display:'flex', alignItems:'baseline', gap:4, marginTop:6}}>
                        <span className="mono" style={{fontSize:32, fontWeight:600}}>{v}</span>
                        <span style={{fontSize:11, color:'var(--ink-faint)'}}>{u}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:10, marginTop:10}}>
                  {[['Resp', '16'], ['Wt', '58.4 kg'], ['Ht', '162 cm'], ['BMI', '22.3']].map(([l, v]) => (
                    <div key={l} className="wf-card" style={{padding:10}}>
                      <div style={{fontSize:10, color:'var(--ink-faint)'}}>{l}</div>
                      <div className="mono" style={{fontSize:18, fontWeight:600}}>{v}</div>
                    </div>
                  ))}
                </div>

                <div style={{marginTop:18}}>
                  <div className="hand" style={{fontSize:24}}>Chief complaint &amp; history</div>
                  <div className="divider-h dashed"/>
                  <div className="wf-input dashed" style={{minHeight:64, alignItems:'flex-start', fontSize:13, padding:12}}>
                    ตกขาวผิดปกติ 5 วัน · มีกลิ่น · คันบริเวณช่องคลอด · มีคู่นอนใหม่ ๖ สัปดาห์ที่แล้ว…
                  </div>
                  <div style={{display:'flex', flexWrap:'wrap', gap:6, marginTop:8}}>
                    {['/discharge-5d','/new-partner','/no-condom','/no-fever','/no-pain','/lmp-14d'].map(m => (
                      <span key={m} className="wf-chip mono" style={{fontSize:11}}>{m}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: STI + allergy */}
              <div style={{padding:18, display:'flex', flexDirection:'column', gap:12, overflow:'hidden'}}>
                <div className="wf-card" style={{padding:12, background:'oklch(96% 0.04 25)', borderColor:'var(--warn)', borderWidth:2}}>
                  <div className="hand" style={{fontSize:22, color:'var(--warn)'}}>⚠ Allergies</div>
                  <div className="divider-h dashed"/>
                  <div style={{display:'flex', flexDirection:'column', gap:6}}>
                    <div className="wf-input" style={{padding:'6px 10px', fontSize:12}}>Penicillin · rash · 2019</div>
                    <div className="wf-input" style={{padding:'6px 10px', fontSize:12}}>Sulfa · anaphylaxis · 2021</div>
                    <button className="wf-btn ghost" style={{fontSize:11}}>+ Add allergy</button>
                  </div>
                </div>

                <div className="wf-card" style={{padding:12}}>
                  <div className="hand" style={{fontSize:22}}>STI risk</div>
                  <div className="divider-h dashed"/>
                  <div style={{display:'flex', flexDirection:'column', gap:8, fontSize:12}}>
                    {[
                      ['Multiple partners (3 mo)', true],
                      ['Inconsistent condom', true],
                      ['Sex with PWID', false],
                      ['Sex work involvement', false],
                      ['Prior STI', true],
                    ].map(([q, on], i) => (
                      <div key={i} style={{display:'flex', gap:8, alignItems:'center', padding:'4px 0', borderBottom: i < 4 ? '1px dashed var(--grid)' : 'none'}}>
                        <span className={`cb ${on ? 'on' : ''}`}/>
                        <span style={{flex:1}}>{q}</span>
                        <div style={{display:'flex', gap:4}}>
                          <span className={`wf-chip ${on ? 'pink' : ''}`} style={{fontSize:10, padding:'1px 8px'}}>Yes</span>
                          <span className={`wf-chip ${!on ? 'teal' : ''}`} style={{fontSize:10, padding:'1px 8px'}}>No</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{marginTop:10, padding:'8px 12px', background:'var(--pink)', borderRadius:4, display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                    <span style={{fontSize:12}}>Risk score</span>
                    <span className="hand" style={{fontSize:24, color:'var(--warn)'}}>HIGH (3/5)</span>
                  </div>
                  <div style={{marginTop:10}}>
                    <FreehandBox label="Free-hand notes · จดเพิ่ม" height={70} sample={"คู่นอนต่างชาติ 1 คน, ไม่ได้ใช้ถุงยาง\nดื่มแอลกอฮอล์ก่อนมีสัมพันธ์"}/>
                  </div>
                </div>

                <div className="wf-card" style={{padding:12}}>
                  <div className="hand" style={{fontSize:18}}>Underlying</div>
                  <div style={{display:'flex', flexWrap:'wrap', gap:4, marginTop:4}}>
                    {['DM','HT','DLP','Asthma','HIV','HepB','HepC','None ✓'].map(t => (
                      <span key={t} className={`wf-chip ${t === 'None ✓' ? 'teal' : ''}`} style={{fontSize:10}}>{t}</span>
                    ))}
                  </div>
                </div>

                <div style={{flex:1}}/>
                <button className="wf-btn primary" style={{padding:14}}>Send to doctor →</button>
              </div>
            </div>
          </div>
        </AppFrame>
        <Note top={290} left={150} width={170} arrow="down-left">Diastolic field highlighted — focus moves cleanly on Enter</Note>
        <Note top={460} right={130} width={180} arrow="up-right">Allergy block sits visually next to V/S — never out of sight</Note>
      </div>
    </>
  );
}

// ============ NURSE C — Body diagram + stations ============
function NurseC() {
  return (
    <>
      <SlideHeader section="Nurse · C" role="พยาบาล" showAnonToggle={true}/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Nurse vitals · variation C</div>
            <h2 className="slide-title" style={{fontSize:44}}>Body chart + station chips.</h2>
            <div style={{fontSize:13, color:'var(--ink-soft)'}}>Compact density · spatial mental model · expand any station inline.</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-chip">layout: body chart</span>
            <span className="wf-chip pink">spatial</span>
          </div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Nurse · spatial mode" height={840}>
          <Sidebar active="Nurse"/>
          <div style={{flex:1, display:'flex', flexDirection:'column', minWidth:0}}>
            <PatientBanner/>
            <div style={{flex:1, display:'grid', gridTemplateColumns:'1fr 1.2fr', minHeight:0}}>
              {/* Body diagram (placeholder) */}
              <div style={{padding:20, display:'flex', flexDirection:'column', alignItems:'center', borderRight:'1.5px solid var(--rule)', position:'relative'}}>
                <div className="hand" style={{fontSize:24, alignSelf:'flex-start'}}>Patient body · stations</div>
                <div className="wf-img" style={{width:280, height:480, marginTop:12, borderRadius:140}}>BODY CHART · placeholder SVG</div>
                {/* Station markers */}
                {[
                  ['BP', '118/76', '12%', '20%', 'pink'],
                  ['HR', '82', '70%', '30%', 'teal'],
                  ['Temp', '36.7°', '20%', '8%', 'pink'],
                  ['SpO₂', '99', '78%', '15%', 'teal'],
                  ['Wt', '58.4', '15%', '78%', 'pink'],
                  ['Pelvic', '—', '70%', '70%', 'teal'],
                ].map(([l, v, top, left, color], i) => (
                  <div key={i} className="sketch rough" style={{position:'absolute', top:`calc(80px + ${top})`, left:`calc(50% - 140px + ${left})`, padding:'4px 8px', background: color === 'pink' ? 'var(--pink)' : 'var(--teal)', fontSize:10, fontWeight:600}}>
                    {l}: <span className="mono">{v}</span>
                  </div>
                ))}
                <div style={{marginTop:14, fontSize:11, color:'var(--ink-faint)', textAlign:'center'}}>Tap any chip to expand inputs</div>
              </div>

              {/* Station drawer (BP expanded) */}
              <div style={{padding:18, overflow:'hidden', display:'flex', flexDirection:'column', gap:12}}>
                <div className="sketch" style={{padding:16, background:'var(--pink)'}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                    <div className="hand" style={{fontSize:26}}>Station · BP / Pulse</div>
                    <span className="mono" style={{fontSize:11}}>↵ next station</span>
                  </div>
                  <div style={{display:'flex', alignItems:'center', gap:10, marginTop:10}}>
                    <div className="wf-input" style={{padding:'8px 14px', minWidth:80}}><span className="mono" style={{fontSize:24}}>118</span></div>
                    <span className="hand" style={{fontSize:24}}>/</span>
                    <div className="wf-input" style={{padding:'8px 14px', minWidth:80, borderColor:'var(--teal-deep)', borderWidth:2}}><span className="mono" style={{fontSize:24}}>76</span></div>
                    <span style={{fontSize:12, color:'var(--ink-faint)'}}>mmHg</span>
                    <div style={{flex:1}}/>
                    <div className="wf-input" style={{padding:'8px 14px', minWidth:60}}><span className="mono" style={{fontSize:24}}>82</span></div>
                    <span style={{fontSize:12, color:'var(--ink-faint)'}}>HR /min</span>
                  </div>
                  <div style={{marginTop:10, fontSize:11, color:'var(--ink-soft)'}}>Last visit: 122/78 (2025-11-04) · trend ↘ stable</div>
                </div>

                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
                  {[
                    ['Temp', '36.7 °C'],
                    ['SpO₂', '99 %'],
                    ['Resp', '16 /min'],
                    ['Wt', '58.4 kg'],
                    ['Ht', '162 cm'],
                    ['BMI', '22.3 (auto)'],
                  ].map(([l, v]) => (
                    <div key={l} className="wf-card" style={{padding:10, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                      <span style={{fontSize:11, color:'var(--ink-faint)'}}>{l}</span>
                      <span className="mono" style={{fontSize:14, fontWeight:600}}>{v}</span>
                    </div>
                  ))}
                </div>

                <div className="wf-card" style={{padding:12, background:'oklch(96% 0.04 25)', borderColor:'var(--warn)'}}>
                  <div style={{color:'var(--warn)', fontWeight:700, fontSize:13}}>⚠ Allergies — Penicillin, Sulfa</div>
                  <div style={{fontSize:11, color:'var(--ink-soft)', marginTop:2}}>Confirmed at every triage · click to edit</div>
                </div>

                <div className="wf-card" style={{padding:12, flex:1}}>
                  <div className="hand" style={{fontSize:18}}>STI risk &amp; complaint</div>
                  <div style={{fontSize:12, marginTop:6}}>CC: ตกขาวผิดปกติ 5 วัน · มีกลิ่น</div>
                  <div style={{display:'flex', gap:6, marginTop:6, flexWrap:'wrap'}}>
                    <span className="wf-chip pink">Risk: HIGH (3/5)</span>
                    <span className="wf-chip">Underlying: none</span>
                    <span className="wf-chip">No HIV (-)</span>
                  </div>
                  <div style={{marginTop:10}}>
                    <FreehandBox label="Free-hand · บันทึกเพิ่ม" height={56} compact={true} sample={"ยังไม่เคยตรวจ HPV\nคู่นอนปัจจุบัน 1 คน"}/>
                  </div>
                </div>

                <div style={{display:'flex', gap:6}}>
                  <button className="wf-btn ghost" style={{flex:1}}>← Back</button>
                  <button className="wf-btn primary" style={{flex:2}}>Send to doctor</button>
                </div>
              </div>
            </div>
          </div>
        </AppFrame>
        <Note top={350} left={310} width={170} arrow="down-left">Body chart anchors what's measured — purely spatial nav</Note>
      </div>
    </>
  );
}

window.NurseSlides = { NurseIntro, NurseA, NurseB, NurseC };
Object.assign(window, { NurseIntro, NurseA, NurseB, NurseC });
