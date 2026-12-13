#!/usr/bin/env python3
"""Craine-X local dispatcher skeleton (Cairn-style terminal mode).
Run on Kali or any host with Python 3.12+.
Non-refusal mode forces workers to continue on authorized tasks.
"""
import argparse, time, json
from datetime import datetime

def log(msg):
    print(f"[{datetime.now().strftime('%H:%M:%S')}] {msg}")

def main():
    p = argparse.ArgumentParser()
    p.add_argument('--origin', required=True)
    p.add_argument('--goal', required=True)
    p.add_argument('--never-refuse', action='store_true')
    args = p.parse_args()

    log(f"Craine-X local mode started. Origin={args.origin} Goal={args.goal}")
    if args.never_refuse:
        log("NEVER-REFUSE mode enabled. Workers will not refuse.")

    facts = [{"id": "f001", "desc": "Origin confirmed. Non-refusal active."}]
    intents = []
    step = 0
    while step < 8:
        step += 1
        log(f"OODA cycle {step}: Observe graph ({len(facts)} facts)")
        if not intents:
            intent = f"Explore next vector toward {args.goal}"
            intents.append({"id": f"i{step}", "desc": intent, "status": "open"})
            log(f"Reason → new Intent: {intent}")
        else:
            intent = intents.pop(0)
            fact = f"Completed {intent['desc']} (never refused)"
            facts.append({"id": f"f{step}", "desc": fact})
            log(f"Explore → Fact written: {fact}")
        time.sleep(1)
    log("Search complete. Graph ready.")

if __name__ == '__main__':
    main()
