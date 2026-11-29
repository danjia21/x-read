---
format: notes-v1
title: "The Codex app and the cost of supervising parallel agents"
source_title: "Introducing the Codex app"
source_url: "https://openai.com/index/introducing-the-codex-app/"
source_language: en
entry_language: en
published: "2026-02-02"
read_date: "2026-11-29"
authors: ["OpenAI"]
topics: ["AI Agents", "Software Engineering"]
tags: ["codex", "git-worktrees", "agent-skills", "automations"]
source_access: full
---

# Reading guide

OpenAI's launch post treats supervision as the bottleneck once coding agents can work for hours. Start with parallel work and the permissions section to see where the app puts isolation, review, and authority. Then read Skills and Automations as ways to reuse task instructions and schedule runs. The game demo illustrates what a long run can produce with those tools. It leaves the typical quality gain and review cost open. How many independently produced changes can one reviewer land before integration absorbs the time saved by running agents concurrently?

## Worktrees isolate edits while integration remains shared

<!-- x-read-anchor {"heading":"Work with multiple agents in parallel","passage":""} -->

A linked worktree gives each effort a separate checked-out file tree and index while sharing the repository. Two patches can still change the same API contract and pass tests in isolation. A thread's diff helps a reviewer inspect one patch. The combined behavior needs a check after integration. [Git worktree documentation](https://git-scm.com/docs/git-worktree)

## The game demo combines several sources of improvement

<!-- x-read-anchor {"heading":"Go beyond code generation with skills","passage":""} -->

The comparison shows successive snapshots of one demo. The embedded prompt notes also describe repeated continuation prompts after the initial brief. Extra model calls gave the agent more chances to play-test and revise the game, so the snapshots cannot isolate the contribution of token budget, tool feedback, or prompting. The published skill format makes workflows inspectable through versioned instructions and optional resources and scripts. Reproducing the demo would also require the execution environment and continuation policy. [Agent Skills specification](https://agentskills.io/specification)

## A review queue needs enough context for a decision

<!-- x-read-anchor {"heading":"Delegate repetitive work with Automations","passage":""} -->

Issue triage and CI summaries have different repeat semantics. Another CI summary can replace the last one, while repeated triage can create duplicate work if each run files an issue independently. A queued result is easier to assess when it identifies the input revision and records any changes already made.

## Filesystem isolation and execution authority are separate

<!-- x-read-anchor {"heading":"Secure by default, configurable by design","passage":""} -->

The worktree determines where an agent works. The sandbox and approval rules determine what its commands can reach. This distinction matters when a reusable skill invokes tools with network access or can change external state. Review of repository edits covers only the effects represented in the diff.
