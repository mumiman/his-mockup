// Intro slides — cover, brief, principles, architecture, stack, journey, role map, design system

function CoverSlide() {
  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', justifyContent:'space-between', position:'relative'}}>
      <div className="deck-header">
        <div className="brand">
          <img src="assets/pattayarak-logo.png" alt=""/>
          <span>HIS Pattayarak<span style={{color:'var(--ink-faint)', fontWeight: 400}}> · STI Clinic</span></span>
        </div>
        <span className="hand" style={{fontSize:16}}>v0.1 · wireframes · for review</span>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.2fr 0.8fr', gap:40, alignItems:'center', marginTop:60}}>
        <div>
          <div className="slide-eyebrow" style={{marginBottom:24}}>Hospital Information System · MVP wireframe pack</div>
          <h1 style={{fontFamily:'Patrick Hand', fontSize:160, lineHeight:0.85, margin:0, letterSpacing:'-0.02em'}}>
            Pattayarak<br/>
            <span style={{color:'var(--pink-deep)'}}>STI Clinic</span><br/>
            <span style={{fontSize:80, color:'var(--teal-deep)'}}>HIS, redrawn.</span>
          </h1>
          <HandUnderline width={520}/>
          <div style={{marginTop:28, fontSize:18, color:'var(--ink-soft)', maxWidth:680, lineHeight:1.5}}>
            27 slides exploring an STI-clinic-specialized HIS — patient journey, system architecture, and 8 role-specific dashboards. <strong>3 critical screens</strong> get 3 distinct directions each.
          </div>
          <div style={{marginTop:32, display:'flex', gap:10, flexWrap:'wrap'}}>
            <span className="wf-chip pink">คลินิกนิรนาม · Anonymous mode</span>
            <span className="wf-chip teal">Smart Card ready</span>
            <span className="wf-chip">SLA tracking</span>
            <span className="wf-chip">Hard-stop allergy alerts</span>
            <span className="wf-chip">Macros & quick-text</span>
          </div>
        </div>

        <div style={{position:'relative', height:560}}>
          {/* Stacked sketchy cards preview */}
          <div className="sketch rough tilt-l" style={{position:'absolute', top:30, left:0, width:380, height:240, padding:14, background:'var(--pink)'}}>
            <div className="hand" style={{fontSize:22}}>Doctor's view</div>
            <div style={{display:'flex', gap:6, marginTop:8}}>
              <div className="sketch" style={{flex:1, height:24, background:'var(--paper)'}}/>
              <div className="sketch" style={{flex:1, height:24, background:'var(--paper)'}}/>
            </div>
            <div className="sketch dashed" style={{marginTop:8, height:120, background:'var(--paper)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--ink-faint)', fontSize:11, fontFamily:'JetBrains Mono'}}>
              ICD-10 · Rx · macros
            </div>
          </div>
          <div className="sketch rough tilt-r" style={{position:'absolute', top:160, left:140, width:380, height:240, padding:14, background:'var(--teal)'}}>
            <div className="hand" style={{fontSize:22}}>Nurse vitals</div>
            <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:6, marginTop:8}}>
              {['BP','HR','SpO₂','Temp','RR','Wt'].map(k => (
                <div key={k} className="sketch" style={{height:40, background:'var(--paper)', padding:'4px 6px', fontSize:10}}>
                  <div style={{color:'var(--ink-faint)', fontSize:9}}>{k}</div>
                  <div className="mono" style={{fontSize:14}}>···</div>
                </div>
              ))}
            </div>
          </div>
          <div className="sketch rough" style={{position:'absolute', top:300, left:40, width:380, height:200, padding:14, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:22, color:'var(--teal-deep)'}}>Director · SLA</div>
            <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:10}}>
              {[['Reg → Triage', 70], ['Triage → Doc', 45], ['Doc → Pharm', 80]].map(([l, w]) => (
                <div key={l} style={{display:'flex', alignItems:'center', gap:8}}>
                  <div style={{width:90, fontSize:10}}>{l}</div>
                  <div className="sla-bar" style={{flex:1}}>
                    <div className="fill" style={{width: `${w}%`}}/>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Note top={20} left={300} width={180} arrow="down-left">3 critical screens<br/>× 3 directions each</Note>
        </div>
      </div>

      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', fontSize:12, color:'var(--ink-faint)'}}>
        <div>
          <div className="hand" style={{fontSize:18, color:'var(--ink)'}}>Designed for ODPC.6 Chonburi · Pattayarak Health Unit</div>
          <div>Bilingual TH/EN · Desktop + tablet · 27 frames</div>
        </div>
        <div className="mono" style={{fontSize:11}}>30 APR 2026 · DECK 01/01</div>
      </div>
    </div>
  );
}

function BriefSlide() {
  const pros = [
    {h: 'Clean, minimal UI', th: 'ดูง่าย สบายตา', d: 'White theme, high contrast'},
    {h: 'Privacy-first', th: 'คลินิกนิรนาม', d: 'Anonymous mode, redaction layers'},
    {h: 'Macros & quick-text', th: 'ข้อความสำเร็จรูป', d: 'Reduce typing for clinicians'},
    {h: 'Medication images', th: 'รูปยาตอนสั่งจ่าย', d: 'Visual confirmation'},
    {h: 'STI-specific forms', th: 'แบบประเมินเฉพาะทาง', d: 'Risk + history tailored to STI'},
  ];
  const fixes = [
    {h: 'Vitals input bug', th: 'พิมพ์ V/S แล้ว Enter ติดขัด', d: 'Numeric inputs must allow Enter-to-next'},
    {h: 'Click fatigue', th: '3 หน้าจอกว่าจะกรอก BP', d: 'One-page triage + V/S'},
    {h: 'Slow search', th: 'ค้น ICD-10/ยา ช้า', d: 'Fuzzy autocomplete < 100ms'},
    {h: 'Rigid timestamps', th: 'แก้ย้อนหลังไม่ได้', d: 'Authorized backdating with audit trail'},
    {h: 'Race/Nationality bloat', th: 'ฟอร์มสัญชาติยุ่งยาก', d: 'Simplify demographics'},
  ];
  const news = [
    {h: 'Hard-stop allergy alerts', th: 'แจ้งเตือนแพ้ยาแบบบล็อก', d: 'Blocking modal at order + dispense'},
    {h: 'SLA tracking', th: 'จับเวลารอแต่ละจุด', d: 'Background timestamps per station'},
    {h: 'Lab workflow', th: 'จัดการ Lab ดียิ่งขึ้น', d: 'Filter by date, specimen, eGFR auto-calc'},
    {h: 'Smart Card integration', th: 'ดึงข้อมูลบัตรประชาชน', d: 'Auto-fill registration'},
  ];

  const Card = ({title, items, color}) => (
    <div className="sketch rough" style={{padding:18, background:color, height:'100%'}}>
      <div className="hand" style={{fontSize:32, marginBottom:8}}>{title}</div>
      <div className="divider-h dashed"/>
      <div style={{display:'flex', flexDirection:'column', gap:10, marginTop:10}}>
        {items.map((it,i) => (
          <div key={i} style={{display:'flex', gap:10, alignItems:'flex-start'}}>
            <div className="mono" style={{fontSize:11, color:'var(--ink-faint)', minWidth:18, paddingTop:2}}>{String(i+1).padStart(2,'0')}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:14, fontWeight:600}}>{it.h}</div>
              <div style={{fontSize:12, color:'var(--ink-soft)'}}>{it.th}</div>
              <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:2}}>{it.d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <SlideHeader section="01 · The Brief"/>
      <div style={{paddingTop:60}}>
        <SlideTitle eyebrow="What we heard" en="The brief, on a napkin." th="โจทย์ในหน้าเดียว" sub="Three columns: what to keep, what to fix, and what's brand-new for the MVP." underlineWidth={420}/>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:18, marginTop:20, height:600}}>
          <Card title="✓ Keep" items={pros} color="var(--pink)"/>
          <Card title="✗ Fix" items={fixes} color="oklch(92% 0.06 25)"/>
          <Card title="+ New" items={news} color="var(--teal)"/>
        </div>
      </div>
    </>
  );
}

function PrinciplesSlide() {
  const principles = [
    {n:'01', h:'Privacy is the default', th:'ความลับมาก่อน', d:'STI patients trust us with stigma. Identity layers off by default; clinician opts-in to reveal.'},
    {n:'02', h:'One screen, one job', th:'หนึ่งหน้าจอ ทำงานจบ', d:'No 3-screen pulls for blood pressure. Triage + V/S live together.'},
    {n:'03', h:'Keyboard before mouse', th:'แป้นพิมพ์มาก่อน', d:'Enter advances, Tab jumps fields, "/" opens command palette.'},
    {n:'04', h:'Search is the navigation', th:'ค้นหาคือเมนู', d:'Fuzzy match across ICD-10, drugs, procedures — < 100ms.'},
    {n:'05', h:'Loud where it matters', th:'เสียงดังเมื่อจำเป็น', d:'Drug allergy = blocking modal. Everything else stays quiet.'},
    {n:'06', h:'Forgive the past', th:'ย้อนหลังได้ ตรวจสอบได้', d:'Authorized backdating with full audit trail.'},
  ];
  return (
    <>
      <SlideHeader section="02 · Principles"/>
      <div style={{paddingTop:60}}>
        <SlideTitle eyebrow="Design rules" en="Six principles guiding every screen." th="หลักการออกแบบ ๖ ข้อ" underlineWidth={500}/>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:18, marginTop:24}}>
          {principles.map(p => (
            <div key={p.n} className="sketch" style={{padding:20, background:'var(--paper)'}}>
              <div style={{display:'flex', alignItems:'baseline', gap:14}}>
                <div className="hand" style={{fontSize:42, color:'var(--pink-deep)'}}>{p.n}</div>
                <div>
                  <div style={{fontSize:22, fontWeight:700}}>{p.h}</div>
                  <div style={{fontSize:14, color:'var(--ink-soft)'}}>{p.th}</div>
                </div>
              </div>
              <div style={{fontSize:14, color:'var(--ink-soft)', marginTop:10, lineHeight:1.45}}>{p.d}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ArchitectureSlide() {
  // Layered architecture diagram
  const Layer = ({ title, items, bg }) => (
    <div className="sketch" style={{padding:'12px 14px', background:bg, display:'flex', alignItems:'center', gap:14}}>
      <div className="hand" style={{fontSize:22, minWidth:170}}>{title}</div>
      <div style={{flex:1, display:'flex', gap:8, flexWrap:'wrap'}}>
        {items.map(i => (
          <div key={i} className="sketch fill-paper" style={{padding:'5px 10px', fontSize:12}}>{i}</div>
        ))}
      </div>
    </div>
  );
  return (
    <>
      <SlideHeader section="03 · Architecture"/>
      <div style={{paddingTop:60}}>
        <SlideTitle eyebrow="Tech blueprint" en="System architecture, layered." th="สถาปัตยกรรมระบบ" underlineWidth={500} sub="Built for fast renders, an auditable trail, and APIs ready for Smart Card, NHSO, and provincial health exchanges."/>
        <div style={{display:'flex', flexDirection:'column', gap:10, marginTop:24}}>
          <Layer title="① Clients" bg="var(--pink)" items={['Web (clinician workstations)','Tablet (nurses)','Cashier POS','Read-only mobile (Director)']}/>
          <Layer title="② Edge / Gateway" bg="var(--paper)" items={['Reverse proxy + WAF','Rate-limit + audit log tap','Auth (OIDC + Smart Card cert)','SLA timestamp interceptor']}/>
          <Layer title="③ App services" bg="var(--paper)" items={['Registration','Triage / Vitals','Consultation','Pharmacy','Lab','Billing','Director / Analytics','IT / Admin']}/>
          <Layer title="④ Domain core" bg="var(--teal)" items={['Patient (anon-aware)','Encounter','Order (Lab/Rx)','Result','Allergy (hard-stop)','SLA tracker','Audit ledger']}/>
          <Layer title="⑤ Data" bg="var(--paper)" items={['PostgreSQL (OLTP)','Redis (sessions, queues)','S3-compat (images, reports)','OpenSearch (fuzzy: ICD-10, drugs)','TimescaleDB (SLA, vitals)']}/>
          <Layer title="⑥ Externals" bg="var(--paper)" items={['Thai Smart Card API','NHSO eligibility (สิทธิ์)','LIS / analyzer interfaces (HL7/ASTM)','SMS / LINE OA · QR PromptPay']}/>
        </div>

        <div style={{display:'flex', gap:14, marginTop:20}}>
          <div className="callout" style={{flex:1}}>
            <strong>Why this shape:</strong> The SLA interceptor at the gateway means every station-to-station hop is timestamped <em>without trusting the app</em> to log it. Director's dashboard reads from TimescaleDB, never from OLTP — fast renders even at peak.
          </div>
          <div className="callout" style={{flex:1, background:'var(--pink)'}}>
            <strong>Anon mode:</strong> Patient identity sits in a separate, encrypted store. The "real name" join is gated by a clinician's signed token + reason; everything else uses a stable HN code. Anonymity is enforced at the data layer, not the UI.
          </div>
        </div>
      </div>
    </>
  );
}

function StackSlide() {
  const cols = [
    {h:'Frontend', items:[
      ['React 18 + TypeScript', 'Mature, hireable, fast'],
      ['Vite', 'Sub-second HMR'],
      ['TanStack Query + Router', 'Cache + prefetch'],
      ['Tailwind + Radix Primitives', 'Tokens + a11y'],
      ['Recharts / Visx', 'Director dashboards'],
      ['react-aria for inputs', 'Numeric V/S, IME-safe Thai'],
    ]},
    {h:'Backend', items:[
      ['Node 22 + Fastify (or NestJS)', 'Typed contracts'],
      ['tRPC / OpenAPI', 'Type-safe to FE + 3rd party'],
      ['Zod validation', 'Reject bad V/S at edge'],
      ['BullMQ on Redis', 'Async lab/SMS jobs'],
      ['Pino + OpenTelemetry', 'Trace SLA hops end-to-end'],
    ]},
    {h:'Data', items:[
      ['PostgreSQL 16', 'Source of truth'],
      ['Prisma / Drizzle', 'Migrations + types'],
      ['Redis 7', 'Session, queue, fuzzy cache'],
      ['OpenSearch', 'ICD-10, drug, dx fuzzy'],
      ['TimescaleDB', 'SLA, vitals trends'],
      ['MinIO (S3)', 'Med images, reports, scans'],
    ]},
    {h:'Ops', items:[
      ['Docker + k3s on-prem', 'Hospital-friendly'],
      ['Postgres logical backup hourly', 'PITR'],
      ['Tailscale / VPN admin', 'IT remote'],
      ['Loki + Grafana', 'IT dashboard source'],
      ['Sentry', 'Frontend errors'],
    ]},
  ];
  return (
    <>
      <SlideHeader section="03b · Stack"/>
      <div style={{paddingTop:60}}>
        <SlideTitle eyebrow="Recommended stack" en="Boring tech, on purpose." th="สแต็คที่แนะนำ · เลือกความนิ่ง" underlineWidth={460} sub="Optimized for 3 things: fast renders for clinicians, fuzzy search under 100ms, and a database that survives a 10-year audit."/>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:14, marginTop:20}}>
          {cols.map(c => (
            <div key={c.h} className="sketch rough" style={{padding:16, background:'var(--paper)'}}>
              <div className="hand" style={{fontSize:28, marginBottom:8, color:'var(--teal-deep)'}}>{c.h}</div>
              <div className="divider-h dashed"/>
              {c.items.map(([t, sub], i) => (
                <div key={i} style={{padding:'8px 0', borderBottom: i < c.items.length-1 ? '1px dashed var(--grid)' : 'none'}}>
                  <div className="mono" style={{fontSize:12, fontWeight:600}}>{t}</div>
                  <div style={{fontSize:11, color:'var(--ink-faint)'}}>{sub}</div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{marginTop:20, display:'flex', gap:14}}>
          <div className="callout"><strong>Performance budget:</strong> &lt; 100 ms fuzzy search · &lt; 200 ms screen-to-screen · &lt; 500 ms cold load on a 5-year-old workstation.</div>
          <div className="callout" style={{background:'var(--teal)'}}><strong>API readiness:</strong> Every domain entity exposed via OpenAPI + webhook. Smart Card, NHSO, LIS plug in as adapters — never as core code.</div>
        </div>
      </div>
    </>
  );
}

function JourneySlide() {
  const stations = [
    {n:'01', role:'Records', th:'เวชระเบียน', t:'2:30', steps:['Smart Card insert','Sights data','สิทธิ์ verify','Q-A12 issued']},
    {n:'02', role:'Nurse', th:'พยาบาล', t:'4:15', steps:['V/S in one form','STI risk Qs','Allergy logged','→ Doctor']},
    {n:'03', role:'Doctor', th:'แพทย์', t:'8:40', steps:['History review','Pelvic exam','ICD-10 (fuzzy)','Lab + Rx orders']},
    {n:'04', role:'Lab', th:'แลป', t:'24:00', steps:['Specimen received','Run tests','Enter results','eGFR auto']},
    {n:'05', role:'Doctor', th:'แพทย์', t:'5:00', steps:['Review results','Adjust Rx','Counsel','Finalize']},
    {n:'06', role:'Pharm', th:'เภสัช', t:'6:20', steps:['Allergy hard-stop','Pick & verify','Counsel + macros','Dispense']},
    {n:'07', role:'Cashier', th:'การเงิน', t:'2:10', steps:['Itemize bill','QR / cash','Receipt','Discharge']},
  ];
  return (
    <>
      <SlideHeader section="04 · Patient journey"/>
      <div style={{paddingTop:60}}>
        <SlideTitle eyebrow="A typical visit" en="One patient, seven stations." th="การเดินทางของผู้ป่วย ๑ คน ผ่าน ๗ จุด" underlineWidth={520} sub="The thread underneath every station is two clocks: SLA timestamps (system) and queue position (patient). Both measured silently."/>

        <div style={{marginTop:24, position:'relative'}}>
          {/* Timeline rail */}
          <svg width="100%" height="40" style={{position:'absolute', top:60, left:0}}>
            <path d="M 60 20 L 1700 20" stroke="var(--ink)" strokeWidth="2" strokeDasharray="6 4"/>
          </svg>
          <div style={{display:'grid', gridTemplateColumns:`repeat(${stations.length}, 1fr)`, gap:10}}>
            {stations.map((s, i) => (
              <div key={i} style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
                <div className="sketch rough" style={{width:44, height:44, borderRadius:'50%', background: i % 2 ? 'var(--teal)' : 'var(--pink)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontFamily:'Patrick Hand', fontSize:22, position:'relative', zIndex:1}}>
                  {s.n}
                </div>
                <div style={{textAlign:'center', marginTop:8}}>
                  <div style={{fontWeight:700, fontSize:15}}>{s.role}</div>
                  <div style={{fontSize:11, color:'var(--ink-faint)'}}>{s.th}</div>
                </div>
                <div className="sketch dashed" style={{marginTop:8, padding:8, width:'100%', minHeight:160, background:'var(--paper)'}}>
                  <div className="mono" style={{fontSize:10, color:'var(--ink-faint)', marginBottom:6}}>~{s.t} min</div>
                  <ul style={{margin:0, paddingLeft:14, fontSize:11, lineHeight:1.5}}>
                    {s.steps.map((st, j) => <li key={j}>{st}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SLA totals */}
        <div style={{marginTop:24, display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14}}>
          <div className="callout"><strong>SLA total:</strong> ≈52 min visit · 24 min lab wait. Director sees this aggregated as "median door-to-discharge" per day.</div>
          <div className="callout" style={{background:'var(--pink)'}}><strong>Anon thread:</strong> Patient sees only "Q-A12" on the screen. Real name lives in records, redacted everywhere downstream until clinician opts in.</div>
          <div className="callout" style={{background:'var(--teal)'}}><strong>Macros save time:</strong> ~30% of typed text in this journey is repeated phrasing. Macros + sticky phrases shrink it.</div>
        </div>
      </div>
    </>
  );
}

function RoleMapSlide() {
  const roles = [
    {k:'Records', th:'เจ้าหน้าที่เวชระเบียน', f:['Smart Card','สิทธิ์ verify','Demographics','Queue gen'], color:'var(--pink)'},
    {k:'Screening Nurse', th:'พยาบาลคัดกรอง', f:['V/S one-page','Triage history','Allergy log','Appt + Inj.'], color:'var(--teal)'},
    {k:'Doctor', th:'แพทย์', f:['Review','Exam','ICD-10','Lab + Rx + macros'], color:'var(--pink)'},
    {k:'Pharmacist', th:'เภสัชกร', f:['Rx queue','Allergy hard-stop','Dispense','Counsel notes'], color:'var(--teal)'},
    {k:'Lab Tech', th:'เจ้าหน้าที่ห้องปฏิบัติการ', f:['Pending orders','Specimen RX','Results entry','Reports + eGFR'], color:'var(--pink)'},
    {k:'Cashier', th:'การเงิน', f:['Itemize bill','QR PromptPay','Receipt','Daily revenue'], color:'var(--teal)'},
    {k:'Director', th:'ผู้บริหารคลินิก', f:['SLA','Revenue','ICD-10 heat','Performance'], color:'var(--pink)'},
    {k:'IT Admin', th:'IT', f:['Health dash','Error logs','Access mgmt','DB status'], color:'var(--teal)'},
  ];
  return (
    <>
      <SlideHeader section="05 · Role map"/>
      <div style={{paddingTop:60}}>
        <SlideTitle eyebrow="Eight roles" en="Who sees what." th="โมดูลของแต่ละบทบาท" underlineWidth={400} sub="Each role gets a tailored landing page. Cross-role data flows through the same domain core; views are filtered by role + scope."/>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:14, marginTop:24}}>
          {roles.map(r => (
            <div key={r.k} className="sketch rough" style={{padding:16, background:r.color, height:200, display:'flex', flexDirection:'column'}}>
              <div className="hand" style={{fontSize:24}}>{r.k}</div>
              <div style={{fontSize:12, color:'var(--ink-soft)', marginBottom:10}}>{r.th}</div>
              <div className="divider-h dashed"/>
              <ul style={{margin:0, paddingLeft:16, fontSize:12, lineHeight:1.6, flex:1}}>
                {r.f.map((x,i) => <li key={i}>{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function DesignSystemSlide() {
  return (
    <>
      <SlideHeader section="06 · Design system"/>
      <div style={{paddingTop:60}}>
        <SlideTitle eyebrow="Visual vocabulary" en="The kit, briefly." th="ระบบดีไซน์ในหน้าเดียว" underlineWidth={420} sub="Pastel pink + teal + paper white. Sketchy lines for wireframe phase; the production build will swap to clean 1px lines while keeping the same proportions."/>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:18, marginTop:24, height:600}}>
          {/* Colors */}
          <div className="sketch" style={{padding:18, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:24}}>Color</div>
            <div className="divider-h dashed"/>
            <div style={{display:'flex', flexDirection:'column', gap:10, marginTop:10}}>
              {[
                ['Paper', 'var(--bg)', '#fbf8f4'],
                ['Ink', 'var(--ink)', '#1f1d1b'],
                ['Pink (soft)', 'var(--pink)', 'oklch(.88 .06 10)'],
                ['Pink (deep)', 'var(--pink-deep)', 'oklch(.72 .12 10)'],
                ['Teal (soft)', 'var(--teal)', 'oklch(.72 .08 195)'],
                ['Teal (deep)', 'var(--teal-deep)', 'oklch(.52 .10 195)'],
                ['Warn (allergy)', 'var(--warn)', 'oklch(.60 .20 25)'],
              ].map(([n, v, hex]) => (
                <div key={n} style={{display:'flex', alignItems:'center', gap:10}}>
                  <div style={{width:34, height:34, background:v, border:'1.5px solid var(--rule)', borderRadius:4}}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13, fontWeight:600}}>{n}</div>
                    <div className="mono" style={{fontSize:10, color:'var(--ink-faint)'}}>{hex}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Type */}
          <div className="sketch" style={{padding:18, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:24}}>Type</div>
            <div className="divider-h dashed"/>
            <div style={{marginTop:10}}>
              <div className="hand" style={{fontSize:48, lineHeight:1}}>Patrick Hand</div>
              <div style={{fontSize:11, color:'var(--ink-faint)'}}>Wireframe-only · Slide titles, hand-notes</div>
            </div>
            <div style={{marginTop:18, borderTop:'1px dashed var(--grid)', paddingTop:14}}>
              <div style={{fontFamily:'IBM Plex Sans Thai', fontSize:24, fontWeight:700}}>IBM Plex Sans Thai</div>
              <div style={{fontFamily:'IBM Plex Sans Thai', fontSize:14}}>กขคงจฉชซญ ABCabc 0123 — UI body</div>
              <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:4}}>All UI labels, both Thai & English</div>
            </div>
            <div style={{marginTop:18, borderTop:'1px dashed var(--grid)', paddingTop:14}}>
              <div className="mono" style={{fontSize:18, fontWeight:600}}>JetBrains Mono</div>
              <div className="mono" style={{fontSize:13}}>HN-65-00428 · ICD-10 N72 · 120/80</div>
              <div style={{fontSize:11, color:'var(--ink-faint)', marginTop:4}}>Codes, IDs, vitals, all numeric data</div>
            </div>
          </div>

          {/* Components */}
          <div className="sketch" style={{padding:18, background:'var(--paper)'}}>
            <div className="hand" style={{fontSize:24}}>Components</div>
            <div className="divider-h dashed"/>
            <div style={{display:'flex', flexDirection:'column', gap:14, marginTop:10}}>
              <div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginBottom:6}}>Buttons</div>
                <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
                  <button className="wf-btn primary">Save</button>
                  <button className="wf-btn accent">Confirm</button>
                  <button className="wf-btn">Cancel</button>
                  <button className="wf-btn ghost">+ Add</button>
                </div>
              </div>
              <div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginBottom:6}}>Chips</div>
                <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
                  <span className="wf-chip pink">บัตรทอง</span>
                  <span className="wf-chip teal">Q-A12</span>
                  <span className="wf-chip warn">⚠ Allergy</span>
                  <span className="wf-chip">Anon · off</span>
                </div>
              </div>
              <div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginBottom:6}}>Inputs</div>
                <div className="wf-input"><span className="label">BP</span><span className="mono">120/80</span></div>
                <div className="wf-input dashed" style={{marginTop:6}}><span className="label">ICD-10</span><span style={{color:'var(--ink-faint)', fontSize:12}}>type to search…</span></div>
              </div>
              <div>
                <div style={{fontSize:11, color:'var(--ink-faint)', marginBottom:6}}>SLA bar</div>
                <div className="sla-bar"><div className="fill" style={{width:'62%'}}/></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

window.IntroSlides = { CoverSlide, BriefSlide, PrinciplesSlide, ArchitectureSlide, StackSlide, JourneySlide, RoleMapSlide, DesignSystemSlide };
Object.assign(window, { CoverSlide, BriefSlide, PrinciplesSlide, ArchitectureSlide, StackSlide, JourneySlide, RoleMapSlide, DesignSystemSlide });
