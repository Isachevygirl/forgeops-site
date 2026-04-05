import { useState, useEffect, useRef } from 'react';

const PRESETS = [
  { name: 'Forge Orange', accent: '#e8700a', accentLight: '#f59e0b', dark: '#1a1a1a' },
  { name: 'Federal Blue', accent: '#1e40af', accentLight: '#3b82f6', dark: '#0f172a' },
  { name: 'Defense Green', accent: '#166534', accentLight: '#22c55e', dark: '#0a1a0f' },
  { name: 'Intel Purple', accent: '#7c3aed', accentLight: '#a78bfa', dark: '#1e1033' },
  { name: 'Stealth Gold', accent: '#b8860b', accentLight: '#d4af37', dark: '#1a1a1a' },
];

function applyAccent(hex) {
  const r = document.documentElement.style;
  r.setProperty('--accent', hex);
  // Generate lighter variant
  const c = parseInt(hex.slice(1), 16);
  const red = Math.min(255, ((c >> 16) & 0xff) + 40);
  const green = Math.min(255, ((c >> 8) & 0xff) + 40);
  const blue = Math.min(255, (c & 0xff) + 40);
  r.setProperty('--accent-light', `#${((1 << 24) + (red << 16) + (green << 8) + blue).toString(16).slice(1)}`);
}

function applyPreset(p) {
  const fn = () => {
    applyAccent(p.accent);
    document.documentElement.style.setProperty('--accent-light', p.accentLight);
    // Update dark sections
    document.documentElement.style.setProperty('--dark', p.dark);
  };
  if (document.startViewTransition) {
    document.startViewTransition(fn);
  } else {
    fn();
  }
}

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Forge Orange');
  const [customColor, setCustomColor] = useState('#e8700a');
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const pickPreset = (p) => { setActive(p.name); setCustomColor(p.accent); applyPreset(p); };

  const pickCustom = (hex) => {
    setCustomColor(hex);
    setActive('Custom');
    if (document.startViewTransition) {
      document.startViewTransition(() => applyAccent(hex));
    } else {
      applyAccent(hex);
    }
  };

  const useEyeDropper = async () => {
    if (!window.EyeDropper) { alert('EyeDropper API requires Chrome or Edge.'); return; }
    try {
      const result = await new window.EyeDropper().open();
      pickCustom(result.sRGBHex);
    } catch {}
  };

  return (
    <div ref={ref} className="fixed bottom-6 right-6 z-[100]">
      <button
        onClick={() => setOpen(!open)}
        className="w-11 h-11 rounded-full shadow-lg flex items-center justify-center cursor-pointer border-2 border-white/20 transition-transform hover:scale-110"
        style={{ background: `conic-gradient(from 0deg, #e8700a, #1e40af, #166534, #7c3aed, #b8860b, #e8700a)` }}
        title="Theme Switcher"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
      </button>

      {open && (
        <div className="animate-in absolute bottom-14 right-0 w-64 bg-white rounded-xl p-4 shadow-2xl border border-gray-200">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] mb-3">Theme</p>

          <div className="space-y-1 mb-4">
            {PRESETS.map(p => (
              <button key={p.name} onClick={() => pickPreset(p)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-sm font-medium cursor-pointer border-none transition-colors ${active === p.name ? 'bg-orange-50' : 'bg-transparent hover:bg-gray-50'}`}
                style={{ color: active === p.name ? p.accent : '#555' }}
              >
                <span className="w-4 h-4 rounded-full flex-shrink-0" style={{ background: `linear-gradient(135deg, ${p.accent}, ${p.accentLight})` }} />
                {p.name}
              </button>
            ))}
          </div>

          <div className="h-px bg-gray-100 mb-3" />
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Custom</p>
          <div className="flex items-center gap-2">
            <label className="relative w-9 h-9 rounded-lg overflow-hidden cursor-pointer flex-shrink-0 border border-gray-200">
              <input type="color" value={customColor} onChange={(e) => pickCustom(e.target.value)} className="absolute inset-0 w-full h-full cursor-pointer opacity-0" />
              <span className="w-full h-full block" style={{ background: customColor }} />
            </label>
            <span className="text-xs font-mono text-gray-400 flex-1">{customColor}</span>
            <button onClick={useEyeDropper}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer border-none text-white"
              style={{ background: 'var(--accent)' }}
              title="Pick color from screen"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 22l1-1h3l9-9M17.5 2.5a2.121 2.121 0 013 3L12 14l-4 1 1-4 8.5-8.5z"/></svg>
              Pick
            </button>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">EyeDropper API — sample any color on screen (Chrome/Edge)</p>
        </div>
      )}
    </div>
  );
}
