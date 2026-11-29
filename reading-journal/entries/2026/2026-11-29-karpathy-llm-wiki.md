---
format: notes-v1
title: "Karpathy’s LLM Wiki as maintained synthesis"
source_title: "LLM Wiki"
source_url: "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f"
source_language: en
entry_language: en
published: "2026-04-04"
read_date: "2026-11-29"
authors: ["Andrej Karpathy"]
topics: ["AI Agents", "Large Language Models"]
tags: ["llm-wiki", "knowledge-bases", "provenance", "retrieval"]
source_access: full
---

# Reading guide

Karpathy proposes persisting cross-source synthesis in Markdown and updating it as evidence arrives. Start with “Architecture” for the boundary between evidence, generated pages, and the rules for editing them. Then read “Operations” to see what happens when a new source affects several pages or when a saved answer becomes part of the wiki. The gist describes a personal workflow. Its claims about scale and low maintenance cost come from experience, and it reports no comparative evaluation. On a corpus with frequent corrections, how much repeat-query work would the wiki need to save to pay for keeping its conclusions current?

## Treat generated pages as derived state

<!-- x-read-anchor {"heading":"Architecture","passage":""} -->

A wiki page can behave like a materialized view over evidence, but an LLM update is approximate and may be hard to reproduce. Give consequential claims references to the specific source passages and versions that support them. A page-level bibliography can be enough to discover related reading, but it makes it difficult to determine which statements need revision after a source is corrected.

## Track evidence when saving an answer

<!-- x-read-anchor {"heading":"Operations","passage":""} -->

Saving a query result introduces a feedback path. Two later summaries may appear to corroborate one another even if both descend from the same saved answer. Preserve links from each synthesized claim to its underlying sources and mark inferences as such. During linting, file existence and link resolution can be checked mechanically. Whether the cited passage supports the claim calls for a separate check.

## Measure the cost of staying current

<!-- x-read-anchor {"heading":"Why this works","passage":""} -->

Batch edits reduce the human effort of touching many pages, while review and propagation still consume time and model calls. A useful comparison would replay source additions and corrections in order, then ask the same recurring and novel questions of a maintained wiki and a system retrieving from raw documents. Track answer quality, stale-claim rate, and total maintenance and query cost. Use the same generation model and give both systems the same source versions at each checkpoint.
