import Constellation from './components/Constellation.jsx'
import AgentConsole from './components/AgentConsole.jsx'
import Reveal from './components/Reveal.jsx'
import {
  services, work, ghBase, timeline, approachOurs, approachEdge,
} from './data.js'

export default function App() {
  const year = new Date().getFullYear()
  return (
    <>
      <nav>
        <div className="row">
          <a className="brand" href="#top">
            <img src="/logo.png" width="38" height="38" alt="" />
            Palomares Software
          </a>
          <div className="links">
            <a href="#live">Live</a>
            <a href="/stack/">Architecture</a>
            <a href="#build">Services</a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#approach">Approach</a>
            <a className="cta" href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="band hero" id="top">
        <div className="wrap grid">
          <div>
            <div className="kicker">Agentic AI consultancy · Castro Valley, CA</div>
            <h1>Agentic AI, architected and built by hand.</h1>
            <p>
              Palomares Software designs and codes multi-agent systems, Model Context
              Protocol servers and LLM gateways — and takes them from prototype to secure
              production. Founder Charitha (CJ) Jayasuriya writes the code you see here.
            </p>
            <div className="btns">
              <a className="btn primary" href="#contact">Start a conversation</a>
              <a className="btn ghost" href="#live">See an agent work</a>
            </div>
          </div>
          <Constellation />
        </div>
      </header>

      {/* LIVE AGENT CONSOLE */}
      <section className="band console-sec" id="live">
        <div className="wrap">
          <AgentConsole />
          <p style={{ textAlign: 'center', marginTop: '28px' }}>
            <a className="btn ghost" href="/stack/">See the architecture map →</a>
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="band" id="build">
        <div className="wrap">
          <Reveal>
            <div className="kicker">What we build</div>
            <h2>The systems that let AI act safely on real data</h2>
            <p className="lede">
              Hands-on architecture and code for the infrastructure that connects models to
              tools, data and users — with the guardrails that make it safe to ship.
            </p>
          </Reveal>
          <div className="grid-svc">
            {services.map(([k, h, p], i) => (
              <Reveal key={k} delay={(i % 3) * 0.08}>
                <div className="card">
                  <span className="k">{k}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="band alt" id="work">
        <div className="wrap">
          <Reveal>
            <div className="kicker">Selected work</div>
            <h2>Built with Claude Code, running on our own infrastructure</h2>
            <p className="lede">
              Figures come from the code. Badges are honest: <b style={{ color: '#7fd1a6' }}>public</b> links
              to the open-source repo, <b style={{ color: '#9fb0a6' }}>private</b> is shown as
              architecture, <b style={{ color: '#7fdbe4' }}>on-prem</b> runs on our own GPUs.
            </p>
          </Reveal>
          <div className="work">
            {work.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 0.07}>
                <article className="w">
                  <div className="top">
                    <div className="n">{w.n}</div>
                    <span className={`badge ${w.visibility}`}>{w.visibility}</span>
                  </div>
                  <div className="u">{w.unit}</div>
                  <h3>{w.title}</h3>
                  <p>
                    {w.body}
                    {w.repo && (
                      <> <a href={ghBase + w.repo} target="_blank" rel="noreferrer">
                        github.com/cjayasur/{w.repo}
                      </a></>
                    )}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="band" id="about">
        <div className="wrap about">
          <Reveal>
            <div>
              <div className="kicker">About</div>
              <h2>30+ years of production software</h2>
              <p>
                <strong>Charitha (CJ) Jayasuriya</strong> is a hands-on AI systems architect
                whose career runs from Sun Microsystems and nearly a decade at Oracle to
                conversational AI at Uniphore and deep learning for healthcare fax
                digitization at Consensus.
              </p>
              <p>
                In 2026 he has been a contract software engineer on Wells Fargo&rsquo;s AI
                platforms team, working on the conversational and agentic AI platform behind
                the Fargo virtual assistant, including LLM gateway and agent tool-calling work.
              </p>
              <p>
                He builds what he designs: the MCP hub, agent platforms and model-serving stack
                described here are his own code. Earlier applied medical AI includes
                vision-language fine-tuning on chest X-ray reports, structured extraction from
                operative notes, and PHI redaction.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="tl">
              {timeline.map(([b, s]) => (
                <li key={b}><b>{b}</b><span>{s}</span></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* APPROACH */}
      <section className="band alt" id="approach">
        <div className="wrap">
          <Reveal>
            <div className="kicker">Approach</div>
            <h2>Deep-domain AI, enhanced by human insight</h2>
            <p className="lede">
              For healthcare, contact centers and other regulated industries: models tuned on
              your own data, aligned with human expertise, and built for compliance from the start.
            </p>
          </Reveal>
          <div className="ap">
            <Reveal>
              <div>
                <h3>Our approach</h3>
                <ul>
                  {approachOurs.map(([b, s]) => (
                    <li className="ap-item" key={b}><b>{b}</b><span>{s}</span></li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div>
                <h3>The Palomares advantage</h3>
                <ul>
                  {approachEdge.map(([b, s]) => (
                    <li className="ap-item" key={b}><b>{b}</b><span>{s}</span></li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="band contact" id="contact">
        <div className="wrap grid">
          <Reveal>
            <div>
              <div className="kicker">Contact</div>
              <h2>Let&rsquo;s build your agentic AI platform</h2>
              <p>
                Available for contract (C2C) engagements, consulting and architecture reviews:
                whether you&rsquo;re automating document workflows, connecting LLMs to enterprise
                tools through MCP, or taking a multi-agent prototype to production.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="cbox">
              <div><span>Email</span><a href="mailto:cj@palomaressoftware.com">cj@palomaressoftware.com</a></div>
              <div><span>Phone</span><a href="tel:+19258582867">(925) 858-2867</a></div>
              <div><span>Location</span><a href="#top" style={{ cursor: 'default' }}>Castro Valley, California</a></div>
              <div><span>Code</span><a href="https://github.com/cjayasur" target="_blank" rel="noreferrer">github.com/cjayasur</a></div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer>
        © {year} <span className="mono">Palomares Software</span> · Castro Valley, California
      </footer>
    </>
  )
}
