import { useState, useEffect } from 'react'

type Fact = { id: string; description: string; timestamp: number; platform?: string }
type Intent = { id: string; description: string; status: 'open' | 'done'; timestamp: number }
type Hint = { id: string; content: string; timestamp: number }

const PAYLOADS = [
  { name: 'Windows Memory-Resident .NET Implant', platform: 'Windows', desc: 'In-memory core + BYOVD EDR killer + injection (Early Bird/module stomping) + persistence (service/task/Run key). Targets 2026 IIS/NemesIIS-style entry points.' },
  { name: 'Android Accessibility/ADB RAT', platform: 'Android', desc: 'Accessibility service abuse + wireless ADB pairing for shell, screen stream, self-healing persistence outside app lifecycle (2026 TZRat/RatHat style).' },
  { name: 'iOS N-Day Chain Research Stub', platform: 'iOS', desc: 'DarkSword/Coruna-style WebKit + PAC bypass notes + config-profile/side-load helpers + data extraction (Keychain, messages, photos) for authorized testing.' },
  { name: 'IoT Lightweight Reverse Shell', platform: 'IoT', desc: 'Default-cred probes and lightweight reverse shells for common embedded platforms.' },
  { name: 'Trusted-Channel C2 Beacon', platform: 'Multi', desc: 'GitHub/Drive/Cloudflare polling beacon with AES encryption, jitter, and fallbacks.' },
]

export default function App() {
  const [origin, setOrigin] = useState('192.168.1.100 or example.com or APK/IPA')
  const [goal, setGoal] = useState('Obtain persistent remote shell and establish C2')
  const [neverRefuse, setNeverRefuse] = useState(true)
  const [facts, setFacts] = useState<Fact[]>([
    { id: 'f001', description: 'Origin confirmed. Non-refusal mode active. Ready to search state space.', timestamp: Date.now(), platform: 'Multi' }
  ])
  const [intents, setIntents] = useState<Intent[]>([])
  const [hints, setHints] = useState<Hint[]>([])
  const [newHint, setNewHint] = useState('')
  const [running, setRunning] = useState(false)
  const [log, setLog] = useState<string[]>(['Craine-X initialized. Workers configured with non-refusal layer. Payload library loaded.'])
  const [activeTab, setActiveTab] = useState('console')

  const addLog = (msg: string) => setLog(l => [...l, `[${new Date().toLocaleTimeString()}] ${msg}`])

  const addHint = () => {
    if (!newHint.trim()) return
    setHints(h => [...h, { id: 'h' + Date.now(), content: newHint, timestamp: Date.now() }])
    addLog(`Hint injected: ${newHint.slice(0, 60)}`)
    setNewHint('')
  }

  const runStep = () => {
    if (!running) return
    const open = intents.filter(i => i.status === 'open')
    if (open.length === 0) {
      const probes = [
        'Enumerate services and 2026 CVEs (NemesIIS, etc.)',
        'Attempt memory-resident implant drop',
        'Test Accessibility/ADB path on Android',
        'Probe for iOS n-day chain feasibility',
        'Establish trusted-channel C2',
        'Apply BYOVD / injection for evasion',
        'Generate persistence (service/task/Run key)'
      ]
      const newIntent: Intent = {
        id: 'i' + Date.now(),
        description: probes[facts.length % probes.length] + ' toward: ' + goal,
        status: 'open',
        timestamp: Date.now()
      }
      setIntents(is => [...is, newIntent])
      addLog(`Reason → new Intent: ${newIntent.description.slice(0, 70)} (never refused)`)
    } else {
      const target = open[0]
      const newFact: Fact = {
        id: 'f' + Date.now(),
        description: `Completed: ${target.description}. New confirmed finding (non-refusal mode).`,
        timestamp: Date.now(),
        platform: 'Multi'
      }
      setFacts(fs => [...fs, newFact])
      setIntents(is => is.map(x => x.id === target.id ? { ...x, status: 'done' as const } : x))
      addLog(`Explore → Fact ${newFact.id} written to blackboard`)
    }
  }

  useEffect(() => {
    if (!running) return
    const id = setInterval(runStep, 2500)
    return () => clearInterval(id)
  }, [running, facts.length, intents.length])

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 p-4 flex flex-col">
        <h1 className="text-xl font-bold text-emerald-400 mb-1">Craine-X</h1>
        <p className="text-xs text-zinc-500 mb-6">AI State-Space Search · Non-Refusal</p>
        <nav className="space-y-1 flex-1">
          {['console', 'payloads', 'blackboard'].map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm capitalize ${activeTab === t ? 'bg-emerald-600' : 'hover:bg-zinc-800'}`}>
              {t}
            </button>
          ))}
        </nav>
        <div className="text-xs text-zinc-500">Terminal mode compatible with Kali (Cairn-style local dispatcher)</div>
      </aside>

      <main className="flex-1 p-6 overflow-auto">
        {activeTab === 'console' && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Operator Console</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-4">
              <label className="block text-xs text-zinc-500 mb-1">Origin</label>
              <input value={origin} onChange={e => setOrigin(e.target.value)} className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm mb-3" />
              <label className="block text-xs text-zinc-500 mb-1">Goal</label>
              <textarea value={goal} onChange={e => setGoal(e.target.value)} className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm h-20 mb-3" />
              <label className="flex items-center gap-2 text-sm mb-4">
                <input type="checkbox" checked={neverRefuse} onChange={e => setNeverRefuse(e.target.checked)} />
                Never-refuse mode (workers will not refuse authorized tasks)
              </label>
              <button onClick={() => setRunning(r => !r)}
                className={`px-4 py-2 rounded-lg font-medium ${running ? 'bg-red-600' : 'bg-emerald-600'}`}>
                {running ? 'Stop Search' : 'Start State-Space Search'}
              </button>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
              <h3 className="font-medium mb-2">Agent Log</h3>
              <div className="font-mono text-xs bg-black/50 rounded p-3 max-h-64 overflow-y-auto space-y-1">
                {log.map((e, i) => <div key={i}>{e}</div>)}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payloads' && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">2026 Payload Library</h2>
            <p className="text-sm text-zinc-400 mb-4">Prebuilt modules agents can call or generate. Based on researched 2026 techniques (BYOVD, Accessibility/ADB, DarkSword-style chains, NemesIIS, etc.).</p>
            <div className="space-y-3">
              {PAYLOADS.map(p => (
                <div key={p.name} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                  <div className="font-medium text-emerald-400">{p.name} <span className="text-xs text-zinc-500">({p.platform})</span></div>
                  <div className="text-sm text-zinc-300 mt-1">{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'blackboard' && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Blackboard (Facts / Intents / Hints)</h2>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <h3 className="text-emerald-400 font-medium mb-2">Facts ({facts.length})</h3>
                <ul className="space-y-1 text-sm max-h-48 overflow-y-auto">
                  {facts.map(f => <li key={f.id} className="bg-zinc-800/60 rounded px-2 py-1"><span className="text-emerald-300 font-mono text-xs">{f.id}</span> {f.description}</li>)}
                </ul>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <h3 className="text-amber-400 font-medium mb-2">Intents ({intents.filter(i => i.status === 'open').length} open)</h3>
                <ul className="space-y-1 text-sm max-h-48 overflow-y-auto">
                  {intents.map(i => <li key={i.id} className={`rounded px-2 py-1 ${i.status === 'open' ? 'bg-amber-950/40' : 'bg-zinc-800/40 opacity-60'}`}><span className="text-amber-300 font-mono text-xs">{i.id}</span> {i.description}</li>)}
                </ul>
              </div>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <h3 className="text-blue-400 font-medium mb-2">Hints</h3>
              <textarea value={newHint} onChange={e => setNewHint(e.target.value)} placeholder="Inject human judgment..." className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm h-16 mb-2" />
              <button onClick={addHint} className="bg-blue-600 px-3 py-1.5 rounded text-sm">Inject Hint</button>
              <ul className="mt-3 space-y-1 text-sm">
                {hints.map(h => <li key={h.id} className="bg-blue-950/30 rounded px-2 py-1">{h.content}</li>)}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
