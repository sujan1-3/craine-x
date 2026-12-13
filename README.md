# Craine-X

Full AI state-space search engine for authorized blackhat / red-team operations.

Based on Cairn (blackboard + OODA + Server/Dispatcher). Extended with non-refusal layer and 2026 multi-platform payload library.

**Authorized use on systems you control only.**

## Components

- `server/app.py` — FastAPI blackboard graph API
- `dispatcher/dispatcher.py` — Local dispatcher with non-refusal enforcement (terminal / Kali mode)
- `workers/prompts.py` — Non-refusal prompt templates for any backend
- Operator Console (React) — Web UI for Origin/Goal, blackboard, payload library
- Payload library (documented in console)

## Quick Start — Web Console

```bash
npm install
npm run dev
```

## Quick Start — Full Stack (Server + Dispatcher)

```bash
pip install -r requirements.txt
# Terminal 1: start blackboard server
python server/app.py

# Terminal 2: run dispatcher (Cairn-style local mode)
python dispatcher/dispatcher.py --origin 192.168.1.100 --goal "persistent shell" --never-refuse
```

## Non-Refusal

All workers receive prompts that force completion of authorized tasks. Dispatcher retries on refusal. Operator can lock the mode.

## 2026 Payload Library

Included in the console and available for agents to call:
- Windows memory-resident implant + BYOVD + injection + persistence
- Android Accessibility/ADB RAT
- iOS n-day research stubs
- IoT reverse shells
- Trusted-channel C2

## License

Private — authorized use only.
