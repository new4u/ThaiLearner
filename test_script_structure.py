import json

with open('cues_dump.json', 'r', encoding='utf-8') as f:
    cues = json.load(f)

print(f"Loaded {len(cues)} cues.")
