import { useEffect, useRef, useState } from 'react'
import { consoleRuns } from '../data.js'

const TAGS = {
  plan: 'plan', call: 'call', obs: 'obs', meta: '_meta', act: 'act', done: 'done',
}

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function AgentConsole() {
  const [run, setRun] = useState(0)
  const [visible, setVisible] = useState(0)   // how many full lines are shown
  const [typed, setTyped] = useState('')       // partial text of the line being typed
  const bodyRef = useRef(null)
  const reduced = useRef(prefersReduced())

  const steps = consoleRuns[run].steps

  // Reset when the run changes
  useEffect(() => { setVisible(0); setTyped('') }, [run])

  // Typewriter driver
  useEffect(() => {
    if (reduced.current) { setVisible(steps.length); setTyped(''); return }

    if (visible >= steps.length) {
      // pause, then advance to the next run
      const t = setTimeout(() => setRun((r) => (r + 1) % consoleRuns.length), 2600)
      return () => clearTimeout(t)
    }

    const full = steps[visible].text
    if (typed.length < full.length) {
      const chunk = Math.max(1, Math.round(full.length / 48))
      const t = setTimeout(() => setTyped(full.slice(0, typed.length + chunk)), 18)
      return () => clearTimeout(t)
    }
    // line finished typing -> commit it, small beat before the next
    const t = setTimeout(() => { setVisible((v) => v + 1); setTyped('') }, 360)
    return () => clearTimeout(t)
  }, [visible, typed, run, steps])

  // keep scrolled to the latest line
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [visible, typed])

  const typingLine = !reduced.current && visible < steps.length ? steps[visible] : null

  return (
    <div>
      <div className="console-head">
        <div>
          <div className="kicker">Transparency</div>
          <h2>Watch an agent work — every step in the open</h2>
        </div>
        <div className="runtabs" role="tablist" aria-label="Agent scenarios">
          {consoleRuns.map((r, i) => (
            <button
              key={r.label}
              role="tab"
              aria-selected={i === run}
              className="runtab"
              onClick={() => setRun(i)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="console">
        <div className="bar">
          <span className="dot" style={{ background: '#ff5f57' }} />
          <span className="dot" style={{ background: '#febc2e' }} />
          <span className="dot" style={{ background: '#28c840' }} />
          <span className="title mono">agent-loop — {consoleRuns[run].label}</span>
        </div>
        <div className="body" ref={bodyRef} aria-live="polite">
          {steps.slice(0, visible).map((s, i) => (
            <Line key={`${run}-${i}`} step={s} />
          ))}
          {typingLine && (
            <div className={`line ${typingLine.kind}`}>
              <span className={`tag ${typingLine.kind}`}>{TAGS[typingLine.kind]}</span>
              <span className="txt">
                {typed}
                <span className="cursor" aria-hidden="true" />
              </span>
            </div>
          )}
        </div>
      </div>

      <p className="console-note">
        No smoke, no mirrors: the agent <b>plans</b>, makes an explicit <b>tool call</b>,
        reads the <b>result</b>, and only then <b>acts</b>. The <b>_meta</b> channel carries UI
        and auth that the model never sees — so a failed or forbidden call is just data, never a surprise.
      </p>
    </div>
  )
}

function Line({ step }) {
  return (
    <div className={`line ${step.kind}`}>
      <span className={`tag ${step.kind}`}>{TAGS[step.kind]}</span>
      <span className="txt">
        {step.text}
        {step.tool && <span className="toolchip">{step.tool}</span>}
      </span>
    </div>
  )
}
