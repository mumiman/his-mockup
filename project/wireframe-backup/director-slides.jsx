// Director SLA Dashboard — 3 variations

function DirectorIntro() {
  return (
    <>
      <SlideHeader section="Critical screen 03"/>
      <div style={{paddingTop:60, height:'100%', display:'flex', flexDirection:'column', justifyContent:'center'}}>
        <div className="hand" style={{fontSize:200, color:'var(--teal-deep)', lineHeight:0.85}}>03</div>
        <SlideTitle eyebrow="Critical screen · clinic director" en="SLA & performance dashboard." th="แดชบอร์ดผู้บริหารคลินิก · ๓ แนวทาง" sub="Tracks station-to-station wait times, daily revenue, ICD-10 disease burden, and overall clinic performance — read-only, never PHI." underlineWidth={620}/>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:18, marginTop:32}}>
          {[
            ['A', 'Charts-first', 'KPI cards across the top, big SLA trend chart, ICD-10 heatmap below.'],
            ['B', 'Table-first', 'Sortable station table as hero. Every row = one bottleneck the director can drill into.'],
            ['C', 'Kanban SLA', 'Stations as kanban columns; live patient cards flow left→right with timer chips.']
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

// ============ DIRECTOR A — Charts first ============
function DirectorA() {
  const heatRows = ['N72','N76','A54','A56','B97','Z11'];
  const heatCols = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const heatVals = [
    [4,8,12,9,15,3,1],
    [6,7,9,11,14,4,2],
    [2,4,3,6,8,1,0],
    [3,5,4,7,9,2,1],
    [1,2,3,2,4,0,0],
    [8,9,6,7,11,3,2],
  ];
  const max = 15;
  return (
    <>
      <SlideHeader section="Director · A" role="ผู้บริหาร"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Director · variation A</div>
            <h2 className="slide-title" style={{fontSize:44}}>Charts-first dashboard.</h2>
            <div style={{fontSize:13, color:'var(--ink-soft)'}}>KPIs at a glance, SLA trend chart, ICD-10 heatmap. Read-only, never PHI.</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-chip pink">layout: charts</span>
            <span className="wf-chip">density: comfortable</span>
          </div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Director · /dashboard" height={840}>
          <Sidebar active="Director"/>
          <div style={{flex:1, padding:18, display:'flex', flexDirection:'column', gap:14, minWidth:0, overflow:'hidden'}}>
            {/* Filters */}
            <div style={{display:'flex', gap:8, alignItems:'center'}}>
              <div className="hand" style={{fontSize:24, marginRight:10}}>Today · 30 Apr 2026</div>
              {['Today','7d','30d','QTD','YTD'].map((d,i) => (
                <span key={d} className={`wf-chip ${i === 0 ? 'pink' : ''}`}>{d}</span>
              ))}
              <div style={{flex:1}}/>
              <span className="wf-chip teal">live · 2s refresh</span>
              <button className="wf-btn">Export CSV</button>
            </div>

            {/* KPI cards */}
            <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:10}}>
              {[
                ['Patients seen', '128', '+12 vs yest', 'pink'],
                ['Median door-discharge', '52 min', '-7 min', 'teal'],
                ['SLA breaches', '4', 'of 128', 'paper'],
                ['Daily revenue', '฿84,320', '+8.4%', 'pink'],
                ['Avg risk · HIGH', '38%', '+4 pp', 'teal'],
              ].map(([l,v,sub, c], i) => (
                <div key={i} className="sketch" style={{padding:14, background: c === 'pink' ? 'var(--pink)' : c === 'teal' ? 'var(--teal)' : 'var(--paper)'}}>
                  <div style={{fontSize:11, color:'var(--ink-faint)', textTransform:'uppercase'}}>{l}</div>
                  <div className="hand" style={{fontSize:42, lineHeight:1, marginTop:4}}>{v}</div>
                  <div style={{fontSize:11, marginTop:4}}>{sub}</div>
                </div>
              ))}
            </div>

            {/* SLA trend */}
            <div style={{display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:14, flex:1, minHeight:0}}>
              <div className="wf-card" style={{padding:14, display:'flex', flexDirection:'column'}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                  <div className="hand" style={{fontSize:22}}>SLA · station-to-station wait (min)</div>
                  <div style={{display:'flex', gap:6}}>
                    <span className="wf-chip">last 7 days</span>
                  </div>
                </div>
                <div className="divider-h dashed"/>
                {/* Sketchy line chart */}
                <svg viewBox="0 0 600 220" style={{width:'100%', flex:1}}>
                  {[0, 55, 110, 165].map(y => (
                    <line key={y} x1="40" x2="590" y1={y+20} y2={y+20} stroke="var(--grid)" strokeDasharray="3 3"/>
                  ))}
                  {[0, 15, 30, 45, 60].map((v, i) => (
                    <text key={v} x="32" y={185 - i*40} textAnchor="end" fontSize="9" fill="var(--ink-faint)" fontFamily="JetBrains Mono">{v}m</text>
                  ))}
                  {/* Reg → Triage */}
                  <path d="M 50 150 L 130 140 L 210 145 L 290 130 L 370 138 L 450 125 L 530 132" fill="none" stroke="var(--pink-deep)" strokeWidth="2.5" strokeLinejoin="round"/>
                  {/* Triage → Doctor */}
                  <path d="M 50 110 L 130 95 L 210 105 L 290 80 L 370 92 L 450 85 L 530 78" fill="none" stroke="var(--teal-deep)" strokeWidth="2.5" strokeLinejoin="round"/>
                  {/* Doctor → Pharm */}
                  <path d="M 50 60 L 130 75 L 210 65 L 290 50 L 370 55 L 450 48 L 530 42" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray="4 3"/>
                  {/* Markers */}
                  {[50,130,210,290,370,450,530].map(x => <circle key={x} cx={x} cy={130} r="3" fill="var(--pink-deep)"/>)}
                  {/* x labels */}
                  {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d, i) => (
                    <text key={d} x={50 + i*80} y="205" textAnchor="middle" fontSize="10" fill="var(--ink-faint)">{d}</text>
                  ))}
                </svg>
                <div style={{display:'flex', gap:14, fontSize:11, marginTop:6}}>
                  <span><span style={{display:'inline-block', width:14, height:3, background:'var(--pink-deep)', verticalAlign:'middle', marginRight:4}}/>Reg → Triage</span>
                  <span><span style={{display:'inline-block', width:14, height:3, background:'var(--teal-deep)', verticalAlign:'middle', marginRight:4}}/>Triage → Doctor</span>
                  <span><span style={{display:'inline-block', width:14, height:3, background:'var(--ink)', verticalAlign:'middle', marginRight:4}}/>Doctor → Pharm</span>
                </div>
              </div>

              <div className="wf-card" style={{padding:14, display:'flex', flexDirection:'column'}}>
                <div className="hand" style={{fontSize:22}}>ICD-10 disease burden</div>
                <div className="divider-h dashed"/>
                <div style={{display:'grid', gridTemplateColumns:`60px repeat(${heatCols.length}, 1fr)`, gap:2, flex:1}}>
                  <div></div>
                  {heatCols.map(c => <div key={c} style={{fontSize:10, textAlign:'center', color:'var(--ink-faint)'}}>{c}</div>)}
                  {heatRows.map((r, i) => (
                    <React.Fragment key={r}>
                      <div className="mono" style={{fontSize:11, fontWeight:600, alignSelf:'center'}}>{r}</div>
                      {heatVals[i].map((v, j) => (
                        <div key={j} className="heat" style={{background: `oklch(${88 - (v/max)*40}% ${0.04 + (v/max)*0.16} 10)`, color: v/max > 0.5 ? 'white' : 'var(--ink)'}}>
                          {v}
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
                <div style={{fontSize:10, color:'var(--ink-faint)', marginTop:8}}>Visits · last 7 days · click for ICD-10 detail</div>
              </div>
            </div>

            <Note top={300} right={170} width={180} arrow="up-right">Heatmap is the most-asked-for view: STI trends week-to-week</Note>
          </div>
        </AppFrame>
      </div>
    </>
  );
}

// ============ DIRECTOR B — Table first ============
function DirectorB() {
  const stations = [
    ['Registration', 'เวชระเบียน', '128', '2:30', '4:10', '6:20', 0, 'ok'],
    ['Triage / V/S', 'พยาบาล', '124', '4:15', '6:30', '11:05', 1, 'warn'],
    ['Doctor', 'แพทย์', '124', '8:40', '12:20', '24:30', 3, 'breach'],
    ['Lab', 'ห้องปฏิบัติการ', '88', '14:00', '24:00', '47:10', 2, 'warn'],
    ['Pharmacy', 'เภสัชกร', '122', '6:20', '8:40', '15:30', 0, 'ok'],
    ['Cashier', 'การเงิน', '120', '2:10', '3:50', '7:00', 0, 'ok'],
  ];
  return (
    <>
      <SlideHeader section="Director · B" role="ผู้บริหาร"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Director · variation B</div>
            <h2 className="slide-title" style={{fontSize:44}}>Table-first SLA.</h2>
            <div style={{fontSize:13, color:'var(--ink-soft)'}}>One row per station. Sort by breach count, drill into any cell.</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-chip teal">layout: table</span>
            <span className="wf-chip">density: compact</span>
          </div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Director · /sla" height={840}>
          <Sidebar active="Director"/>
          <div style={{flex:1, padding:18, display:'flex', flexDirection:'column', gap:14, overflow:'hidden'}}>
            <div style={{display:'flex', alignItems:'center', gap:8}}>
              <div className="hand" style={{fontSize:24}}>Service Level Agreement · station view</div>
              <div style={{flex:1}}/>
              <div className="wf-input" style={{padding:'4px 8px', fontSize:12}}>📅 30 Apr · today</div>
              <button className="wf-btn">Compare to last week</button>
            </div>

            <div className="wf-card" style={{padding:0, overflow:'hidden'}}>
              <table className="wf-table">
                <thead>
                  <tr>
                    <th>Station</th>
                    <th>ภาษาไทย</th>
                    <th style={{textAlign:'right'}}>Patients</th>
                    <th style={{textAlign:'right'}}>P50</th>
                    <th style={{textAlign:'right'}}>P75</th>
                    <th style={{textAlign:'right'}}>P95</th>
                    <th style={{textAlign:'right'}}>Breaches ↓</th>
                    <th>Distribution</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stations.map(([s, th, p, p50, p75, p95, b, st], i) => (
                    <tr key={i} style={{background: st === 'breach' ? 'oklch(96% 0.05 25)' : 'var(--paper)'}}>
                      <td style={{fontFamily:'IBM Plex Sans Thai', fontWeight:600}}>{s}</td>
                      <td style={{fontFamily:'IBM Plex Sans Thai', color:'var(--ink-faint)'}}>{th}</td>
                      <td style={{textAlign:'right'}}>{p}</td>
                      <td style={{textAlign:'right'}}>{p50}</td>
                      <td style={{textAlign:'right'}}>{p75}</td>
                      <td style={{textAlign:'right', fontWeight: st === 'breach' ? 700 : 400}}>{p95}</td>
                      <td style={{textAlign:'right', fontWeight:700, color: b > 0 ? 'var(--warn)' : 'var(--ink-faint)'}}>{b}</td>
                      <td style={{padding:4, width:200}}>
                        <div className="sla-bar">
                          <div className="fill" style={{width: `${Math.min(95, parseInt(p50)*4)}%`, background: st === 'breach' ? 'oklch(75% 0.18 25)' : st === 'warn' ? 'oklch(80% 0.15 75)' : 'var(--teal)'}}/>
                        </div>
                      </td>
                      <td>
                        <span className={`wf-chip ${st === 'breach' ? 'warn' : st === 'warn' ? 'pink' : 'teal'}`} style={{fontSize:10}}>
                          {st === 'breach' ? 'BREACH' : st === 'warn' ? 'AT RISK' : 'OK'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{display:'grid', gridTemplateColumns:'1.2fr 1fr 1fr', gap:14, flex:1, minHeight:0}}>
              <div className="wf-card" style={{padding:14}}>
                <div className="hand" style={{fontSize:20}}>Selected: Doctor → Lab</div>
                <div className="divider-h dashed"/>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, fontSize:12}}>
                  <div><div style={{color:'var(--ink-faint)', fontSize:10}}>Median wait</div><div className="mono" style={{fontSize:18, fontWeight:600}}>8m 40s</div></div>
                  <div><div style={{color:'var(--ink-faint)', fontSize:10}}>P95 wait</div><div className="mono" style={{fontSize:18, fontWeight:600, color:'var(--warn)'}}>24m 30s</div></div>
                  <div><div style={{color:'var(--ink-faint)', fontSize:10}}>Breach SLA</div><div className="mono" style={{fontSize:18, fontWeight:600}}>3 / 124</div></div>
                  <div><div style={{color:'var(--ink-faint)', fontSize:10}}>Worst hour</div><div className="mono" style={{fontSize:18, fontWeight:600}}>11:00–12:00</div></div>
                </div>
                <div className="divider-h dashed"/>
                <div style={{fontSize:11, color:'var(--ink-faint)'}}>Hour distribution</div>
                <svg viewBox="0 0 280 80" style={{width:'100%', height:80}}>
                  {[20,35,28,45,72,68,40,30,25,38,22,18].map((h, i) => (
                    <rect key={i} x={i*22 + 6} y={80-h} width="16" height={h} fill={h > 60 ? 'oklch(75% 0.18 25)' : 'var(--teal)'}/>
                  ))}
                </svg>
              </div>

              <div className="wf-card" style={{padding:14}}>
                <div className="hand" style={{fontSize:20}}>Top ICD-10 today</div>
                <div className="divider-h dashed"/>
                {[
                  ['N72', 'Cervicitis', 18, 'pink'],
                  ['B97', 'Other viral inf.', 14, 'teal'],
                  ['N76', 'Acute vaginitis', 12, 'pink'],
                  ['A54', 'Gonococcal', 8, 'teal'],
                  ['Z11', 'STI screening', 22, 'pink'],
                ].map(([c, n, v, color], i) => (
                  <div key={i} style={{display:'flex', alignItems:'center', gap:8, padding:'4px 0'}}>
                    <span className="mono" style={{minWidth:42, fontWeight:700}}>{c}</span>
                    <span style={{flex:1, fontSize:12}}>{n}</span>
                    <div className="sla-bar" style={{width:80}}><div className="fill" style={{width: `${v*4}%`, background: color === 'pink' ? 'var(--pink-deep)' : 'var(--teal-deep)'}}/></div>
                    <span className="mono" style={{minWidth:24, textAlign:'right', fontSize:12}}>{v}</span>
                  </div>
                ))}
              </div>

              <div className="wf-card" style={{padding:14}}>
                <div className="hand" style={{fontSize:20}}>Revenue today</div>
                <div className="divider-h dashed"/>
                <div className="hand" style={{fontSize:48, color:'var(--teal-deep)'}}>฿84,320</div>
                <div style={{fontSize:11, color:'var(--ink-faint)'}}>+8.4% vs same-weekday avg · 30d</div>
                <div className="divider-h dashed"/>
                <div style={{fontSize:11, marginBottom:4}}>Mix</div>
                <div style={{display:'flex', height:18, borderRadius:3, overflow:'hidden', border:'1.5px solid var(--rule)'}}>
                  <div style={{flex:0.55, background:'var(--pink)'}}/>
                  <div style={{flex:0.30, background:'var(--teal)'}}/>
                  <div style={{flex:0.15, background:'var(--paper)'}}/>
                </div>
                <div style={{display:'flex', justifyContent:'space-between', fontSize:10, marginTop:4, color:'var(--ink-faint)'}}>
                  <span>Meds 55%</span><span>Services 30%</span><span>Lab 15%</span>
                </div>
              </div>
            </div>
            <Note top={285} left={420} width={170} arrow="up-left">Sorted by breaches by default — director sees the worst row first</Note>
          </div>
        </AppFrame>
      </div>
    </>
  );
}

// ============ DIRECTOR C — Kanban ============
function DirectorC() {
  const stations = [
    ['Reg', 'เวชระเบียน', 4, 'pink'],
    ['Triage', 'พยาบาล', 6, 'teal'],
    ['Doctor', 'แพทย์', 9, 'pink'],
    ['Lab', 'แลป', 12, 'teal'],
    ['Pharm', 'เภสัช', 5, 'pink'],
    ['Cashier', 'การเงิน', 3, 'teal'],
  ];
  const cards = [
    [['Q-A12', '04:21', 'ok'], ['Q-A14', '02:10', 'ok'], ['Q-A15', '01:30', 'ok'], ['Q-A18', '00:40', 'ok']],
    [['Q-A11', '08:05', 'warn'], ['Q-A09', '11:30', 'breach'], ['Q-A10', '07:15', 'warn'], ['Q-A07', '06:00', 'ok'], ['Q-A06', '05:20', 'ok'], ['Q-A05', '04:30', 'ok']],
    [['Q-A04', '24:30', 'breach'], ['Q-A03', '18:10', 'warn'], ['Q-A02', '12:00', 'warn'], ['Q-A01', '11:00', 'warn'], ['Q-B12', '08:15', 'warn'], ['Q-B10', '06:30', 'ok'], ['Q-B08', '05:00', 'ok'], ['Q-B07', '04:00', 'ok'], ['Q-B05', '02:00', 'ok']],
    [['Q-Z01', '47:10', 'breach'], ['Q-Z02', '32:15', 'breach'], ['Q-Z03', '24:00', 'warn'], ['Q-Z04', '18:30', 'warn'], ['Q-Z05', '14:20', 'warn'], ['Q-Z06', '10:00', 'warn'], ['Q-Z07', '08:00', 'ok'], ['Q-Z08', '06:30', 'ok'], ['Q-Z09', '04:30', 'ok'], ['Q-Z10', '03:10', 'ok'], ['Q-Z11', '02:00', 'ok'], ['Q-Z12', '01:00', 'ok']],
    [['Q-P03', '15:30', 'breach'], ['Q-P04', '11:00', 'warn'], ['Q-P05', '08:00', 'warn'], ['Q-P06', '06:00', 'ok'], ['Q-P07', '03:00', 'ok']],
    [['Q-C02', '07:00', 'ok'], ['Q-C03', '04:30', 'ok'], ['Q-C04', '02:00', 'ok']],
  ];
  return (
    <>
      <SlideHeader section="Director · C" role="ผู้บริหาร"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
          <div>
            <div className="slide-eyebrow">Director · variation C</div>
            <h2 className="slide-title" style={{fontSize:44}}>Live SLA kanban.</h2>
            <div style={{fontSize:13, color:'var(--ink-soft)'}}>Stations as columns · cards = patients · timer chips redden as wait grows.</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-chip pink">layout: kanban</span>
            <span className="wf-chip teal">live · 2s tick</span>
          </div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Director · live ops" height={840}>
          <div style={{flex:1, padding:18, display:'flex', flexDirection:'column', gap:14, overflow:'hidden'}}>
            <div style={{display:'flex', gap:14, alignItems:'center'}}>
              <div className="hand" style={{fontSize:26}}>Live floor · 30 Apr · 11:42</div>
              <div style={{flex:1}}/>
              <span className="wf-chip">39 in flow</span>
              <span className="wf-chip warn">5 SLA breaches</span>
              <span className="wf-chip teal">median 52m</span>
              <button className="wf-btn">Pause refresh</button>
            </div>

            <div style={{display:'grid', gridTemplateColumns:`repeat(${stations.length}, 1fr)`, gap:10, flex:1, minHeight:0, overflow:'hidden'}}>
              {stations.map(([k, th, count, color], i) => (
                <div key={k} style={{display:'flex', flexDirection:'column', minHeight:0}}>
                  <div className="sketch" style={{padding:'8px 10px', background: color === 'pink' ? 'var(--pink)' : 'var(--teal)', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <div>
                      <div className="hand" style={{fontSize:18}}>{k}</div>
                      <div style={{fontSize:10, color:'var(--ink-faint)'}}>{th}</div>
                    </div>
                    <div className="hand" style={{fontSize:24}}>{count}</div>
                  </div>
                  <div style={{flex:1, padding:6, display:'flex', flexDirection:'column', gap:6, overflow:'hidden', borderLeft:'1.5px dashed var(--rule)', borderRight:'1.5px dashed var(--rule)', borderBottom:'1.5px solid var(--rule)', background:'var(--paper)'}}>
                    {cards[i].slice(0, 9).map(([q, t, st], j) => (
                      <div key={j} className="sketch" style={{padding:'5px 8px', display:'flex', justifyContent:'space-between', alignItems:'center', background: st === 'breach' ? 'oklch(94% 0.10 25)' : 'var(--paper)', borderColor: st === 'breach' ? 'var(--warn)' : 'var(--rule)', borderWidth: st === 'breach' ? 2 : 1.5}}>
                        <span className="mono" style={{fontSize:11, fontWeight:600}}>{q}</span>
                        <span className="mono" style={{fontSize:11, color: st === 'breach' ? 'var(--warn)' : st === 'warn' ? 'oklch(55% 0.16 70)' : 'var(--ink-faint)', fontWeight: st === 'ok' ? 400 : 700}}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:10}}>
              <div className="wf-card" style={{padding:10}}>
                <div style={{fontSize:10, color:'var(--ink-faint)'}}>Median door-discharge</div>
                <div className="hand" style={{fontSize:32}}>52 min</div>
              </div>
              <div className="wf-card" style={{padding:10, background:'var(--pink)'}}>
                <div style={{fontSize:10, color:'var(--ink-faint)'}}>Bottleneck now</div>
                <div className="hand" style={{fontSize:24}}>Lab · 12 in queue</div>
              </div>
              <div className="wf-card" style={{padding:10}}>
                <div style={{fontSize:10, color:'var(--ink-faint)'}}>Today's revenue</div>
                <div className="hand" style={{fontSize:32, color:'var(--teal-deep)'}}>฿84,320</div>
              </div>
              <div className="wf-card" style={{padding:10, background:'var(--teal)'}}>
                <div style={{fontSize:10, color:'var(--ink-faint)'}}>STI screens (Z11)</div>
                <div className="hand" style={{fontSize:32}}>22 today</div>
              </div>
            </div>
            <Note top={300} left={680} width={170} arrow="up-right">Card timer reddens past P75 · turns alarmed past P95</Note>
          </div>
        </AppFrame>
      </div>
    </>
  );
}

window.DirectorSlides = { DirectorIntro, DirectorA, DirectorB, DirectorC };
Object.assign(window, { DirectorIntro, DirectorA, DirectorB, DirectorC });
