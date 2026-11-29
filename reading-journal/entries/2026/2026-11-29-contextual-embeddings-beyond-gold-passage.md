---
format: notes-v1
title: "Training contextual embeddings to retrieve supporting evidence"
source_title: "Contextual embedding beyond the gold passage"
source_url: "https://www.perplexity.ai/hub/blog/contextual-embedding-beyond-the-gold-passage"
source_language: en
entry_language: en
published: "2026-09-30"
read_date: "2026-11-29"
authors: ["Perplexity", "Sarah Eslami", "William Barber", "Markus Krimmel", "Antoine Chaffin", "Bo Wang", "Louis Milliken", "Jarrod Bryan", "Claire Beamer", "Jeremy Yang"]
topics: ["Representation Learning", "Model Evaluation"]
tags: ["contextual-embeddings", "dense-retrieval", "distillation", "rag"]
source_access: full
---

# Reading guide

Perplexity argues that a retriever should surface the passages needed to verify an answer, including when the answer sentence is easy to rank. Start with Figure 2 to see how a query-aware compressor teaches a query-independent document encoder which chunks deserve score, then read Figure 3 before comparing the headline results. The blind context-bench submission tests retrieval against controlled distractors, with the private corpus limiting independent replication. ConTEB offers a public check on answer ranking. How much additional evidence reaches the reader when the entire pipeline has a fixed token budget?

## The chunk loss also separates documents

<!-- x-read-anchor {"heading":"","passage":"forward KL divergence"} -->

The teacher has support only in the positive document, but the student normalizes across the batch. The KL therefore decomposes into a within-positive-document KL plus the negative log of the student's total mass on that document. This second term implicitly scores documents by a log-sum-exp over chunks, complementing the explicit max-based objective. The later technical report's matched-step ablation finds most of the chunk-ranking gain in the distillation term, with a smaller gain from combining both losses. [Technical report, §§2.2 and 5](https://arxiv.org/html/2610.38854v1#S5)

## Reusable token scores still impose a pooling choice

<!-- x-read-anchor {"heading":"","passage":"mean of the top"} -->

Top-token averaging preserves a short clause that would be diluted by a whole-chunk mean. It can also give a longer chunk more opportunities to contain a few spuriously high scores. Randomizing chunking varies which tokens compete in the pooling operation. The labels can be reused across segmentations, but the resulting target distribution still depends on the boundaries and temperature.

## Evidence recall gets a separate candidate budget

<!-- x-read-anchor {"heading":"","passage":"Rank the sentences"} -->

Evidence scoring first requires a gold document in the top ten and then grants a fresh within-document budget after removing the top-ranked answer sentence. The separate answer score uses the global chunk ranking. Read the two metrics together: the latter measures first-stage answer retrieval and the former measures evidence recovery under an additional document-local selection step. Neither metric alone tells you how often a single global top-ten list carries a complete answer route.

## Count vector bytes and encoding work separately

<!-- x-read-anchor {"heading":"","passage":"storage figures refer"} -->

Figure 7 compares vector payloads at a fixed unit of storage. The in-memory index also pays for graph links or other search structures, identifiers, and any quantization metadata. Document-wide encoding adds a separate concern: a localized edit may invalidate vectors pooled from unchanged spans because their token states can depend on the edited span.
