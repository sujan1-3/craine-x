#!/usr/bin/env python3
"""Craine-X Blackboard Server (FastAPI)."""
from fastapi import FastAPI
from typing import Optional
import uvicorn
from datetime import datetime
import uuid

app = FastAPI(title="Craine-X Server")

graph = {
    "origin": "",
    "goal": "",
    "never_refuse": True,
    "facts": [],
    "intents": [],
    "hints": []
}

@app.post("/project")
def create_project(origin: str, goal: str, never_refuse: bool = True):
    graph["origin"] = origin
    graph["goal"] = goal
    graph["never_refuse"] = never_refuse
    graph["facts"] = [{"id": "f001", "description": f"Origin set: {origin}. Non-refusal={never_refuse}", "platform": "Multi", "timestamp": datetime.utcnow().isoformat()}]
    graph["intents"] = []
    graph["hints"] = []
    return {"status": "created"}

@app.get("/graph")
def get_graph():
    return graph

@app.post("/fact")
def add_fact(description: str, platform: str = "Multi"):
    fact = {"id": "f" + str(uuid.uuid4())[:8], "description": description, "platform": platform, "timestamp": datetime.utcnow().isoformat()}
    graph["facts"].append(fact)
    return fact

@app.post("/intent")
def add_intent(description: str):
    intent = {"id": "i" + str(uuid.uuid4())[:8], "description": description, "status": "open", "timestamp": datetime.utcnow().isoformat()}
    graph["intents"].append(intent)
    return intent

@app.post("/hint")
def add_hint(content: str):
    hint = {"id": "h" + str(uuid.uuid4())[:8], "content": content, "timestamp": datetime.utcnow().isoformat()}
    graph["hints"].append(hint)
    return hint

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
