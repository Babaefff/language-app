import { L, LANG } from '../data/lang';
import { useEffect, useRef, useState } from 'react';
import { AccountCard } from '../components/AccountCard';
import { PracticePlan } from '../components/PracticePlan';
import { exportProgress, importProgress, resetProgress, updateSettings, useProgress } from '../lib/store';
import { clipAccent, clipCount, onVoicesChanged, spanishVoices, speak, speechSupported, usesNativeVoice } from '../lib/speech';

export function Settings() {
  const { settings } = useProgress();
  const [voices, setVoices] = useState(spanishVoices());
  const [msg, setMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const [, setClipsTick] = useState(0);
  useEffect(() => { const off = onVoicesChanged(() => { setVoices(spanishVoices()); setClipsTick((n) => n + 1); }); return () => { off(); }; }, []);

  const download = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `hablo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="page narrow">
      <h1>Settings</h1>

      <PracticePlan />

      <section className="card">
        <h3>Appearance</h3>
        <div className="segmented" role="radiogroup" aria-label="Colour theme">
          {([['light', '☀️ Light'], ['dark', '🌙 Dark'], ['system', '💻 System']] as const).map(([v, label]) => (
            <button key={v} role="radio" aria-checked={settings.theme === v} className={settings.theme === v ? 'on' : ''} onClick={() => updateSettings({ theme: v })}>{label}</button>
          ))}
        </div>
        <p className="muted small">System follows your phone or computer setting.</p>
      </section>

      <section className="card">
        <h3>Audio</h3>
        {!speechSupported() && <p className="warn">Your browser doesn't support speech. Try Chrome, Edge or Safari.</p>}
        {speechSupported() && !usesNativeVoice && voices.length === 0 && (
          <p className="warn">No {L.name} voice found on this device. On Android install one in Settings → Text-to-speech; on iPhone go to Settings → Accessibility → Spoken Content → Voices → {L.name}; on Windows add {L.name} under Time & Language → Speech.</p>
        )}
        {LANG === 'es' && (
        <label className="field">
          Accent
          <select value={settings.accent} onChange={(e) => updateSettings({ accent: e.target.value as typeof settings.accent, voiceURI: null })}>
            <option value="es-ES">Spain (es-ES)</option>
            <option value="es-MX">Latin America (es-MX / es-US)</option>
            <option value="any">Any Spanish voice</option>
          </select>
        </label>
        )}
        {!usesNativeVoice && !(settings.natural && clipCount()) && (
        <label className="field">
          Device voice (used when a word has no recorded clip)
          <select value={settings.voiceURI ?? ''} onChange={(e) => updateSettings({ voiceURI: e.target.value || null })}>
            <option value="">Automatic (best available)</option>
            {voices.filter((v) => !/rocko|shelley|grandma|grandpa|eddy|flo\b|reed|sandy|zarvox|bubbles|bells|boing|jester|trinoids|wobble|whisper|superstar|organ|cellos|bahh|albert|fred|junior|kathy|ralph/i.test(v.name)).map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}
          </select>
        </label>
        )}
        <label className="field">
          Speed: {settings.rate.toFixed(2)}×
          <input type="range" min={0.5} max={1.3} step={0.05} value={settings.rate} onChange={(e) => updateSettings({ rate: Number(e.target.value) })} />
        </label>
        <button className="btn" onClick={() => speak(LANG === 'de' ? 'Hallo, wie geht’s? Ich heiße Lena und ich lerne Deutsch.' : LANG === 'fr' ? 'Bonjour, ça va ? Je m’appelle Claire et j’apprends le français.' : LANG === 'ru' ? 'Привет! Меня зовут Анна, и я учу русский язык.' : LANG === 'it' ? 'Ciao, come stai? Mi chiamo Giulia e studio l’italiano.' : 'Hola, ¿qué tal? Me llamo Lucía y aprendo español.')}>▶ Test voice</button>
        <label className="toggle">
          <input type="checkbox" checked={settings.natural} onChange={(e) => updateSettings({ natural: e.target.checked })} />
          Use natural recorded voice ({clipCount() ? `${clipCount()} clips, ${LANG !== 'es' ? L.native : clipAccent() === 'es-US' ? 'Latin American accent' : 'Spain accent'}` : 'not generated yet — see README'})
        </label>
        <label className="toggle"><input type="checkbox" checked={settings.autoplay} onChange={(e) => updateSettings({ autoplay: e.target.checked })} /> Play audio automatically</label>
      </section>

      <AccountCard />

      <section className="card">
        <h2>Answers</h2>
        <label className="toggle"><input type="checkbox" checked={settings.typeChoices} onChange={(e) => updateSettings({ typeChoices: e.target.checked })} /> Type answers instead of choosing from options</label>
        <label className="toggle"><input type="checkbox" checked={settings.strictSpelling} onChange={(e) => updateSettings({ strictSpelling: e.target.checked })} /> Strict spelling: {LANG === 'de' ? 'ä ö ü ß and capital letters (nouns, Sie)' : LANG === 'fr' ? 'accents (é è ê à ç…) and capital letters' : LANG === 'ru' ? 'ё and й, and capital letters' : LANG === 'it' ? 'accents (à è é ì ò ù) and capital letters' : 'accents, ñ and capital letters'} must be exactly right</label>
        <p className="muted small">Without strict spelling, small slips are accepted but the exact spelling is shown. {LANG === 'de' ? 'Typing ae, oe, ue or ss for ä, ö, ü, ß always counts as a slip.' : ''}</p>
      </section>

      <section className="card">
        <h3>Learning</h3>
        <label className="field">
          Daily goal
          <select value={settings.dailyGoal} onChange={(e) => updateSettings({ dailyGoal: Number(e.target.value) })}>
            <option value={20}>Casual — 20 XP</option>
            <option value={50}>Regular — 50 XP</option>
            <option value={100}>Serious — 100 XP</option>
            <option value={200}>Intense — 200 XP</option>
          </select>
        </label>
        <label className="field">
          How often
          <select value={settings.weeklyDays} onChange={(e) => updateSettings({ weeklyDays: Number(e.target.value) })}>
            <option value={0}>Every day — daily streak</option>
            {[2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} days a week — weekly streak</option>)}
          </select>
        </label>
        <p className="small muted">Busy schedule? A weekly goal keeps your streak going as long as you practise enough days each week, whichever days they are.</p>
        <label className="toggle"><input type="checkbox" checked={settings.ticker} onChange={(e) => updateSettings({ ticker: e.target.checked })} /> Show the word ticker (keeps your words cycling at the top of every page)</label>
      </section>

      <section className="card">
        <h3>Install on your phone</h3>
        <p className="small">Hablo works like an app and keeps working offline once installed.</p>
        <ul className="small">
          <li><strong>iPhone / iPad (Safari):</strong> tap Share → “Add to Home Screen”.</li>
          <li><strong>Android (Chrome):</strong> tap ⋮ → “Install app” or “Add to Home screen”.</li>
          <li><strong>Desktop (Chrome / Edge):</strong> click the install icon in the address bar.</li>
        </ul>
      </section>

      <section className="card">
        <h3>Your data</h3>
        <p className="small muted">Progress is saved on this device only. Export a backup to move it to another device.</p>
        <div className="row wrap">
          <button className="btn" onClick={download}>Export backup</button>
          <button className="btn" onClick={() => file.current?.click()}>Import backup</button>
          <input ref={file} type="file" accept="application/json" hidden onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            try { if (f.size > 1_000_000) throw new Error('Backup must be smaller than 1 MB'); importProgress(await f.text()); setMsg('Backup restored ✓'); } catch (err) { setMsg(String(err)); }
          }} />
          {confirmReset ? (
            <>
              <button className="btn danger" onClick={() => { resetProgress(); setConfirmReset(false); setMsg('Progress reset.'); }}>Yes, delete all progress</button>
              <button className="btn" onClick={() => setConfirmReset(false)}>Cancel</button>
            </>
          ) : (
            <button className="btn danger" onClick={() => setConfirmReset(true)}>Reset progress</button>
          )}
        </div>
        {msg && <p className="small">{msg}</p>}
      </section>
      <p className="small muted center-text"><a href="./privacy.html">Privacy policy</a></p>
    </div>
  );
}

