// Nurse Intake — wireframe screens, patterns, flow, rationale, open Qs.
// All artboards composed into the design canvas in index.html.

// =========================================================================
// SECTION A — ซักประวัติ (parameterized by state: 'new' | 'followup' | 'highrisk')
// =========================================================================
function SectionA({ state }) {
  const isFU = state !== 'new';
  return (
    <WSection letter="A" title="ซักประวัติ" sub="เหตุผลที่มา · อาการ · การรักษา · LMP · คุมกำเนิด" status={state === 'highrisk' ? 'done' : isFU ? 'partial' : 'empty'} count={9}>

      {/* A1 — เหตุผลที่มา (chip group, no dropdown) */}
      <WHeading>A1 · เหตุผลหลักในการมารักษา</WHeading>
      <WChipGroup items={[
        { label: 'ตรวจสุขภาพ', on: state === 'highrisk' },
        { label: 'มีอาการผิดปกติ', on: isFU && state !== 'highrisk' },
        { label: 'ตรวจ VDRL/RPR' },
        { label: 'ตรวจ HIV' },
        { label: 'คู่ส่งต่อ-มีอาการ' },
        { label: 'ข้อบังคับสถานบริการ' },
        { label: 'มาฉีดวัคซีน' },
        { label: 'ติดตามผลรักษา' },
      ]}/>

      {/* A2 — อาการ (radio + body diagram) */}
      <WHeading mt={20} sub="กดบนรูปร่างกายเพื่อเลือกโซน → อาการของโซนนั้นจะเป็น chip ให้เลือก">A2 · อาการ</WHeading>
      <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
        <WRadio on={state === 'new'} label="ไม่มีอาการ"/>
        <WRadio on={isFU} label="มีอาการ"/>
      </div>
      {isFU && <WBodyDiagram active={state === 'highrisk' ? ['genital', 'urethral'] : ['genital']}/>}
      <div style={{ marginTop: 8 }}>
        <WField label="HN เดิม (ถ้าเคยรักษาที่อื่น)"><WInput value={state === 'highrisk' ? 'BR-2024-0317' : ''} placeholder="ถ้าไม่เคย เว้นว่าง" mono/></WField>
      </div>

      {/* A3 — การรักษาที่อื่น */}
      <WHeading mt={16}>A3 · การรักษาที่อื่นก่อนมา (ใน 2 สัปดาห์)</WHeading>
      <div style={{ display: 'flex', gap: 12, marginBottom: 6 }}>
        <WRadio on={!isFU || state === 'followup'} label="ไม่มี"/>
        <WRadio on={state === 'highrisk'} label="มี — ระบุข้างล่าง"/>
      </div>
      {state === 'highrisk' && (
        <div style={{ paddingLeft: 14, borderLeft: `2px solid ${C.line}`, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <WField label="ซื้อยา/หายากินเอง" sub="ระบุชื่อยา"><WInput value="amoxicillin (เพื่อนให้)" w={300}/></WField>
          <WField label="กลุ่ม Antibiotic?"><WChipGroup items={[{ label: 'Yes', on: true }, { label: 'No' }, { label: 'Unknown' }]}/></WField>
        </div>
      )}

      {/* A4 — สวนล้าง (sex-conditional) */}
      <WHeading mt={16} sub="แสดงเฉพาะหญิง — แถวช่องคลอดซ่อนอัตโนมัติเมื่อเพศชาย">A4 · การสวนล้างก่อนมา</WHeading>
      <WField label="ช่องคลอด ♀">
        <WChipGroup items={[{ label: 'ไม่มี', on: true }, { label: 'มี — ระบุ' }]}/>
      </WField>
      <WField label="ทวารหนัก">
        <WChipGroup items={[{ label: 'ไม่มี', on: true }, { label: 'มี — ระบุ' }]}/>
      </WField>

      {/* A5 — สารเสพติด (pre-fill from prior visit) */}
      <WHeading mt={16}>A5 · ประวัติใช้สารเสพติด (3 เดือนที่ผ่านมา)</WHeading>
      {isFU ? (
        <WPrefillCard title="จากครั้งก่อน · 14 ก.พ. 2569" sub="ตรวจทาน — ข้อมูลเปลี่ยนหรือไม่?" items={[
          { k: 'ดื่มแอลกอฮอล์', v: 'นาน ๆ ครั้ง · งานสังสรรค์' },
          { k: 'บุหรี่', v: 'ไม่สูบ' },
          { k: 'สารกระตุ้น (yaba/ICE)', v: '— ไม่มี —' },
          { k: 'หมายเหตุ', v: '— ว่าง —' },
        ]}/>
      ) : (
        <WChipGroup items={[
          { label: 'ไม่ใช้' }, { label: 'แอลกอฮอล์' }, { label: 'บุหรี่' },
          { label: 'กัญชา' }, { label: 'ยาบ้า' }, { label: 'ICE' },
          { label: 'Heroin' }, { label: 'Poppers' }, { label: '+ อื่น ๆ' },
        ]}/>
      )}

      {/* A6 — ประวัติ STD (auto from ICD) */}
      <WHeading mt={16} sub="ดึงจาก ICD เดิมของคนไข้ — พยาบาลเพิ่มได้ที่ระบบไม่รู้">A6 · ประวัติ STD ในอดีต</WHeading>
      {isFU ? (
        <div style={{ padding: 12, background: C.prefill, border: `1.5px solid ${C.prefillBd}`, borderRadius: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#7a5f10', textTransform: 'uppercase', letterSpacing: .5 }}>⚕ Timeline จาก ICD เดิม</span>
            <WChipGroup items={[{ label: 'เคยเป็น', on: true }, { label: 'ไม่เคย' }, { label: 'ไม่ทราบ' }]}/>
          </div>
          <div style={{ position: 'relative', paddingLeft: 16, borderLeft: `2px solid ${C.line}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { d: '14 ก.พ. 2569', i: 'A56.0', n: 'Chlamydia (lower GU)' },
              { d: '02 ส.ค. 2568', i: 'A54.0', n: 'Gonorrhea (lower GU)' },
              { d: '11 มี.ค. 2566', i: 'A60.0', n: 'Genital Herpes' },
            ].map((e, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, fontSize: 12, alignItems: 'baseline' }}>
                <span style={{ width: 10, height: 10, marginLeft: -22, marginRight: 12, marginTop: 4, background: C.ink, borderRadius: '50%' }}/>
                <span style={{ width: 92, fontFamily: FM, fontSize: 11, color: C.mute }}>{e.d}</span>
                <span style={{ width: 56, fontFamily: FM, fontWeight: 700 }}>{e.i}</span>
                <span style={{ flex: 1 }}>{e.n}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 8 }}><WBtn sm>+ เพิ่มที่ระบบไม่รู้ (combobox)</WBtn></div>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
          <WRadio on={true} label="ไม่เคยเป็น"/>
          <WRadio label="เคยเป็น"/>
          <WRadio label="ไม่ทราบ"/>
        </div>
      )}

      {/* A7 — LMP + คุมกำเนิด (sex-conditional) */}
      <WHeading mt={16} sub="แสดงเฉพาะหญิงอายุ 10–60 — ซ่อนทั้งบล็อกถ้าผู้ชาย">A7 · LMP + การคุมกำเนิด ♀</WHeading>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
        <WField label="LMP"><WInput value={isFU ? '02 พ.ค. 2569' : ''} w={140} mono/>{isFU && <WPrefillBadge kind="last"/>}</WField>
        <WField label="วิธีคุมกำเนิด"><WChipGroup items={[
          { label: 'ไม่คุม' }, { label: 'ยาเม็ด', on: isFU }, { label: 'ยาฉีด' },
          { label: 'ห่วง' }, { label: 'ยาฝัง' }, { label: 'ถุงยาง' },
          { label: 'หมันหญิง' }, { label: 'หมันชาย' }, { label: 'ไม่ทราบ' },
        ]}/>{isFU && <WPrefillBadge kind="last"/>}</WField>
      </div>

      {/* A8 + A9 */}
      <WHeading mt={16}>A8 · หมายเหตุ + A9 · ผู้ซักประวัติ</WHeading>
      <WField label="หมายเหตุ"><WInput value="" placeholder="บันทึกเพิ่มเติม" w={520} multiline h={48}/></WField>
      <WField label="ผู้ซักประวัติ"><WInput value="พย. ศรัญญา ม. (ID 00219)" w={260}/><WPrefillBadge kind="user"/></WField>
    </WSection>
  );
}

// =========================================================================
// SECTION B — ความเสี่ยง 1
// =========================================================================
function SectionB({ state }) {
  const isFU = state !== 'new';
  const hr = state === 'highrisk';
  return (
    <WSection letter="B" title="ประเมินความเสี่ยง 1" sub="ประเภทผู้ป่วย · sex worker · LSI" status={hr ? 'done' : isFU ? 'partial' : 'empty'} count={4}>

      {/* B1 + B2 */}
      <WHeading>B1 · หมายเหตุทั่วไป</WHeading>
      <WInput value="" placeholder="ข้อสังเกตจากการคุย เช่น 'มีคู่ใหม่ตั้งแต่ ม.ค.'" w={680} multiline h={40}/>

      <WHeading mt={16} sub="multi-select · มี tooltip อธิบายตัวย่อ">B2 · ประเภทผู้ป่วย (Population type)</WHeading>
      {isFU ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <WChipGroup items={[
            { label: 'General' }, { label: 'MSM' }, { label: 'FSW', on: isFU },
            { label: 'MSW' }, { label: 'TG' }, { label: 'TS' }, { label: 'WSW' }, { label: '+ อื่น ๆ' },
          ]}/>
          <WPrefillBadge kind="last"/>
        </div>
      ) : (
        <WChipGroup items={[
          { label: 'General' }, { label: 'MSM' }, { label: 'FSW' },
          { label: 'MSW' }, { label: 'TG' }, { label: 'TS' }, { label: 'WSW' }, { label: '+ อื่น ๆ' },
        ]}/>
      )}
      <div style={{ fontSize: 10, color: C.mute, marginTop: 4, lineHeight: 1.5 }}>
        MSM = ชายที่มีเพศสัมพันธ์กับชาย · FSW = หญิงให้บริการทางเพศ · TG = transgender · WSW = หญิงที่มี ทางเพศกับหญิง
      </div>

      {/* B3 */}
      <WHeading mt={16}>B3 · ให้บริการทางเพศ (Sex worker status)</WHeading>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <WRadio label="ไม่ใช่"/>
        <WRadio on={isFU} label="ใช่"/>
        {isFU && <WInput value="ทำมา 2 ปี · 3-5 คนต่อสัปดาห์" w={260}/>}
        {isFU && <WPrefillBadge kind="last"/>}
      </div>

      {/* B4 — LSI */}
      <WHeading mt={16} sub="repeatable — เพิ่มได้หลาย entry ถ้ามีหลายครั้ง">B4 · มีเพศสัมพันธ์ตั้งแต่ครั้งที่แล้วถึงวันนี้ (LSI)</WHeading>
      <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
        <WRadio label="ไม่มี"/>
        <WRadio on={isFU} label="มี"/>
      </div>
      {isFU && <>
        <WLSIEntry idx={1} time={{ n: 3, unit: 'd' }} condom={hr ? 'n' : 'y'} partner="cust" sex={['m']} reason={hr ? ['กะทันหัน', 'ไว้ใจคู่นอน', 'น้ำหล่อลื่นน้อย'] : null}/>
        {hr && <WLSIEntry idx={2} time={{ n: 2, unit: 'w' }} condom="n" partner="reg" sex={['m']} reason={['คู่นอนไม่ชอบใช้']}/>}
        <WBtn sm>+ เพิ่มครั้งเพศสัมพันธ์</WBtn>

        {/* The 27-reason combobox solution — annotated */}
        <div style={{ marginTop: 18, padding: 14, border: `1.5px dashed ${C.annot}`, borderRadius: 4 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.annot, textTransform: 'uppercase', letterSpacing: .5, marginBottom: 8 }}>★ Pattern: เหตุผลที่ไม่ใช้ถุงยาง · 27 ตัวเลือก</div>
          <WCombobox q="" 
            top={[
              { l: 'กะทันหัน', on: hr }, 
              { l: 'ไว้ใจคู่นอน', on: hr },
              { l: 'ไม่ได้เตรียม' }, 
              { l: 'คู่นอนไม่ชอบใช้' },
              { l: 'น้ำหล่อลื่นน้อย', on: hr },
            ]}
            picked={hr ? ['กะทันหัน', 'ไว้ใจคู่นอน', 'น้ำหล่อลื่นน้อย'] : []}/>
          <div style={{ fontSize: 10, color: C.mute, marginTop: 6 }}>
            ⚠ ไม่แสดงโค้ดตัวเลข (00–27) แต่ DB เก็บโค้ดเดิมเพื่อ report สปสช./กรมควบคุมโรค
          </div>
        </div>
      </>}
    </WSection>
  );
}

// =========================================================================
// SECTION C — ความเสี่ยง 2 — 3 เดือนก่อน
// =========================================================================
function SectionC({ state }) {
  const isFU = state !== 'new';
  const hr = state === 'highrisk';

  const partners = [
    { l: 'คู่นอนประจำ',           m: hr ? 1 : (isFU ? 1 : 0), f: 0, tg: 0, ts: 0 },
    { l: 'คู่นอนชั่วคราว',        m: 0,                       f: 0, tg: 0, ts: 0 },
    { l: 'ผู้ซื้อบริการ-แขก',     m: 0,                       f: 0, tg: 0, ts: 0 },
    { l: 'ลูกค้าประจำ',           m: hr ? 3 : (isFU ? 2 : 0), f: 0, tg: 0, ts: 0 },
    { l: 'ลูกค้าชั่วคราว',        m: hr ? 6 : (isFU ? 4 : 0), f: 0, tg: 0, ts: 0 },
    { l: 'ผู้ให้บริการทางเพศ',    m: 0,                       f: 0, tg: 0, ts: 0 },
  ];

  return (
    <WSection letter="C" title="ประเมินความเสี่ยง 2" sub="3 เดือนก่อนพบแพทย์ · จำนวนคู่ × เพศ · สรุปอัตโนมัติ" status={hr ? 'done' : isFU ? 'partial' : 'empty'} count={4}>

      {/* C1 — เพศของคู่ */}
      <WHeading>C1 · คู่เพศสัมพันธ์ที่ผ่านมา (เพศ)</WHeading>
      <WChipGroup items={[
        { label: 'ชาย', on: isFU }, { label: 'หญิง' },
        { label: 'TG' }, { label: 'TS' },
      ]}/>

      {/* C2 — partner-count quick-stepper grid */}
      <WHeading mt={16} sub="default = 0 ซ่อน · พิมพ์ตัวเลขได้ · TAB ข้ามช่อง · stepper ใหญ่กดได้ด้วยนิ้ว (≥44pt)">C2 · จำนวนคู่นอน × เพศ</WHeading>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'separate', borderSpacing: 0, width: '100%', fontSize: 12 }}>
          <thead>
            <tr style={{ background: C.surface }}>
              <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 600, fontSize: 11, color: C.mute, borderBottom: `1px solid ${C.line}` }}>ประเภท</th>
              {['ชาย', 'หญิง', 'TG', 'TS'].map(h => (
                <th key={h} style={{ padding: '8px 10px', textAlign: 'center', fontWeight: 600, fontSize: 11, color: C.mute, borderBottom: `1px solid ${C.line}`, width: 100 }}>{h}</th>
              ))}
              <th style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 600, fontSize: 11, color: C.mute, borderBottom: `1px solid ${C.line}` }}>รวม</th>
            </tr>
          </thead>
          <tbody>
            {partners.map((row, i) => {
              const tot = row.m + row.f + row.tg + row.ts;
              const dim = tot === 0;
              return (
                <tr key={i} style={{ opacity: dim && state !== 'new' ? .5 : 1 }}>
                  <td style={{ padding: '6px 10px', fontWeight: dim ? 400 : 700, color: dim ? C.mute : C.ink, borderBottom: `1px dashed ${C.lineLt}` }}>{row.l}</td>
                  {['m', 'f', 'tg', 'ts'].map(g => (
                    <td key={g} style={{ padding: '6px 10px', textAlign: 'center', borderBottom: `1px dashed ${C.lineLt}` }}>
                      <WStepper value={row[g]} w={48} lg/>
                    </td>
                  ))}
                  <td style={{ padding: '6px 10px', textAlign: 'right', fontFamily: FM, fontWeight: 700, fontSize: 14, color: dim ? C.faint : C.ink, borderBottom: `1px dashed ${C.lineLt}` }}>{tot || '—'}</td>
                </tr>
              );
            })}
            <tr style={{ background: C.surface }}>
              <td style={{ padding: '8px 10px', fontSize: 11, color: C.mute }}>+ field พิเศษ</td>
              <td colSpan={4} style={{ padding: '8px 10px' }}>
                <span style={{ fontSize: 11, color: C.mute, marginRight: 6 }}>สามี</span><WStepper value={isFU ? 1 : 0} w={40}/>
                <span style={{ fontSize: 11, color: C.mute, margin: '0 6px 0 14px' }}>ภรรยา</span><WStepper value={0} w={40}/>
              </td>
              <td style={{ padding: '8px 10px', textAlign: 'right', fontFamily: FM, fontSize: 13 }}>{isFU ? hr ? 11 : 8 : 0} คน</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* C3 — สัมผัสก่อนใส่ถุงยาง */}
      <WHeading mt={16}>C3 · ประวัติสัมผัสก่อนใส่ถุงยาง</WHeading>
      <WChipGroup items={[
        { label: 'Swinging / group sex' },
        { label: 'P สัมผัส P/V', on: hr },
        { label: 'P สัมผัส R' },
        { label: 'O สัมผัส P/R/V' },
        { label: 'MSM ขาดติดต่อ > 3 ด.' },
      ]}/>

      {/* C4 — สรุปความเสี่ยง 6 ข้อ — auto-computed */}
      <WHeading mt={16} sub="คำนวณอัตโนมัติจาก B+C — พยาบาลแค่ยืนยันหรือเพิ่ม">C4 · สรุปความเสี่ยง</WHeading>
      <WRiskBanner level={state === 'new' ? 'low' : hr ? 'high' : 'med'} items={
        state === 'new' ? [] :
        hr ? [
          { text: 'ข้อ 3 · เพศสัมพันธ์กับ sex worker โดยไม่ใช้ถุงยาง', from: 'B3 (sex worker = ใช่) + LSI #1 ไม่ใช้ถุง' },
          { text: 'ข้อ 4 · มีคู่เพศสัมพันธ์มากกว่า 1 คน',                from: 'C2 รวม 11 คน ใน 3 เดือน' },
          { text: 'ข้อ 7 · ไม่ใช้ถุงยางและมีการแตกรั่ว',                  from: 'B4 LSI #1 + เหตุผล "น้ำหล่อลื่นน้อย"' },
        ] : [
          { text: 'ข้อ 3 · เพศสัมพันธ์กับ sex worker โดยใช้ถุงยาง',     from: 'B3 + LSI ใช้ถุง — ข้อนี้ระบบเตือนให้ทบทวน' },
          { text: 'ข้อ 4 · มีคู่เพศสัมพันธ์มากกว่า 1 คน',                from: 'C2 รวม 8 คน' },
        ]
      }/>
    </WSection>
  );
}

// =========================================================================
// FULL SCREEN — for each state
// =========================================================================
function FullScreen({ state }) {
  const labels = { new: 'NEW PATIENT · ไม่มีข้อมูลเดิม', followup: 'FOLLOW-UP · pre-filled', highrisk: 'HIGH-RISK CASE · auto-flagged' };
  return (
    <WScreen title={labels[state]} sub="F3 · พยาบาลคัดกรอง — Section A B C ใน single scroll" w={1280}>
      <WPatientHeader state={state}/>
      <div style={{ display: 'flex' }}>
        <WProgressNav active="A" states={state === 'new' ? { A: 'partial', B: 'empty', C: 'empty' } : state === 'highrisk' ? { A: 'done', B: 'done', C: 'done' } : { A: 'partial', B: 'partial', C: 'partial' }}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <SectionA state={state}/>
          <SectionB state={state}/>
          <SectionC state={state}/>
        </div>
        <WPrevPanel collapsed={state === 'new'}/>
      </div>
      <WFooter/>
    </WScreen>
  );
}

// =========================================================================
// USER FLOW DIAGRAM
// =========================================================================
function FlowDiagram() {
  const steps = [
    { t: 'เปิดเคส',         d: 'จาก queue', click: 1, sec: 2 },
    { t: 'A · ซักประวัติ',  d: 'pre-fill 6 จาก 9 field — ยืนยัน 6 ครั้ง + เพิ่มอาการ', click: 8, sec: 22 },
    { t: 'B · เสี่ยง 1',    d: 'ยืนยันประเภท + sex worker + เพิ่ม LSI 1 entry',     click: 6, sec: 12 },
    { t: 'C · เสี่ยง 2',    d: 'stepper ปรับ 2 ช่อง + ยืนยัน risk auto',             click: 5, sec: 8 },
    { t: 'ส่งต่อ F4',       d: '⌘↵ หรือคลิกปุ่ม',                                     click: 1, sec: 3 },
  ];
  const totC = steps.reduce((s, x) => s + x.click, 0);
  const totS = steps.reduce((s, x) => s + x.sec, 0);
  return (
    <div style={{ width: 1280, padding: 28, background: C.white, border: `1.5px solid ${C.ink}`, fontFamily: F }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: C.mute, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>USER FLOW · พยาบาลเปิดเคส → ส่งต่อหมอ</div>
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>เป้าหมาย: ≤ 90 วินาที สำหรับ follow-up — ระบบใหม่ทำได้ {totS} วินาที / {totC} คลิก</div>
      <div style={{ fontSize: 12, color: C.soft, marginBottom: 20 }}>เทียบระบบเก่า: 30+ คลิก / 4–6 popup / ~3-5 นาทีสำหรับ follow-up</div>

      <div style={{ display: 'flex', gap: 0, alignItems: 'stretch', marginBottom: 20 }}>
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div style={{ flex: 1, padding: 14, border: `1.5px solid ${C.ink}`, background: i === 0 || i === 4 ? C.surface : C.white, position: 'relative' }}>
              <div style={{ fontSize: 10, color: C.mute, fontFamily: FM, marginBottom: 4 }}>STEP {i + 1}</div>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{s.t}</div>
              <div style={{ fontSize: 11, color: C.soft, lineHeight: 1.45, minHeight: 54 }}>{s.d}</div>
              <div style={{ marginTop: 8, paddingTop: 8, borderTop: `1px dashed ${C.line}`, display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: FM }}>
                <span>{s.click} clicks</span><span>{s.sec}s</span>
              </div>
            </div>
            {i < steps.length - 1 && (
              <div style={{ display: 'flex', alignItems: 'center', padding: '0 4px', fontSize: 18, color: C.faint }}>→</div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
        <div style={{ padding: 14, border: `1.5px solid ${C.line}`, borderRadius: 4 }}>
          <div style={{ fontSize: 11, color: C.mute, textTransform: 'uppercase', letterSpacing: .5, marginBottom: 4 }}>ระบบเก่า (HOSxP)</div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>~3-5 นาที</div>
          <div style={{ fontSize: 11, color: C.soft, marginTop: 4 }}>30+ คลิก · 4-6 popup · กรอกซ้ำ field ที่มีอยู่แล้ว</div>
        </div>
        <div style={{ padding: 14, border: `1.5px solid ${C.ink}`, borderRadius: 4, background: C.okBg }}>
          <div style={{ fontSize: 11, color: C.ok, textTransform: 'uppercase', letterSpacing: .5, marginBottom: 4 }}>ระบบใหม่ · follow-up</div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{totS} วินาที</div>
          <div style={{ fontSize: 11, color: C.soft, marginTop: 4 }}>{totC} คลิก · 0 popup · pre-fill + ยืนยัน · auto-save</div>
        </div>
        <div style={{ padding: 14, border: `1.5px solid ${C.line}`, borderRadius: 4 }}>
          <div style={{ fontSize: 11, color: C.mute, textTransform: 'uppercase', letterSpacing: .5, marginBottom: 4 }}>ระบบใหม่ · new patient</div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>~150 วินาที</div>
          <div style={{ fontSize: 11, color: C.soft, marginTop: 4 }}>~25 คลิก · ไม่มี pre-fill เพราะยังไม่มีข้อมูล</div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// PATTERN LIBRARY (5 components, deep-dive)
// =========================================================================
function PatternCard({ name, problem, solution, children, w = 620 }) {
  return (
    <div style={{ width: w, background: C.white, border: `1.5px solid ${C.ink}`, fontFamily: F }}>
      <div style={{ padding: 14, borderBottom: `1.5px solid ${C.ink}`, background: C.surface }}>
        <div style={{ fontSize: 11, color: C.mute, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>PATTERN</div>
        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{name}</div>
      </div>
      <div style={{ padding: 18 }}>
        <div style={{ fontSize: 11, color: C.riskInk, fontWeight: 600, marginBottom: 4 }}>PROBLEM</div>
        <div style={{ fontSize: 12, color: C.soft, marginBottom: 14, lineHeight: 1.55 }}>{problem}</div>
        <div style={{ fontSize: 11, color: C.ok, fontWeight: 600, marginBottom: 4 }}>SOLUTION</div>
        <div style={{ fontSize: 12, color: C.soft, marginBottom: 14, lineHeight: 1.55 }}>{solution}</div>
        <div style={{ padding: 14, background: C.surface, border: `1px dashed ${C.line}`, borderRadius: 4 }}>{children}</div>
      </div>
    </div>
  );
}

function PatternBodyDiagram() {
  return (
    <PatternCard
      name="① Body Diagram (Symptom Picker)"
      problem="ระบบเก่ามี popup checkbox 15+ ตัว · แบ่งกลุ่มไม่ชัด · พยาบาลต้องอ่านชื่ออาการเพื่อเดาว่าอยู่ตรงไหนของร่างกาย"
      solution="รูปคนแบบ schematic + zone tappable (Oro · Skin · Urethral · Genital · Anal) → กดที่โซน เปิด chip ของอาการในโซนนั้น · เปิดได้หลายโซน · ลด cognitive load">
      <WBodyDiagram active={['genital', 'urethral']}/>
    </PatternCard>
  );
}

function PatternCombobox() {
  return (
    <PatternCard
      name="② Combobox + Quick-pick (สำหรับ list ยาว 20+)"
      problem='ระบบเก่ามี dropdown 27 เหตุผล "ไม่ใช้ถุงยาง" มีโค้ดตัวเลขนำหน้า · ไม่มี search · พยาบาลต้อง scroll หาซึ่งช้า'
      solution="Combobox + typeahead + ปุ่มลัด TOP 5 จาก analytics + multi-select chip · ซ่อนโค้ดตัวเลข (DB ยังเก็บ) · pattern เดียวใช้ได้กับทุก dropdown ยาว">
      <WCombobox q="" 
        top={[{ l: 'กะทันหัน', on: true }, { l: 'ไว้ใจคู่นอน' }, { l: 'ไม่ได้เตรียม' }, { l: 'คู่นอนไม่ชอบใช้' }, { l: 'น้ำหล่อลื่นน้อย' }]}
        picked={['กะทันหัน']}/>
    </PatternCard>
  );
}

function PatternStepper() {
  return (
    <PatternCard
      name="③ Quick Stepper (ตารางจำนวนคู่นอน)"
      problem="ตาราง 6 แถว × 3 คอลัมน์ ในระบบเก่าเป็น spinner เล็ก · ต้องคลิกทีละ 1 หลายครั้ง · ไม่ถนัดมือ · ไม่ซ่อนช่องที่ default = 0"
      solution="Stepper ตัวใหญ่ ≥36pt + พิมพ์ตัวเลขได้ + TAB ข้ามช่อง + แถวที่ทุกค่า = 0 dim เป็นสีจาง · เพิ่มสรุปคอลัมน์ 'รวม' ด้านขวา · รองรับ touch บน tablet">
      <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: 11, color: C.mute }}>ลูกค้าชั่วคราว · ชาย</span>
          <WStepper value={6} lg/>
        </div>
        <span style={{ fontSize: 24, color: C.faint }}>vs</span>
        <div>
          <div style={{ fontSize: 11, color: C.mute, marginBottom: 6 }}>ระบบเก่า — spinner 18pt</div>
          <span style={{ display: 'inline-flex', alignItems: 'center', border: `1px solid ${C.line}`, fontSize: 11, opacity: .65 }}>
            <span style={{ width: 50, padding: '4px 8px', textAlign: 'center', fontFamily: FM }}>6</span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <button style={{ width: 14, height: 12, padding: 0, fontSize: 8, border: `1px solid ${C.line}`, background: C.surface, lineHeight: 1 }}>▲</button>
              <button style={{ width: 14, height: 12, padding: 0, fontSize: 8, border: `1px solid ${C.line}`, background: C.surface, lineHeight: 1 }}>▼</button>
            </div>
          </span>
        </div>
      </div>
    </PatternCard>
  );
}

function PatternPrefillCard() {
  return (
    <PatternCard
      name="④ Pre-fill Confirm Card"
      problem="ระบบเก่าให้กรอก field เดิมซ้ำทุก visit · เสียเวลา · พยาบาลขี้เกียจกรอก เลยปล่อย default ทำให้ data quality แย่"
      solution="ทุก field ที่เคยเก็บ (⚡) ดึงมา pre-fill + badge แสดง source (⚡ จากครั้งที่แล้ว / ◇ จากทะเบียน / ⚕ จาก ICD / ◉ จาก login) · กดยืนยัน 1 ครั้ง หรือแก้ไข · auto-save ตลอด">
      <WPrefillCard title="ครั้งก่อน · 14 ก.พ. 2569" sub="ตรวจทาน — ข้อมูลเปลี่ยนหรือไม่?" items={[
        { k: 'ประเภทผู้ป่วย', v: 'General · FSW' },
        { k: 'sex worker',   v: 'ใช่ · ทำมา 2 ปี' },
        { k: 'การคุมกำเนิด', v: 'ยาเม็ด' },
      ]}/>
    </PatternCard>
  );
}

function PatternRiskBanner() {
  return (
    <PatternCard
      name="⑤ Risk Summary Banner (auto-computed)"
      problem='สรุปความเสี่ยง 6 ข้อในระบบเก่า — พยาบาลต้องอ่านข้อมูลที่กรอกไป แล้วเลือก checkbox เอง · errors หรือ skip บ่อย'
      solution="ระบบคำนวณจาก B+C ตามกฎ → แสดง banner สี (สูง/กลาง/ต่ำ) + ระบุที่มาของแต่ละข้อ ('← จาก field ไหน') · พยาบาลแค่ยืนยันหรือเพิ่ม · เปลี่ยนเป็น verifier ไม่ใช่ data entry">
      <WRiskBanner level="high" items={[
        { text: 'ข้อ 3 · เพศสัมพันธ์กับ sex worker โดยไม่ใช้ถุงยาง', from: 'B3 + LSI #1' },
        { text: 'ข้อ 4 · มีคู่เพศสัมพันธ์มากกว่า 1 คน', from: 'C2 รวม 11 คน' },
      ]}/>
    </PatternCard>
  );
}

// =========================================================================
// RATIONALE — pain point → solution
// =========================================================================
function Rationale() {
  const rows = [
    { p: '1. Tab + Modal ซ้อนกันลึก (30+ คลิก)', s: 'One-screen, no modals — A/B/C เป็น accordion ใน single scroll · side panel แทน popup', t: 'ลด ~70% ของคลิก' },
    { p: '2. Dropdown 27 รายการมีโค้ดตัวเลข', s: 'Combobox + typeahead + Top 5 quick-pick · ซ่อนโค้ดเดิมไว้ใน DB', t: 'หาอันที่ต้องการเร็วขึ้น 5-10×' },
    { p: '3. กรอกซ้ำทุก visit', s: 'Pre-fill confirm card สำหรับทุก field ที่เคยเก็บ + badge ระบุ source · ยืนยัน 1 ครั้ง', t: 'ลด time-on-task 60% สำหรับ follow-up' },
    { p: '4. ปุ่มบันทึก/ยกเลิกทำให้ data หาย', s: 'Auto-save ทุก 8 วิ + indicator "บันทึกล่าสุด" · ไม่มีปุ่มยกเลิก · ใช้ history/undo แทน', t: 'data loss ≈ 0' },
    { p: '5. ผู้ชายเห็น LMP, สวนล้างช่องคลอด', s: 'Conditional visibility ตาม pt.sex / age — A4 ครึ่ง, A7 ซ่อนทั้งบล็อก', t: 'noise ลดทันที' },
    { p: '6. วันที่ปนกัน (พ.ศ./ค.ศ.)', s: 'DB เก็บ ค.ศ. · UI default พ.ศ. แต่มี toggle ที่ header · แสดง 2 รูปแบบใน tooltip', t: 'ความผิดพลาดวันที่ลดลง' },
    { p: '7. ตารางคู่นอน spinner เล็ก', s: 'Quick stepper ขนาด ≥36pt + พิมพ์ได้ + TAB · default = 0 dim · ปุ่ม +/− ไม่มีโค้ด', t: 'แตะถนัดบน tablet' },
    { p: '8. สรุป 6 ข้อพยาบาลเลือกเอง', s: 'Auto-compute จาก B+C → banner + breakdown "← มาจากข้อไหน" · พยาบาล verify', t: 'consistency 100% · ลดความรู้สึก burnout' },
    { p: '9. อาการ STI popup checkbox', s: 'Body diagram (schematic) + zone-based chip group · กดที่โซน → เห็นอาการของโซนนั้น', t: 'cognitive load ลด · ไม่ตัดสายตาจากคนไข้' },
  ];
  return (
    <div style={{ width: 1280, padding: 28, background: C.white, border: `1.5px solid ${C.ink}`, fontFamily: F }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: C.mute, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>RATIONALE</div>
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Pain points → Design decisions</div>
      <div style={{ fontSize: 12, color: C.soft, marginBottom: 18 }}>9 ปัญหาที่ระบุใน brief — ทุกข้อมีคำตอบใน wireframe</div>
      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, fontSize: 12 }}>
        <thead>
          <tr style={{ background: C.surface }}>
            <th style={{ padding: 10, textAlign: 'left', width: 320, fontSize: 11, color: C.mute, fontWeight: 700, borderBottom: `1.5px solid ${C.ink}` }}>Pain point (ระบบเก่า)</th>
            <th style={{ padding: 10, textAlign: 'left', fontSize: 11, color: C.mute, fontWeight: 700, borderBottom: `1.5px solid ${C.ink}` }}>Design decision (ระบบใหม่)</th>
            <th style={{ padding: 10, textAlign: 'left', width: 220, fontSize: 11, color: C.mute, fontWeight: 700, borderBottom: `1.5px solid ${C.ink}` }}>Impact</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td style={{ padding: 10, fontSize: 12, color: C.riskInk, fontWeight: 600, borderBottom: `1px dashed ${C.line}`, verticalAlign: 'top' }}>{r.p}</td>
              <td style={{ padding: 10, fontSize: 12, color: C.ink, lineHeight: 1.6, borderBottom: `1px dashed ${C.line}`, verticalAlign: 'top' }}>{r.s}</td>
              <td style={{ padding: 10, fontSize: 12, color: C.ok, fontWeight: 600, borderBottom: `1px dashed ${C.line}`, verticalAlign: 'top' }}>{r.t}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// =========================================================================
// OPEN QUESTIONS
// =========================================================================
function OpenQuestions() {
  const qs = [
    { for: 'ทีมแพทย์ + พยาบาลคัดกรอง', q: 'TOP 5 เหตุผลไม่ใช้ถุงยาง — quick-pick ควรเป็นข้อใด?', why: 'ต้อง analytics จาก data ปัจจุบัน — ไม่งั้น TOP 5 จะทาย' },
    { for: 'ทีมแพทย์', q: 'การจัดกลุ่มอาการตามโซนร่างกาย — โซนปัจจุบัน (Oro/Skin/Urethral/Genital/Anal) ครอบคลุมทุกอาการใน A2 หรือไม่?', why: 'อาการบางอันคาบเกี่ยว เช่น "ผื่น" อาจอยู่ Skin หรือ Genital' },
    { for: 'แพทย์ + ระบาดวิทยา', q: 'Threshold ของ "ความเสี่ยงสูง" ในสรุป 6 ข้อ — กี่ข้อ = สูง / กลาง / ต่ำ?', why: 'ต้องมี rule ก่อนคำนวณ banner ได้' },
    { for: 'ทีมข้อมูล', q: 'Pre-fill จากครั้งก่อน — ดึงทุก visit หรือเฉพาะ visit ล่าสุดในระยะ X เดือน?', why: 'ข้อมูลเก่ามากอาจล้าสมัย เช่น อายุ 1 ปีแล้ว' },
    { for: 'ทีมแพทย์', q: 'A6 ประวัติ STD — เคยเป็น "Syphilis" มี free text เพิ่มเติม — ระบุระยะ (1°/2°/latent)?', why: 'มีผลต่อการรักษาในวันนี้' },
    { for: 'IT + สปสช.', q: 'รายงานที่ต้องส่งกรมควบคุมโรค ใช้โค้ดเดิมไหม? ระบบใหม่ map ทันทีหรือ batch?', why: 'ห้าม break รายงาน' },
    { for: 'ทีมแพทย์', q: 'ประเภทผู้ป่วย multi-select — มี combination ใดที่ไม่ valid? เช่น General + MSM?', why: 'อาจต้อง validation rule' },
    { for: 'พยาบาล', q: 'auto-save 8 วิ — เร็วเกินไป? ช้าเกินไป? ใช้ blur-trigger ดีกว่ามั้ย?', why: 'ต้อง user test' },
    { for: 'แพทย์', q: 'Body diagram ปัจจุบัน gender-neutral — ต้อง variant ♂/♀/non-binary หรือใช้ neutral อย่างเดียวพอ?', why: 'genital ที่ตรวจต่างกัน' },
    { for: 'IT', q: 'ผู้ซักประวัติ override — ต้องมี audit log แสดงทั้ง "auto-fill" และ "manually overridden by"?', why: 'ความรับผิดชอบ' },
  ];
  return (
    <div style={{ width: 1280, padding: 28, background: C.white, border: `1.5px solid ${C.ink}`, fontFamily: F }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: C.mute, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>OPEN QUESTIONS</div>
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>คำถามที่ต้องตอบก่อน hi-fi</div>
      <div style={{ fontSize: 12, color: C.soft, marginBottom: 18 }}>10 ข้อที่ตัดสินใจในวิจารณญาณไม่พอ — ต้อง input จาก clinical / data team</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {qs.map((it, i) => (
          <div key={i} style={{ padding: 14, border: `1.5px solid ${C.line}`, borderRadius: 4, background: i % 2 === 0 ? C.white : C.surface }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 10, fontFamily: FM, fontWeight: 700, padding: '2px 7px', background: C.ink, color: C.white, borderRadius: 3 }}>Q{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontSize: 10, color: C.mute, textTransform: 'uppercase', letterSpacing: .4 }}>ถาม → {it.for}</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.5, marginBottom: 6 }}>{it.q}</div>
            <div style={{ fontSize: 11, color: C.mute, lineHeight: 1.5, paddingLeft: 10, borderLeft: `2px solid ${C.lineLt}` }}>เพราะ: {it.why}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =========================================================================
// OVERVIEW (cover)
// =========================================================================
function Overview() {
  return (
    <div style={{ width: 1280, padding: 36, background: C.white, border: `1.5px solid ${C.ink}`, fontFamily: F }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: C.mute, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 6 }}>HIS PATTAYARAK · F3 SCREENING NURSE INTAKE · WIREFRAMES (LO-FI)</div>
      <div style={{ fontSize: 32, fontWeight: 700, marginBottom: 10 }}>หน้าซักประวัติ — เร็วกว่าเดิม 4×, click น้อยลง 70%</div>
      <div style={{ fontSize: 14, color: C.soft, marginBottom: 24, maxWidth: 900, lineHeight: 1.6 }}>
        แทน HOSxP-style tab + popup โดยใช้ <strong>single-scroll accordion · pre-fill confirm · auto-save · auto-computed risk</strong>. 
        Lo-fi grayscale เพื่อ focus ที่ structure และ interaction · ไม่ใช่ visual.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 24 }}>
        {[
          { t: '5 หลักการ UX', items: ['One screen, no modals', 'Pre-fill + confirm', 'Auto-save · ไม่มีปุ่ม cancel', 'Conditional ตามเพศ/อายุ', 'Auto-compute risk summary'] },
          { t: '5 patterns ใหม่',  items: ['Body diagram (อาการ)', 'Combobox + Top 5 quick-pick', 'Quick stepper ใหญ่', 'Pre-fill confirm card', 'Risk summary banner'] },
          { t: '3 states ที่ออกแบบ', items: ['ใหม่ — empty form', 'Follow-up — pre-filled (default)', 'High-risk — auto-flagged 6 ข้อ', '+ flow diagram', '+ pattern library + open Qs'] },
        ].map((b, i) => (
          <div key={i} style={{ padding: 14, border: `1.5px solid ${C.ink}` }}>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8 }}>{b.t}</div>
            <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: C.soft, lineHeight: 1.7 }}>
              {b.items.map((x, j) => <li key={j}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ padding: 16, background: C.surface, border: `1.5px dashed ${C.ink}` }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.annot, letterSpacing: .5, textTransform: 'uppercase', marginBottom: 8 }}>★ ดู 30 วินาทีแรก</div>
        <ol style={{ margin: 0, paddingLeft: 22, fontSize: 13, color: C.ink, lineHeight: 1.8 }}>
          <li><strong>"FOLLOW-UP STATE"</strong> artboard ถัดไป — Section A ใน follow-up case</li>
          <li><strong>Pattern ②</strong> (Combobox) — คำตอบสำหรับ dropdown 27 รายการ</li>
          <li><strong>Pattern ③</strong> (Quick stepper) — คำตอบสำหรับตารางจำนวนคู่นอน</li>
        </ol>
      </div>
    </div>
  );
}

Object.assign(window, {
  SectionA, SectionB, SectionC, FullScreen,
  FlowDiagram, Overview, Rationale, OpenQuestions,
  PatternBodyDiagram, PatternCombobox, PatternStepper, PatternPrefillCard, PatternRiskBanner,
});
