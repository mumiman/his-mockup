// Pattayarak HIS — App entry point
// Wires HISProvider + TemplatesProvider + AppShell and mounts to #root.
// Loaded last by index.html so all other window.* exports are available.

// ── Tweak defaults ──────────────────────────────────────────────────────────
/*EDITMODE-BEGIN*/
const TWEAK_DEFAULTS = { "density": "comfortable", "annotations": false };
/*EDITMODE-END*/

// ── Screen registry ─────────────────────────────────────────────────────────
const SCREEN_REGISTRY = {
  Records:     { Component: RecordsScreen,     crumbs: ['Pattayarak HIS', 'เวชระเบียน · Records'] },
  Nurse:       { Component: NurseScreen,       crumbs: ['Pattayarak HIS', 'พยาบาลคัดกรอง · Nurse'] },
  Doctor:      { Component: DoctorScreen,      crumbs: ['Pattayarak HIS', 'แพทย์ · Doctor'] },
  Lab:         { Component: LabScreen,         crumbs: ['Pattayarak HIS', 'ห้องปฏิบัติการ · Lab'] },
  Counselling: { Component: CounsellingScreen, crumbs: ['Pattayarak HIS', 'ให้คำปรึกษา · Counselling'] },
  Pharmacy:    { Component: PharmacyScreen,    crumbs: ['Pattayarak HIS', 'เภสัชกร · Pharmacy'] },
  Cashier:     { Component: CashierScreen,     crumbs: ['Pattayarak HIS', 'การเงิน · Cashier'] },
  Director:    { Component: DirectorScreen,    crumbs: ['Pattayarak HIS', 'ผู้บริหาร · Director'] },
  IT:          { Component: ITScreen,          crumbs: ['Pattayarak HIS', 'ระบบ · IT Admin'] },
  PatientList: { Component: PatientListScreen, crumbs: ['Pattayarak HIS', 'รายชื่อผู้ป่วย · Patient List'] },
};

// ── AppShell ────────────────────────────────────────────────────────────────
function AppShell() {
  const { screen, setDensity, setAnnotations } = useHIS();
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Sync tweaks panel values → HIS context
  React.useEffect(() => { setDensity(tweaks.density); }, [tweaks.density]);
  React.useEffect(() => { setAnnotations(tweaks.annotations); }, [tweaks.annotations]);

  // Keyboard shortcut Alt+T → open tweaks panel
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.altKey && (e.key === 't' || e.key === 'T')) {
        window.dispatchEvent(new MessageEvent('message', { data: { type: '__activate_edit_mode' } }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Remove splash after first render
  React.useEffect(() => {
    const splash = document.getElementById('splash');
    if (splash) {
      splash.classList.add('hidden');
      setTimeout(() => { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 500);
    }
    const fab = document.getElementById('tweaks-fab');
    if (fab) fab.style.display = 'flex';
  }, []);

  const entry = SCREEN_REGISTRY[screen] || SCREEN_REGISTRY.PatientList;
  const Screen = entry.Component;

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main">
        <Topbar crumbs={entry.crumbs} />
        <Screen />
      </div>
      <ToastStack />
      <ModalHost />

      {/* Tweaks panel — opened via ⌥T / Alt+T or the ⚙ button */}
      <TweaksPanel title="Tweaks · ปรับ">
        <TweakSection label="Layout" />
        <TweakRadio
          label="Density · ความหนาแน่น"
          value={tweaks.density}
          options={['compact', 'comfortable', 'spacious']}
          onChange={(v) => setTweak('density', v)}
        />
        <TweakSection label="Annotations" />
        <TweakToggle
          label="Show annotations"
          value={tweaks.annotations}
          onChange={(v) => setTweak('annotations', v)}
        />
      </TweaksPanel>
    </div>
  );
}

// ── Root — providers wrap everything ────────────────────────────────────────
function App() {
  return (
    <HISProvider>
      <TemplatesProvider>
        <AppShell />
      </TemplatesProvider>
    </HISProvider>
  );
}

// ── Mount ────────────────────────────────────────────────────────────────────
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
