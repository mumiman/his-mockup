// Cross-cutting patterns + Next steps

function PatternsSlide() {
  return (
    <>
      <SlideHeader section="Patterns"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <SlideTitle eyebrow="Across every role" en="Cross-cutting patterns." th="ลวดลายที่ใช้ร่วมกันทุกหน้าจอ" underlineWidth={520} sub="Six patterns that show up everywhere — keeping the system feeling coherent across very different jobs."/>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14, marginTop:24, height:580}}>
          <div className="sketch rough" style={{padding:16, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:24}}>Anonymous toggle</div>
            <div className="divider-h dashed"/>
            <div style={{fontSize:12, color:'var(--ink-soft)', marginBottom:10}}>Top-right header. Off by default. Click → all PHI swapped for HN code on every screen, instantly.</div>
            <PatientBanner anonymous={false}/>
            <div style={{height:8}}/>
            <PatientBanner anonymous={true}/>
          </div>

          <div className="sketch rough" style={{padding:16, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:24}}>Hard-stop allergy modal</div>
            <div className="divider-h dashed"/>
            <div style={{fontSize:12, color:'var(--ink-soft)', marginBottom:10}}>Same modal at order (doctor) and dispense (pharm). Override requires PIN + reason; logged.</div>
            <div className="modal-card" style={{transform:'scale(0.8)', transformOrigin:'top left', width:'125%'}}>
              <div style={{fontSize:11, color:'var(--warn)', fontWeight:700, textTransform:'uppercase'}}>HARD STOP</div>
              <div className="hand" style={{fontSize:24, marginTop:4}}>Allergy match: Penicillin</div>
              <div style={{fontSize:11, marginTop:6}}>Drug Amoxicillin is in the same class…</div>
              <div style={{display:'flex', gap:6, marginTop:10}}>
                <button className="wf-btn ghost" style={{flex:1, fontSize:11}}>Cancel</button>
                <button className="wf-btn" style={{flex:1, fontSize:11, color:'var(--warn)', borderColor:'var(--warn)'}}>Override (PIN)</button>
              </div>
            </div>
          </div>

          <div className="sketch rough" style={{padding:16, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:24}}>Fuzzy command (/)</div>
            <div className="divider-h dashed"/>
            <div style={{fontSize:12, color:'var(--ink-soft)', marginBottom:10}}>Single key opens search across ICD-10, drugs, procedures, jumps, macros. &lt; 100ms.</div>
            <div className="sketch" style={{padding:0, background:'var(--paper)'}}>
              <div style={{padding:'8px 12px', borderBottom:'1.5px solid var(--rule)', fontSize:13}}>
                <span className="mono">/</span> <span>azith</span>
              </div>
              <div style={{padding:'6px 12px', fontSize:11, background:'var(--pink)'}}>
                <span className="mono" style={{fontWeight:700}}>Rx</span> Azithromycin 500 mg · 2 tab × 1
              </div>
              <div style={{padding:'6px 12px', fontSize:11}}>
                <span className="mono">!macro</span> /azith-cervicitis
              </div>
            </div>
          </div>

          <div className="sketch rough" style={{padding:16, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:24}}>Macros & quick-text</div>
            <div className="divider-h dashed"/>
            <div style={{fontSize:12, color:'var(--ink-soft)', marginBottom:10}}>Sticky phrases per role. Personal + clinic-wide. Kept short, mono-style for visibility.</div>
            <div style={{display:'flex', flexWrap:'wrap', gap:6}}>
              {['/safe-sex','/condoms','/return-7d','/partner-tx','/abstain','/no-fever','/lmp','/follow-vdrl','/empty-stomach','/no-alcohol'].map(m => (
                <span key={m} className="wf-chip mono" style={{fontSize:11}}>{m}</span>
              ))}
            </div>
          </div>

          <div className="sketch rough" style={{padding:16, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:24}}>SLA chip on every visit</div>
            <div className="divider-h dashed"/>
            <div style={{fontSize:12, color:'var(--ink-soft)', marginBottom:10}}>Top banner on every screen shows current station's wait. Reddens past P75; alarmed past P95.</div>
            <div style={{display:'flex', gap:6, flexDirection:'column'}}>
              <span className="wf-chip teal">Q-A12 · waited 02:10 · OK</span>
              <span className="wf-chip pink">Q-A11 · waited 08:20 · at risk</span>
              <span className="wf-chip warn">Q-Z01 · waited 47:10 · BREACH</span>
            </div>
          </div>

          <div className="sketch rough" style={{padding:16, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:24}}>Backdate & audit</div>
            <div className="divider-h dashed"/>
            <div style={{fontSize:12, color:'var(--ink-soft)', marginBottom:10}}>Authorized roles can backdate any record. Reason required. Original timestamp preserved + visible on hover.</div>
            <div className="wf-card" style={{padding:10, fontSize:12}}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <span className="mono">Recorded: 30 Apr · 10:14</span>
                <span className="wf-chip pink" style={{fontSize:9}}>backdated</span>
              </div>
              <div style={{fontSize:10, color:'var(--ink-faint)', marginTop:2}}>by ภญ. กชกร · reason: card-reader offline · approved by IT</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function NextStepsSlide() {
  const phases = [
    ['Phase 1', 'Foundation', 'Smart Card flow · auth · audit ledger · core domain · OpenSearch index', 'pink'],
    ['Phase 2', 'Critical screens', 'Doctor + Nurse + Pharmacy · hard-stop allergy · macros · fuzzy search', 'teal'],
    ['Phase 3', 'Workflows', 'Lab + Cashier + Records · SLA tracker live · QR PromptPay', 'pink'],
    ['Phase 4', 'Insight', 'Director dashboard · TimescaleDB · ICD-10 heatmap · daily revenue', 'teal'],
    ['Phase 5', 'Hardening', 'IT admin · backups · monitoring · pen test · pilot in 1 clinic day', 'paper'],
  ];
  return (
    <>
      <SlideHeader section="Next"/>
      <div style={{paddingTop:60, height:'100%'}}>
        <SlideTitle eyebrow="From here" en="What we'd build first." th="ลำดับการพัฒนา" underlineWidth={420} sub="A 5-phase rollout. Each phase ships something usable; pilot in one clinic day at the end of phase 5."/>

        <div style={{display:'flex', gap:14, marginTop:24, marginBottom:18}}>
          {phases.map(([p, h, d, c], i) => (
            <div key={p} className="sketch rough" style={{padding:16, background: c === 'pink' ? 'var(--pink)' : c === 'teal' ? 'var(--teal)' : 'var(--paper)', flex:1}}>
              <div className="hand" style={{fontSize:32, color:'var(--ink)'}}>{p}</div>
              <div style={{fontSize:18, fontWeight:700, marginTop:4}}>{h}</div>
              <div className="divider-h dashed"/>
              <div style={{fontSize:13, color:'var(--ink-soft)', lineHeight:1.5}}>{d}</div>
              <div className="mono" style={{fontSize:10, color:'var(--ink-faint)', marginTop:10}}>~{4 + i*2} weeks</div>
            </div>
          ))}
        </div>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14, marginTop:14}}>
          <div className="callout" style={{background:'var(--pink)'}}>
            <strong>What I need from you:</strong>
            <ul style={{margin:'6px 0 0 16px', padding:0, fontSize:13, lineHeight:1.5}}>
              <li>Pick one direction per critical screen (A/B/C)</li>
              <li>Confirm STI risk question set</li>
              <li>Sample of legacy V/S input flow (video clip OK)</li>
              <li>NHSO sandbox creds for eligibility test</li>
            </ul>
          </div>
          <div className="callout">
            <strong>Open questions:</strong>
            <ul style={{margin:'6px 0 0 16px', padding:0, fontSize:13, lineHeight:1.5}}>
              <li>Anonymous mode default per-clinic-day or per-patient?</li>
              <li>Allergy override — clinic head only, or doctor with reason?</li>
              <li>Director dashboard — kiosk-mounted TV view too?</li>
              <li>Bilingual labels — Thai-only on tablet for nurses?</li>
            </ul>
          </div>
          <div className="callout" style={{background:'var(--teal)'}}>
            <strong>Risks to mitigate:</strong>
            <ul style={{margin:'6px 0 0 16px', padding:0, fontSize:13, lineHeight:1.5}}>
              <li>Smart Card driver compatibility (Win 7/10/11)</li>
              <li>NHSO eligibility API stability — cache aggressively</li>
              <li>Macro adoption — needs nurse + doctor co-design</li>
              <li>Anonymous mode UX consistency across 27 screens</li>
            </ul>
          </div>
        </div>

        <div style={{position:'absolute', bottom:60, left:'var(--pad)', right:'var(--pad)', display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'1.5px dashed var(--rule)', paddingTop:14}}>
          <div className="hand" style={{fontSize:24}}>ขอบคุณครับ · Thank you</div>
          <div className="mono" style={{fontSize:11, color:'var(--ink-faint)'}}>HIS Pattayarak · v0.1 wireframes · 30 APR 2026</div>
        </div>
      </div>
    </>
  );
}

window.ClosingSlides = { PatternsSlide, NextStepsSlide };
Object.assign(window, { PatternsSlide, NextStepsSlide });
