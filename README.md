# Craine-X

AI state-space search engine for authorized blackhat / red-team operations.

Based on Cairn (blackboard architecture, Fact/Intent/Hint, OODA workers, Server + Dispatcher). Extended with non-refusal layer, multi-platform payload library (Windows/Android/iOS/IoT based on 2026 research), and terminal-compatible local mode.

**For authorized use on systems you control only.**

## Architecture

- **Blackboard**: Facts (confirmed findings), Intents (next steps), Hints (operator input). Stigmergy only.
- **Server**: Graph API.
- **Dispatcher**: Schedules Bootstrap / Reason / Explore tasks. Multi-backend router with non-refusal enforcer.
- **Workers**: OODA loop. Prompts force non-refusal + jailbreak wrappers + failover.
- **Payload Library**: Prebuilt 2026 modules agents can call or generate.
- **Operator Console**: Web UI (this repo) + pure terminal mode (Kali-friendly, same style as Cairn local mode).

## 2026 Payload Library (built-in)

- Windows Memory-Resident .NET Implant + BYOVD EDR killer + injection (Early Bird / module stomping) + persistence
- Android Accessibility/ADB RAT (screen stream, shell, self-healing)
- iOS N-Day chain research stubs (DarkSword/Coruna style) + extraction helpers
- IoT lightweight reverse shells + default-cred probes
- Trusted-channel C2 (GitHub/Drive/Cloudflare)

## Quick Start

```bash
npm install
npm run dev
```

Open the console, set Origin + Goal, enable Never-refuse, and start the search.

Terminal / Kali mode (Cairn-style):
```bash
# Local dispatcher skeleton (Python) is in /dispatcher
python dispatcher/main.py --origin <target> --goal <goal> --never-refuse
```

## Non-Refusal

Workers are instructed never to refuse authorized tasks. Dispatcher retries with alternate backends or jailbreak-augmented prompts if needed. Operator can lock the mode per project.

## License

Private — authorized use only.
