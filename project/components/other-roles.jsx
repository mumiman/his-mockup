// Other role dashboards — Records, Pharmacist, Lab Tech, Cashier, IT Admin

function RecordsSlide() {
  return (
    <>
      <SlideHeader section="Role · Records" role="เวชระเบียน"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{marginBottom:14}}>
          <div className="slide-eyebrow">Role · Medical records</div>
          <h2 className="slide-title" style={{fontSize:44}}>Smart Card → registered in 30 seconds.</h2>
          <div style={{fontSize:13, color:'var(--ink-soft)'}}>Insert card → fields auto-fill → verify สิทธิ์ → issue queue. Manual entry available as fallback.</div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Records · /register" height={820}>
          <Sidebar active="Records"/>
          <div style={{flex:1, display:'grid', gridTemplateColumns:'1fr 1.2fr 0.9fr', minHeight:0}}>
            <div style={{padding:18, borderRight:'1.5px solid var(--rule)'}}>
              <div className="hand" style={{fontSize:24}}>1 · Smart Card</div>
              <div className="divider-h dashed"/>
              <div className="wf-img" style={{height:160, marginBottom:10}}>SMART CARD READER · placeholder</div>
              <div className="wf-card" style={{padding:10, background:'var(--teal)'}}>
                <div style={{fontSize:11, color:'var(--ink-faint)'}}>Card detected · reading...</div>
                <div className="mono" style={{fontSize:14, fontWeight:600, marginTop:4}}>1-1010-XXXXX-XX-X</div>
                <div style={{fontSize:11, marginTop:4}}>✓ Photo · ✓ Address · ✓ Demographics</div>
              </div>
              <div style={{display:'flex', gap:6, marginTop:10}}>
                <button className="wf-btn ghost" style={{flex:1}}>Manual entry</button>
                <button className="wf-btn primary" style={{flex:1}}>Pull data ↓</button>
              </div>
              <div style={{marginTop:18, fontSize:11, color:'var(--ink-faint)'}}>Or search existing patient</div>
              <div className="wf-input dashed" style={{marginTop:6}}>🔍 HN, name, phone…</div>
            </div>

            <div style={{padding:18, borderRight:'1.5px solid var(--rule)', overflow:'hidden'}}>
              <div className="hand" style={{fontSize:24}}>2 · Demographics</div>
              <div className="divider-h dashed"/>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
                {[
                  ['First name (TH)', 'นภัสสร'],
                  ['Last name (TH)', 'พ.'],
                  ['First name (EN)', 'Naphatsorn'],
                  ['Last name (EN)', 'P.'],
                  ['Date of birth', '14 Mar 2002'],
                  ['Sex at birth', 'Female'],
                  ['Gender identity', 'Female'],
                  ['Phone', '08X-XXX-XXXX'],
                ].map(([l, v]) => (
                  <div key={l} className="wf-input">
                    <span className="label">{l}</span>
                    <span style={{flex:1, textAlign:'right'}}>{v}</span>
                  </div>
                ))}
                <div className="wf-input"><span className="label">Race</span><span style={{flex:1, textAlign:'right'}}>Thai</span></div>
                <div className="wf-input"><span className="label">Nationality</span><span style={{flex:1, textAlign:'right'}}>Thai</span></div>
              </div>
              <div className="callout" style={{marginTop:10, fontSize:11}}><strong>Simplified:</strong> Race/Nationality are 1 field each, defaulting from card. No nested cascades.</div>

              <div className="hand" style={{fontSize:20, marginTop:16}}>Address (from card)</div>
              <div className="wf-card" style={{padding:8, fontSize:12}}>
                123/45 ถ.สุขุมวิท ต.ศรีราชา อ.ศรีราชา จ.ชลบุรี 20110
              </div>
            </div>

            <div style={{padding:18, overflow:'hidden'}}>
              <div className="hand" style={{fontSize:24}}>3 · Coverage &amp; queue</div>
              <div className="divider-h dashed"/>
              <div style={{fontSize:11, color:'var(--ink-faint)'}}>NHSO eligibility check</div>
              <div className="wf-card" style={{padding:10, background:'var(--pink)'}}>
                <div style={{display:'flex', justifyContent:'space-between'}}>
                  <span style={{fontWeight:600}}>บัตรทอง (UC)</span>
                  <span className="wf-chip teal" style={{fontSize:10}}>verified · 0.4s</span>
                </div>
                <div style={{fontSize:11, color:'var(--ink-soft)', marginTop:2}}>Main: รพ.ศรีราชา · valid through 2026-12-31</div>
              </div>
              <div className="wf-card" style={{padding:10, marginTop:8}}>
                <div style={{fontSize:11, color:'var(--ink-faint)'}}>Visit type</div>
                <div style={{display:'flex', gap:6, marginTop:6, flexWrap:'wrap'}}>
                  <span className="wf-chip pink">STI walk-in</span>
                  <span className="wf-chip">Follow-up</span>
                  <span className="wf-chip">Anonymous (นิรนาม)</span>
                  <span className="wf-chip">Counselling</span>
                </div>
              </div>
              <div className="wf-card" style={{padding:10, marginTop:8}}>
                <div style={{fontSize:11, color:'var(--ink-faint)'}}>Queue issued</div>
                <div className="hand" style={{fontSize:60, color:'var(--teal-deep)', lineHeight:1}}>Q-A12</div>
                <div style={{fontSize:11}}>→ พยาบาลคัดกรอง · 4 ahead · ~12 min</div>
              </div>
              <button className="wf-btn primary" style={{width:'100%', marginTop:14, padding:12}}>Print ticket &amp; complete →</button>
              <Note top={310} left={-220} width={200} arrow="right">Anonymous toggle here masks name on every downstream screen</Note>
            </div>
          </div>
        </AppFrame>
      </div>
    </>
  );
}

function PharmacistSlide() {
  return (
    <>
      <SlideHeader section="Role · Pharmacist" role="เภสัชกร"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{marginBottom:14}}>
          <div className="slide-eyebrow">Role · Pharmacist</div>
          <h2 className="slide-title" style={{fontSize:44}}>Hard-stop allergy. Pictures of pills.</h2>
          <div style={{fontSize:13, color:'var(--ink-soft)'}}>Rx queue → blocking modal if allergy match → counsel macros → dispense.</div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Pharmacy · /queue" height={820}>
          <Sidebar active="Pharmacy"/>
          <div style={{flex:1, display:'grid', gridTemplateColumns:'0.9fr 1.4fr 1fr', minHeight:0, position:'relative'}}>
            {/* Queue */}
            <div style={{padding:14, borderRight:'1.5px solid var(--rule)'}}>
              <div className="hand" style={{fontSize:22}}>Rx queue · 8</div>
              <div className="divider-h dashed"/>
              {[
                ['Q-A09', 'Penic. allergy', '⚠', 'breach', true],
                ['Q-A12', '2 items', '04:21', 'ok', false],
                ['Q-A14', '1 item', '03:00', 'ok', false],
                ['Q-A11', '4 items · DM', '02:30', 'ok', false],
                ['Q-A10', '3 items', '01:50', 'ok', false],
                ['Q-A07', '1 item · STI', '01:15', 'ok', false],
                ['Q-A05', '2 items', '00:40', 'ok', false],
                ['Q-A03', 'Counsel only', '00:20', 'ok', false],
              ].map(([q, n, t, s, sel], i) => (
                <div key={i} className="wf-card" style={{padding:8, marginTop:6, background: sel ? 'oklch(94% 0.10 25)' : 'var(--paper)', borderColor: sel ? 'var(--warn)' : 'var(--rule)', borderWidth: sel ? 2 : 1.5}}>
                  <div style={{display:'flex', justifyContent:'space-between'}}>
                    <span className="mono" style={{fontWeight:700, fontSize:12}}>{q}</span>
                    <span className="mono" style={{fontSize:11, color: s === 'breach' ? 'var(--warn)' : 'var(--ink-faint)', fontWeight: s === 'breach' ? 700 : 400}}>{t}</span>
                  </div>
                  <div style={{fontSize:11, color:'var(--ink-soft)', marginTop:2}}>{n}</div>
                </div>
              ))}
            </div>

            {/* Detail */}
            <div style={{padding:14, borderRight:'1.5px solid var(--rule)', overflow:'hidden'}}>
              <PatientBanner hn="HN-65-00399" visit="OPD-2026-0139"/>
              <div className="hand" style={{fontSize:22, marginTop:10}}>Prescription detail</div>
              <div className="divider-h dashed"/>
              {[
                ['Cefixime 400 mg tab', '1 tab PO × 1', 'pink', false],
                ['Doxycycline 100 mg cap', '1 cap PO bid × 7d', 'teal', false],
                ['Amoxicillin 500 mg cap', '1 cap PO tid × 5d', 'warn', true],
              ].map(([n, sig, color, alert], i) => (
                <div key={i} className="wf-card" style={{padding:10, marginTop:8, background: alert ? 'oklch(94% 0.10 25)' : color === 'pink' ? 'var(--pink)' : color === 'teal' ? 'var(--teal)' : 'var(--paper)', borderColor: alert ? 'var(--warn)' : 'var(--rule)', borderWidth: alert ? 2 : 1.5, display:'flex', gap:12, alignItems:'center'}}>
                  <div className="wf-img" style={{width:64, height:48, fontSize:9}}>PILL · IMAGE</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:14, fontWeight:600}}>{n}</div>
                    <div className="mono" style={{fontSize:11, color:'var(--ink-faint)'}}>{sig}</div>
                    {alert && <div style={{color:'var(--warn)', fontSize:11, fontWeight:700, marginTop:4}}>⚠ HARD STOP — patient allergic to Penicillin</div>}
                  </div>
                  <div className="cb on"/>
                </div>
              ))}

              <div className="hand" style={{fontSize:18, marginTop:16}}>Counsel notes</div>
              <div style={{display:'flex', gap:6, flexWrap:'wrap', marginTop:6}}>
                {['/empty-stomach','/no-alcohol','/finish-course','/return-2wk','/partner-tx','/contraception'].map(m => (
                  <span key={m} className="wf-chip mono" style={{fontSize:10}}>{m}</span>
                ))}
              </div>
              <div className="wf-input dashed" style={{minHeight:50, alignItems:'flex-start', fontSize:12, color:'var(--ink-faint)', marginTop:8}}>
                Counseled on Doxy: take w/ food, avoid sun, no dairy w/in 2h…
              </div>
            </div>

            {/* Right — totals + dispense */}
            <div style={{padding:14}}>
              <div className="hand" style={{fontSize:20}}>Allergy guard</div>
              <div className="divider-h dashed"/>
              <div className="wf-card" style={{padding:10, background:'oklch(96% 0.04 25)', borderColor:'var(--warn)'}}>
                <div style={{color:'var(--warn)', fontWeight:700}}>Penicillin · Sulfa</div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:2}}>Auto-checked at order (doctor) AND dispense (here)</div>
              </div>

              <div className="hand" style={{fontSize:20, marginTop:14}}>Stock check</div>
              <div className="divider-h dashed"/>
              {[['Cefixime', 'OK · 240 tab'], ['Doxycycline', 'OK · 1240 cap'], ['Amoxicillin', 'BLOCKED']].map(([n, st], i) => (
                <div key={i} style={{display:'flex', justifyContent:'space-between', padding:'4px 0', fontSize:12, borderBottom: i < 2 ? '1px dashed var(--grid)' : 'none'}}>
                  <span>{n}</span>
                  <span className={`wf-chip ${st === 'BLOCKED' ? 'warn' : 'teal'}`} style={{fontSize:10}}>{st}</span>
                </div>
              ))}

              <div style={{flex:1}}/>
              <div style={{position:'absolute', bottom:14, right:14, left:'calc(33.3% + 0.6fr * (100% / 3.3))', display:'flex', gap:6, padding:14, right:14}}/>
              <div style={{display:'flex', gap:6, marginTop:18}}>
                <button className="wf-btn ghost" style={{flex:1}}>Hold</button>
                <button className="wf-btn primary" style={{flex:1.6}} disabled>Dispense (resolve allergy)</button>
              </div>
            </div>

            {/* Allergy modal blocking overlay */}
            <div className="modal-overlay">
              <div className="modal-card">
                <div style={{fontSize:12, color:'var(--warn)', fontWeight:700, letterSpacing:0.1, textTransform:'uppercase'}}>HARD STOP · ALLERGY MATCH</div>
                <div className="hand" style={{fontSize:36, marginTop:6}}>Cannot dispense Amoxicillin</div>
                <div style={{fontSize:13, marginTop:8, lineHeight:1.5}}>
                  Patient <strong>HN-65-00399</strong> is recorded as allergic to <strong style={{color:'var(--warn)'}}>Penicillin</strong> (rash, 2019). Amoxicillin is a penicillin-class antibiotic.
                </div>
                <div style={{display:'flex', gap:8, marginTop:14}}>
                  <button className="wf-btn ghost" style={{flex:1}}>Return Rx to doctor</button>
                  <button className="wf-btn" style={{flex:1, borderColor:'var(--warn)', color:'var(--warn)'}}>Override (requires PIN + reason)</button>
                </div>
              </div>
            </div>
          </div>
        </AppFrame>
      </div>
    </>
  );
}

function LabSlide() {
  return (
    <>
      <SlideHeader section="Role · Lab tech" role="ห้องปฏิบัติการ"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{marginBottom:14}}>
          <div className="slide-eyebrow">Role · Lab technician</div>
          <h2 className="slide-title" style={{fontSize:44}}>Pending orders → results → reports.</h2>
          <div style={{fontSize:13, color:'var(--ink-soft)'}}>Filter by date / specimen, fast result entry, eGFR auto-calc from Cr.</div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Lab · /pending" height={820}>
          <Sidebar active="Lab"/>
          <div style={{flex:1, display:'grid', gridTemplateColumns:'1fr 1.2fr 0.9fr', minHeight:0}}>
            <div style={{padding:14, borderRight:'1.5px solid var(--rule)'}}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div className="hand" style={{fontSize:22}}>Pending · 14</div>
                <span className="wf-chip">filter</span>
              </div>
              <div className="divider-h dashed"/>
              <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
                {['Today', 'Serum', 'Swab', 'Urine', 'NAAT', 'STI'].map((c, i) => (
                  <span key={c} className={`wf-chip ${i < 2 ? 'pink' : ''}`} style={{fontSize:10}}>{c}</span>
                ))}
              </div>
              {[
                ['Q-A12', 'NAAT GC/CT · VDRL · HIV', 'Endocervical · Serum', '08:42', 'recv'],
                ['Q-A09', 'CBC · Cr · eGFR', 'Serum', '08:30', 'run'],
                ['Q-A07', 'Wet mount + KOH', 'Vaginal swab', '08:15', 'recv'],
                ['Q-A04', 'TPHA', 'Serum', '07:50', 'done'],
                ['Q-Z11', 'HBsAg · HCV', 'Serum', '07:30', 'run'],
              ].map(([q, t, sp, time, st], i) => (
                <div key={i} className="wf-card" style={{padding:8, marginTop:6, background: i === 0 ? 'var(--pink)' : 'var(--paper)'}}>
                  <div style={{display:'flex', justifyContent:'space-between'}}>
                    <span className="mono" style={{fontWeight:700, fontSize:12}}>{q}</span>
                    <span className={`wf-chip ${st === 'done' ? 'teal' : st === 'recv' ? '' : 'pink'}`} style={{fontSize:9}}>{st}</span>
                  </div>
                  <div style={{fontSize:11, marginTop:2}}>{t}</div>
                  <div style={{fontSize:10, color:'var(--ink-faint)'}}>{sp} · {time}</div>
                </div>
              ))}
            </div>

            <div style={{padding:14, borderRight:'1.5px solid var(--rule)', overflow:'hidden'}}>
              <PatientBanner/>
              <div className="hand" style={{fontSize:22, marginTop:10}}>Result entry · Q-A12</div>
              <div className="divider-h dashed"/>
              <div style={{display:'flex', gap:6, marginBottom:8}}>
                <span className="wf-chip pink">NAAT</span>
                <span className="wf-chip">VDRL</span>
                <span className="wf-chip">HIV</span>
                <span className="wf-chip">eGFR</span>
              </div>
              <div className="wf-card" style={{padding:12}}>
                <div style={{fontSize:12, fontWeight:700}}>NAAT · GC / CT</div>
                <div className="divider-h dashed"/>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8}}>
                  <div className="wf-input"><span className="label">N. gonorrhoeae</span><span className="mono" style={{fontWeight:600}}>POS</span></div>
                  <div className="wf-input"><span className="label">C. trachomatis</span><span className="mono" style={{fontWeight:600}}>POS</span></div>
                  <div className="wf-input"><span className="label">M. genitalium</span><span className="mono" style={{fontWeight:600}}>NEG</span></div>
                </div>
              </div>
              <div className="wf-card" style={{padding:12, marginTop:8, background:'var(--teal)'}}>
                <div style={{fontSize:12, fontWeight:700}}>eGFR · auto from Cr</div>
                <div className="divider-h dashed"/>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:8}}>
                  <div className="wf-input"><span className="label">Cr</span><span className="mono">0.78</span></div>
                  <div className="wf-input"><span className="label">Age</span><span className="mono">24</span></div>
                  <div className="wf-input"><span className="label">Sex</span><span className="mono">F</span></div>
                  <div className="wf-input" style={{background:'var(--paper)'}}><span className="label">eGFR</span><span className="mono" style={{fontWeight:700}}>108</span></div>
                </div>
                <div style={{fontSize:10, color:'var(--ink-faint)', marginTop:6}}>CKD-EPI 2021 · mL/min/1.73m²</div>
              </div>

              <div style={{display:'flex', gap:6, marginTop:14}}>
                <button className="wf-btn ghost" style={{flex:1}}>Save draft</button>
                <button className="wf-btn primary" style={{flex:2}}>Sign &amp; release → Doctor</button>
              </div>
            </div>

            <div style={{padding:14}}>
              <div className="hand" style={{fontSize:20}}>Specimen receiving</div>
              <div className="divider-h dashed"/>
              <div className="wf-input dashed" style={{padding:10, fontSize:12}}>📷 Scan barcode…</div>
              <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:8}}>Recently received</div>
              <div style={{display:'flex', flexDirection:'column', gap:4, marginTop:4, fontSize:11}}>
                {[['SP-0142-A', '08:42'], ['SP-0142-B', '08:42'], ['SP-0139-A', '08:30']].map(([id, t]) => (
                  <div key={id} className="wf-card" style={{padding:6, display:'flex', justifyContent:'space-between'}}>
                    <span className="mono">{id}</span>
                    <span style={{color:'var(--ink-faint)'}}>{t}</span>
                  </div>
                ))}
              </div>

              <div className="hand" style={{fontSize:20, marginTop:18}}>Today's report</div>
              <div className="divider-h dashed"/>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
                {[['Tests','312'],['Pos. STI','17'],['Avg TAT','24m'],['Released','268']].map(([l, v]) => (
                  <div key={l} className="wf-card" style={{padding:8}}>
                    <div style={{fontSize:10, color:'var(--ink-faint)'}}>{l}</div>
                    <div className="hand" style={{fontSize:24}}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AppFrame>
      </div>
    </>
  );
}

function CashierSlide() {
  return (
    <>
      <SlideHeader section="Role · Cashier" role="การเงิน"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{marginBottom:14}}>
          <div className="slide-eyebrow">Role · Cashier / finance</div>
          <h2 className="slide-title" style={{fontSize:44}}>Itemize · QR · receipt.</h2>
          <div style={{fontSize:13, color:'var(--ink-soft)'}}>Meds and services clearly separated. PromptPay QR + cash + card. Daily revenue at a glance.</div>
        </div>

        <AppFrame title="PATTAYARAK HIS · Cashier · /bill" height={820}>
          <Sidebar active="Cashier"/>
          <div style={{flex:1, display:'grid', gridTemplateColumns:'1.3fr 1fr', minHeight:0}}>
            <div style={{padding:18, borderRight:'1.5px solid var(--rule)', overflow:'hidden'}}>
              <PatientBanner/>
              <div style={{display:'flex', gap:14, marginTop:14}}>
                <div style={{flex:1}}>
                  <div className="hand" style={{fontSize:20}}>Services</div>
                  <div className="divider-h dashed"/>
                  <table className="wf-table">
                    <tbody>
                      {[['Consultation','1','200','200'],['Pelvic exam','1','300','300'],['NAAT GC/CT','1','1,200','1,200'],['VDRL · TPHA','1','350','350'],['HIV Ag/Ab','1','450','450']].map((row, i) => (
                        <tr key={i}>{row.map((c, j) => <td key={j} style={{textAlign: j > 0 ? 'right' : 'left'}}>{c}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{flex:1}}>
                  <div className="hand" style={{fontSize:20}}>Medications</div>
                  <div className="divider-h dashed"/>
                  <table className="wf-table">
                    <tbody>
                      {[['Azithromycin 500mg','2','25','50'],['Metronidazole 500mg','14','3','42'],['Counseling fee','1','100','100']].map((row, i) => (
                        <tr key={i}>{row.map((c, j) => <td key={j} style={{textAlign: j > 0 ? 'right' : 'left'}}>{c}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginTop:14}}>
                <div className="wf-card" style={{padding:10, background:'var(--pink)'}}>
                  <div style={{fontSize:11, color:'var(--ink-faint)'}}>Subtotal</div>
                  <div className="hand" style={{fontSize:32}}>฿2,692</div>
                </div>
                <div className="wf-card" style={{padding:10}}>
                  <div style={{fontSize:11, color:'var(--ink-faint)'}}>UC coverage</div>
                  <div className="hand" style={{fontSize:32, color:'var(--teal-deep)'}}>−฿2,492</div>
                </div>
                <div className="wf-card" style={{padding:10, background:'var(--teal)'}}>
                  <div style={{fontSize:11, color:'var(--ink-faint)'}}>Patient pays</div>
                  <div className="hand" style={{fontSize:32}}>฿200</div>
                </div>
              </div>
            </div>

            <div style={{padding:18}}>
              <div className="hand" style={{fontSize:22}}>Payment</div>
              <div className="divider-h dashed"/>
              <div style={{display:'flex', gap:8, marginBottom:10}}>
                {['QR PromptPay', 'Cash', 'Card', 'Voucher'].map((m, i) => (
                  <span key={m} className={`wf-chip ${i === 0 ? 'pink' : ''}`}>{m}</span>
                ))}
              </div>
              <div className="wf-img" style={{height:240, marginBottom:10}}>QR · PromptPay 200.00 · placeholder</div>
              <div style={{fontSize:11, color:'var(--ink-faint)', textAlign:'center'}}>Waiting for payment confirmation…</div>

              <div style={{display:'flex', gap:6, marginTop:14}}>
                <button className="wf-btn ghost" style={{flex:1}}>Hold bill</button>
                <button className="wf-btn primary" style={{flex:2}}>Mark paid &amp; print receipt</button>
              </div>

              <div className="hand" style={{fontSize:20, marginTop:20}}>Today's revenue</div>
              <div className="divider-h dashed"/>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
                {[['Total','฿84,320'],['Bills','120'],['QR %','62%'],['Cash %','31%']].map(([l, v]) => (
                  <div key={l} className="wf-card" style={{padding:8}}>
                    <div style={{fontSize:10, color:'var(--ink-faint)'}}>{l}</div>
                    <div className="hand" style={{fontSize:22}}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AppFrame>
      </div>
    </>
  );
}

function ITSlide() {
  return (
    <>
      <SlideHeader section="Role · IT admin"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <div style={{marginBottom:14}}>
          <div className="slide-eyebrow">Role · IT admin</div>
          <h2 className="slide-title" style={{fontSize:44}}>System health, errors, access.</h2>
          <div style={{fontSize:13, color:'var(--ink-soft)'}}>Live health dashboard, error log, user/role management, DB status.</div>
        </div>

        <AppFrame title="PATTAYARAK HIS · IT · /admin" height={820}>
          <Sidebar active="IT"/>
          <div style={{flex:1, padding:18, display:'grid', gridTemplateColumns:'1.3fr 1fr', gridTemplateRows:'auto 1fr', gap:14, minHeight:0, overflow:'hidden'}}>
            {/* KPI strip */}
            <div style={{gridColumn:'1 / -1', display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:10}}>
              {[
                ['API p95', '184ms', 'teal'],
                ['DB conns', '42/200', 'paper'],
                ['Errors / 5m', '3', 'pink'],
                ['Uptime 30d', '99.94%', 'teal'],
                ['Active users', '24', 'paper'],
                ['Backups', '✓ 11:00', 'teal'],
              ].map(([l, v, c], i) => (
                <div key={i} className="sketch" style={{padding:12, background: c === 'pink' ? 'var(--pink)' : c === 'teal' ? 'var(--teal)' : 'var(--paper)'}}>
                  <div style={{fontSize:10, color:'var(--ink-faint)', textTransform:'uppercase'}}>{l}</div>
                  <div className="hand" style={{fontSize:30}}>{v}</div>
                </div>
              ))}
            </div>

            {/* Logs */}
            <div className="wf-card" style={{padding:0, overflow:'hidden', display:'flex', flexDirection:'column'}}>
              <div style={{padding:'10px 14px', borderBottom:'1.5px solid var(--rule)', display:'flex', justifyContent:'space-between'}}>
                <div className="hand" style={{fontSize:20}}>Error log · live tail</div>
                <span className="wf-chip teal">tail · 2s</span>
              </div>
              <div style={{padding:'10px 14px', fontFamily:'JetBrains Mono', fontSize:11, lineHeight:1.6, background:'var(--bg)', flex:1, overflow:'hidden'}}>
                {[
                  ['11:42:18', 'WARN', 'lab-svc', 'NAAT result release retried (1/3) for Q-A12'],
                  ['11:41:55', 'ERROR', 'pharm-svc', 'Allergy lookup timeout · fell back to local cache'],
                  ['11:40:30', 'INFO', 'auth-svc', 'Smart card session refreshed for user-022'],
                  ['11:38:14', 'WARN', 'sla-tracker', 'Q-Z01 lab queue exceeded P95 (47m)'],
                  ['11:35:02', 'ERROR', 'doctor-svc', 'ICD-10 fuzzy index miss · re-indexed in 3.2s'],
                  ['11:33:40', 'INFO', 'records-svc', 'NHSO eligibility check OK (HN-65-00428)'],
                ].map(([t, lvl, svc, msg], i) => (
                  <div key={i} style={{display:'flex', gap:10}}>
                    <span style={{color:'var(--ink-faint)'}}>{t}</span>
                    <span style={{minWidth:46, color: lvl === 'ERROR' ? 'var(--warn)' : lvl === 'WARN' ? 'oklch(55% 0.16 70)' : 'var(--teal-deep)', fontWeight:700}}>{lvl}</span>
                    <span style={{minWidth:90, color:'var(--ink-soft)'}}>{svc}</span>
                    <span style={{flex:1}}>{msg}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Users */}
            <div className="wf-card" style={{padding:0, overflow:'hidden', display:'flex', flexDirection:'column'}}>
              <div style={{padding:'10px 14px', borderBottom:'1.5px solid var(--rule)', display:'flex', justifyContent:'space-between'}}>
                <div className="hand" style={{fontSize:20}}>Users &amp; roles</div>
                <button className="wf-btn ghost" style={{fontSize:11, padding:'4px 10px'}}>+ Add</button>
              </div>
              <table className="wf-table" style={{fontSize:11}}>
                <thead>
                  <tr><th>User</th><th>Role</th><th>Last seen</th><th>2FA</th></tr>
                </thead>
                <tbody>
                  {[
                    ['ภญ. กชกร', 'Pharmacist', '2m ago', '✓'],
                    ['นพ. สมชาย', 'Doctor', '1m ago', '✓'],
                    ['พ.พงษ์', 'Nurse', 'now', '✓'],
                    ['คุณวิไล', 'Records', '4m ago', '✓'],
                    ['คุณกานต์', 'Cashier', 'now', '—'],
                    ['ผอ. ณัฐ', 'Director', '08:30', '✓'],
                  ].map(([u, r, t, f], i) => (
                    <tr key={i}><td>{u}</td><td>{r}</td><td>{t}</td><td style={{textAlign:'center', color: f === '✓' ? 'var(--teal-deep)' : 'var(--warn)'}}>{f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AppFrame>
      </div>
    </>
  );
}

window.OtherRoles = { RecordsSlide, PharmacistSlide, LabSlide, CashierSlide, ITSlide };
Object.assign(window, { RecordsSlide, PharmacistSlide, LabSlide, CashierSlide, ITSlide });
