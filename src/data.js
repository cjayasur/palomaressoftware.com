// All copy is grounded in the real project inventory. Figures are real counts.
// "visibility" drives the honesty badge on each card.

export const services = [
  ['Agents', 'Multi-agent & A2A systems', 'Orchestration, task delegation, state and memory across multi-step runs, and failure recovery.'],
  ['MCP', 'Model Context Protocol', 'MCP servers, hubs and MCP Apps for ChatGPT and Claude: tool schema design, auth and safe tool surfaces.'],
  ['Gateways', 'LLM gateways & routing', 'Cross-provider tool calling across Anthropic, OpenAI, Google and open-weight models, with guardrails, observability and cost control.'],
  ['Private AI', 'On-prem models', 'Open-weight models served on your own GPUs with vLLM and llama.cpp, for data that cannot leave your network.'],
  ['Document AI', 'Healthcare document digitization', 'Fax and document AI: OCR, handwriting recognition, classification and field extraction with database validation.'],
  ['Tuning', 'Domain-specific LLMs', 'Models fine-tuned on proprietary healthcare and enterprise data, aligned through human feedback.'],
]

const GH = 'https://github.com/cjayasur/'

// n, unit, title, body, repo (optional), visibility: 'public' | 'private' | 'on-prem'
export const work = [
  {
    n: '19', unit: 'agent roles · 6 stages',
    title: 'DobbyAI multi-agent underwriting',
    body: 'Framework-free orchestration on the MCP SDK: an orchestrator splits one loan into 19 verification tasks on a transactional SQLite task board; workers claim tasks atomically, cite policy sections from RAG, and run under per-tool OAuth 2.1 scopes. Every state change is an audited row.',
    repo: 'dobbyai-multi-agent', visibility: 'public',
  },
  {
    n: '25', unit: 'tools behind one endpoint',
    title: 'MCP Hub gateway',
    body: 'A gateway with a MongoDB registry and Redis cache that namespaces downstream MCP servers, health-gates them, and rewrites widget URIs so ChatGPT and Claude app widgets never drift.',
    visibility: 'private',
  },
  {
    n: '1', unit: 'React widget, two hosts',
    title: 'Tic-tac-toe MCP App',
    body: 'One React 18 codebase that runs in both ChatGPT (Apps SDK) and Claude (MCP Apps) through a hand-written host bridge. The server owns the board, so nobody can cheat.',
    repo: 'mcp-tictactoe', visibility: 'public',
  },
  {
    n: '3', unit: 'API formats translated',
    title: 'DobbyAI LLM routing proxy',
    body: 'Lets Anthropic-format clients such as Claude Code drive OpenAI, Gemini or local models: full tool-call and SSE translation, alias routing, and a two-stage vision pipeline.',
    repo: 'dobbyai-proxy-extensions', visibility: 'public',
  },
  {
    n: '0', unit: 'tools that move money',
    title: 'Read-only banking MCP App',
    body: 'A Plaid connector that reads and advises but never executes: owner-gated Keycloak auth, encrypted tokens at rest, and sensitive data kept out of the model context. Shown as architecture only.',
    visibility: 'private',
  },
  {
    n: 'OAuth 2.1', unit: 'PKCE + client credentials',
    title: 'DobbyAI Agentic',
    body: 'A from-scratch coding agent: agentic tool loop, secure MCP server and client, three-tier identity and persistent-memory MCP, published as a teaching artifact.',
    repo: 'dobbyai-agentic', visibility: 'public',
  },
  {
    n: '0', unit: 'errors, 3 axioms',
    title: 'mathlibslop',
    body: 'A formal archive for AI-generated Lean 4 proofs: entries are accepted only if they build cleanly and use nothing beyond Lean’s standard axioms, with sha256-stamped certificates.',
    repo: 'mathlibslop', visibility: 'public',
  },
  {
    n: '2', unit: 'GPU platforms on-prem',
    title: 'Private AI lab',
    body: 'Open-weight models served with vLLM and llama.cpp on an NVIDIA Blackwell box and dual RTX 3090s, powering the proxy, agents and MCP apps with no cloud dependency.',
    visibility: 'on-prem',
  },
]

export const ghBase = GH

export const timeline = [
  ['Wells Fargo', 'AI platforms, Fargo virtual assistant (contract, 2026)'],
  ['Palomares Software', 'Agentic AI, MCP and private AI (2024 to present)'],
  ['Consensus Cloud Solutions', 'Deep learning for healthcare fax digitization'],
  ['Uniphore', 'Principal engineer, conversational AI platform'],
  ['Oracle', 'Nearly ten years of enterprise engineering'],
  ['Sun Microsystems', 'Where it started'],
]

export const approachOurs = [
  ['Directly fine-tuned models', 'Open-source LLMs customized on your own datasets, including healthcare records, fax documents and enterprise data.'],
  ['Human feedback (RLHF)', 'Human expertise in training aligns outputs with real-world expectations and regulatory compliance.'],
  ['Autonomous AI agents', 'Agents that manage multi-step workflows from data collection and decision-making to task completion.'],
  ['Continual learning', 'Systems that improve from new data and user interactions without downtime for retraining.'],
  ['Cost-efficient LLMs', 'Efficient, high-performance models that deliver strong results at a fraction of the cost.'],
]

export const approachEdge = [
  ['Speed & reliability', 'Fast, accurate responses from models tuned on your data, with fewer external dependencies.'],
  ['Continuous improvement', 'Systems that learn and adapt in production.'],
  ['Accessible innovation', 'High-end AI performance for budget-conscious teams.'],
  ['Compliance first', 'Designed for regulated environments: HIPAA, GDPR and identity management with platforms like Keycloak.'],
]

// Agent-loop scripts for the Live Agent Console. Each step is a line in the transcript.
// kind: plan | call | meta | obs | act | done
export const consoleRuns = [
  {
    label: 'propose-not-execute · banking',
    steps: [
      { kind: 'plan', text: 'User: “move $500 from checking to my credit card.”' },
      { kind: 'plan', text: 'Plan: read balances, propose a transfer, let the human confirm in their bank app.' },
      { kind: 'call', text: 'list_accounts()', tool: 'my-bank' },
      { kind: 'obs', text: 'checking $4,210.55 · card balance $512.00' },
      { kind: 'call', text: 'bank_handoff({ amount: 500, to: "card" })', tool: 'my-bank' },
      { kind: 'meta', text: '_meta.ui carries a deep-link; the model never sees a transfer credential' },
      { kind: 'act', text: 'Returns a confirm-in-app card. The agent advises — the bank moves the money.' },
      { kind: 'done', text: '0 tools in this server can execute a payment. By design.' },
    ],
  },
  {
    label: '19-agent underwriting',
    steps: [
      { kind: 'plan', text: 'Orchestrator: split one loan file into 19 verification tasks.' },
      { kind: 'call', text: 'claim_task()  — BEGIN IMMEDIATE', tool: 'task-board' },
      { kind: 'obs', text: 'worker-3 claimed task#07 “verify income” atomically' },
      { kind: 'call', text: 'rag_lookup("income documentation policy")', tool: 'kb' },
      { kind: 'obs', text: '§4.2.1 — two most recent paystubs OR a W-2 …' },
      { kind: 'meta', text: 'OAuth 2.1 scope check: worker-3 may read:kb, not write:decision' },
      { kind: 'act', text: 'decision cites §4.2.1; writes an audited task_events row' },
      { kind: 'done', text: 'Every state change is a row you can replay. Nothing is a black box.' },
    ],
  },
  {
    label: 'raw JSON-RPC 2.0 wire',
    steps: [
      { kind: 'plan', text: 'MCP is JSON-RPC 2.0. Here is the actual handshake.' },
      { kind: 'call', text: '→ {"jsonrpc":"2.0","id":1,"method":"initialize", …}', tool: 'stdio' },
      { kind: 'obs', text: '← {"result":{"protocolVersion":"2025-06-18","capabilities":{…}}}' },
      { kind: 'call', text: '→ {"method":"tools/call","params":{"name":"add","arguments":{"a":2,"b":3}}}', tool: 'stdio' },
      { kind: 'obs', text: '← {"result":{"content":[{"type":"text","text":"5"}]}}' },
      { kind: 'meta', text: 'bad params → error -32602. The contract is explicit, so failures are data.' },
      { kind: 'done', text: 'We build on the wire, not just the SDK.' },
    ],
  },
  {
    label: 'LLM gateway routing',
    steps: [
      { kind: 'plan', text: 'Client speaks Anthropic format; the target model is OpenAI.' },
      { kind: 'call', text: 'route(alias: "fast") → gpt-class model', tool: 'gateway' },
      { kind: 'obs', text: 'translate tools[] + messages → OpenAI schema' },
      { kind: 'call', text: 'stream SSE back; tool_calls → Anthropic tool_use', tool: 'gateway' },
      { kind: 'meta', text: 'image part? two-stage vision: VL model describes, coder model acts' },
      { kind: 'act', text: 'the client never knows it wasn’t talking to Anthropic' },
      { kind: 'done', text: '3 provider formats, one wire — with guardrails and cost control.' },
    ],
  },
  {
    label: 'mathlibslop · proof gate',
    steps: [
      { kind: 'plan', text: 'An AI submitted a Lean 4 proof of a lemma. Trust nothing.' },
      { kind: 'call', text: 'lake build entry.lean', tool: 'lean' },
      { kind: 'obs', text: 'Build succeeded — 0 errors, 0 sorry' },
      { kind: 'call', text: '#print axioms theorem', tool: 'lean' },
      { kind: 'obs', text: 'depends on: propext, Classical.choice, Quot.sound' },
      { kind: 'meta', text: 'only Lean’s 3 standard axioms → accept. Extra axiom or sorry → reject.' },
      { kind: 'act', text: 'sha256-stamp a certificate; archive the entry' },
      { kind: 'done', text: 'Correctness is machine-checked, not vibes.' },
    ],
  },
  {
    label: 'dual-host MCP widget',
    steps: [
      { kind: 'plan', text: 'One React widget must render in BOTH ChatGPT and Claude.' },
      { kind: 'call', text: 'tools/call → structuredContent + _meta', tool: 'mcp' },
      { kind: 'meta', text: 'ChatGPT: openai/outputTemplate → skybridge iframe, window.openai' },
      { kind: 'meta', text: 'Claude: ui.resourceUri, text/html;profile=mcp-app, JSON-RPC/postMessage' },
      { kind: 'obs', text: 'same board state, two different host contracts' },
      { kind: 'act', text: 'a host bridge normalizes both; the server owns the truth' },
      { kind: 'done', text: 'Write the widget once, render it in both hosts.' },
    ],
  },
  {
    label: 'healthcare document AI',
    steps: [
      { kind: 'plan', text: 'An inbound fax: a patient referral. Extract structured fields.' },
      { kind: 'call', text: 'ocr(page) + handwriting recognition', tool: 'doc-ai' },
      { kind: 'obs', text: 'patient, DOB, referring provider, ICD-10, requested study' },
      { kind: 'call', text: 'validate against the records database', tool: 'doc-ai' },
      { kind: 'meta', text: 'PHI is redacted before anything can leave the network' },
      { kind: 'act', text: 'write a structured record; low-confidence fields go to a human' },
      { kind: 'done', text: 'Runs on-prem — no PHI to the cloud.' },
    ],
  },
]
