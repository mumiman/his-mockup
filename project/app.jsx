// Main app — mounts all slides into deck-stage sections + tweaks panel

const { useState: useState2, useEffect: useEffect2 } = React;

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "comfortable",
  "accent": "teal",
  "annotations": true,
  "doctorVar": "A",
  "nurseVar": "B",
  "directorVar": "A"
}/*EDITMODE-END*/;

function mountInto(id, el) {
  const node = document.getElementById(id);
  if (!node) return;
  if (!node._root) node._root = ReactDOM.createRoot(node);
  node._root.render(el);
}

function applyTweaks(t) {
  document.documentElement.dataset.density = t.density;
  document.documentElement.dataset.annotations = t.annotations ? 'on' : 'off';
  // accent swap
  const accents = {
    teal: ['oklch(72% 0.08 195)', 'oklch(52% 0.10 195)'],
    pink: ['oklch(88% 0.06 10)', 'oklch(72% 0.12 10)'],
    lavender: ['oklch(82% 0.06 290)', 'oklch(58% 0.12 290)'],
    sand: ['oklch(86% 0.05 75)', 'oklch(62% 0.10 75)'],
  };
  const [soft, deep] = accents[t.accent] || accents.teal;
  document.documentElement.style.setProperty('--accent-soft', soft);
  document.documentElement.style.setProperty('--accent', deep);
}

function App() {
  const [tweaks, setTweak] = useTweaks(DEFAULTS);

  useEffect2(() => {
    applyTweaks(tweaks);
  }, [tweaks]);

  // Mount each slide
  useEffect2(() => {
    mountInto('slide-cover', <CoverSlide/>);
    mountInto('slide-brief', <BriefSlide/>);
    mountInto('slide-principles', <PrinciplesSlide/>);
    mountInto('slide-arch', <ArchitectureSlide/>);
    mountInto('slide-stack', <StackSlide/>);
    mountInto('slide-journey', <JourneySlide/>);
    mountInto('slide-rolemap', <RoleMapSlide/>);
    mountInto('slide-ds', <DesignSystemSlide/>);
    mountInto('slide-patientlist', <PatientListSlide/>);

    mountInto('slide-doctor-intro', <DoctorIntro/>);
    mountInto('slide-doctor-a', <DoctorA/>);
    mountInto('slide-doctor-b', <DoctorB/>);
    mountInto('slide-doctor-c', <DoctorC/>);

    mountInto('slide-nurse-intro', <NurseIntro/>);
    mountInto('slide-nurse-a', <NurseA/>);
    mountInto('slide-nurse-b', <NurseB/>);
    mountInto('slide-nurse-c', <NurseC/>);

    mountInto('slide-director-intro', <DirectorIntro/>);
    mountInto('slide-director-a', <DirectorA/>);
    mountInto('slide-director-b', <DirectorB/>);
    mountInto('slide-director-c', <DirectorC/>);

    mountInto('slide-records', <RecordsSlide/>);
    mountInto('slide-pharm', <PharmacistSlide/>);
    mountInto('slide-lab', <LabSlide/>);
    mountInto('slide-cashier', <CashierSlide/>);
    mountInto('slide-it', <ITSlide/>);

    mountInto('slide-patterns', <PatternsSlide/>);
    mountInto('slide-next', <NextStepsSlide/>);
  }, []);

  return (
    <TweaksPanel title="Tweaks" defaultOpen={false}>
      <TweakSection label="Display">
        <TweakRadio
          label="Density"
          value={tweaks.density}
          onChange={(v) => setTweak('density', v)}
          options={[
            {value:'compact', label:'Compact'},
            {value:'comfortable', label:'Comfortable'},
            {value:'spacious', label:'Spacious'},
          ]}
        />
        <TweakSelect
          label="Accent"
          value={tweaks.accent}
          onChange={(v) => setTweak('accent', v)}
          options={[
            {value:'teal', label:'Teal (default)'},
            {value:'pink', label:'Pink'},
            {value:'lavender', label:'Lavender'},
            {value:'sand', label:'Sand'},
          ]}
        />
        <TweakToggle
          label="Show annotations"
          value={tweaks.annotations}
          onChange={(v) => setTweak('annotations', v)}
        />
      </TweakSection>

      <TweakSection label="Critical-screen variations">
        <TweakRadio
          label="Doctor"
          value={tweaks.doctorVar}
          onChange={(v) => { setTweak('doctorVar', v); jumpToVar('doctor', v); }}
          options={[{value:'A', label:'A'}, {value:'B', label:'B'}, {value:'C', label:'C'}]}
        />
        <TweakRadio
          label="Nurse vitals"
          value={tweaks.nurseVar}
          onChange={(v) => { setTweak('nurseVar', v); jumpToVar('nurse', v); }}
          options={[{value:'A', label:'A'}, {value:'B', label:'B'}, {value:'C', label:'C'}]}
        />
        <TweakRadio
          label="Director SLA"
          value={tweaks.directorVar}
          onChange={(v) => { setTweak('directorVar', v); jumpToVar('director', v); }}
          options={[{value:'A', label:'A'}, {value:'B', label:'B'}, {value:'C', label:'C'}]}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

function jumpToVar(role, v) {
  const stage = document.querySelector('deck-stage');
  if (!stage) return;
  const id = `slide-${role}-${v.toLowerCase()}`;
  const sections = Array.from(stage.querySelectorAll('section'));
  const idx = sections.findIndex(s => s.id === id);
  if (idx >= 0 && stage.goTo) stage.goTo(idx);
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<App/>);
