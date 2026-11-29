---
format: notes-v1
title: "AgentMemory and the evidence for persistent coding-agent recall"
source_title: "agentmemory"
source_url: "https://github.com/rohitg00/agentmemory"
source_language: en
entry_language: en
published: unknown
read_date: "2026-11-29"
authors: []
topics: ["AI Agents", "Software Engineering", "Model Evaluation"]
tags: ["agent-memory", "information-retrieval", "bm25", "longmemeval"]
source_access: full
---

# Reading guide

AgentMemory proposes one inspectable history for coding agents that otherwise keep separate sessions. Start with Architecture and Memory Pipeline to see how hooks populate the store, then read Search to see how available indexes and a context budget determine what a later model can use. The benchmark report provides reproducible evidence for keyword retrieval from supplied sessions. Cross-agent capture, consolidation and answer quality need their own measurements. On a repeat coding task after several weeks of ordinary use, how often does recall change an agent’s decision for the better?

## Capture coverage varies by host

<!-- x-read-anchor {"heading":"What Gets Captured","passage":""} -->

A common MCP interface lets two agents query the same store even when their host hooks supply different evidence. A missing test result or a decision recorded only in a final reply may therefore reflect capture coverage. Compare which events each integration receives before attributing a failed recall to the ranker. Durable ingestion and event-ID deduplication can recover a captured event after interruption, within the documented retention limits, but cannot supply an event the host never emitted.

## Rank fusion changes which evidence fits

<!-- x-read-anchor {"heading":"Search","passage":""} -->

Reciprocal rank fusion uses position to combine BM25, vector and graph results, avoiding score-scale calibration across those streams. The session cap can improve coverage of questions spanning several sessions. It can also remove supporting details when a single long debugging session contains most of the evidence. Evaluate the actual recall route and the context delivered to the model, since keyless recall and graph-enabled smart search can produce different rankings even against the same store.

## A remembered decision needs a version

<!-- x-read-anchor {"heading":"Key Capabilities","passage":""} -->

Removing superseded entries from recall while retaining their version chain supports two common coding questions with different time horizons. An agent working on a change needs the current decision, while a maintainer investigating a regression may need the older decision and its sources. The version chain makes the second question inspectable. The quality of the first answer still depends on identifying when a new observation actually supersedes a prior decision rather than describing a different branch or project.

## Count complete evidence at the session level

<!-- x-read-anchor {"heading":"Benchmarks","passage":""} -->

The project’s October evaluation scores five distinct sessions per query. BM25 retrieved every gold session for 398 of 470 answerable LongMemEval-S questions, compared with 339 for the lexical baseline. BM25’s 452 any-hit successes include 54 queries with only partial evidence. The 15-task coding regression fixture instead favored the simpler baseline, and the component test bypassed hooks, compression and answer generation. A follow-up should replay the same histories through each ingestion path, hold the reader and context budget fixed, then measure answer quality and abstention alongside source recall. [Evaluation protocol and receipts](https://github.com/rohitg00/agentmemory/blob/main/docs/benchmarks/2026-10-28-retrieval-evaluation.md)
