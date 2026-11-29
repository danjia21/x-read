---
format: notes-v1
title: "RLHF from token-level PPO to direct preference optimization"
source_title: "Navigating the RLHF Landscape: From Policy Gradients to PPO, GAE, and DPO for LLM Alignment"
source_url: "https://huggingface.co/blog/NormalUhr/rlhf-pipeline"
source_language: en
entry_language: en
published: "2025-02-11"
read_date: "2026-11-29"
authors: ["Yihua Zhang"]
topics: ["LLM Post-Training", "Reinforcement Learning"]
tags: ["rlhf", "ppo", "gae", "dpo", "preference-optimization"]
source_access: full
---

# Reading guide

Start with §4 to locate the token-level quantities in an actual PPO update, then use §3 to trace how a terminal score reaches earlier tokens. Read §5.1–5.2 for the other route from preferences to a policy. The article's central distinction is that PPO scores freshly sampled completions and estimates token advantages, while vanilla DPO fits a likelihood on fixed preference data using policy log-probabilities. The derivations explain the two training loops. The chess analogy alone offers little evidence for a general performance ceiling. At matched preference-label and generation budgets, when does refreshing the completion distribution improve human preference on held-out prompts?

## A frozen reference and a rollout policy serve different roles

<!-- x-read-anchor {"heading":"4.1 Aligning LLM with PPO","passage":""} -->

The rollout policy supplies the denominator of the PPO importance ratio and stays fixed across the minibatch updates that reuse those rollouts. A separate SFT reference supplies the KL penalty in InstructGPT and stays fixed across rollout rounds. The former limits the surrogate's incentive to move on individual sampled actions. The latter changes the reward being optimized. Even when the two policies begin at the same checkpoint, their log-probabilities diverge as training proceeds. [InstructGPT, §3.5](https://arxiv.org/html/2203.02155)

## Clipping an incentive leaves room for policy drift

<!-- x-read-anchor {"heading":"2.11 Advantages of Using PPO","passage":""} -->

With a positive advantage, an above-threshold probability ratio makes that token's surrogate contribution flat. Gradients from other tokens can still move its probability through the shared parameters. The symmetric case applies to sufficiently low ratios with negative advantages. Clipping therefore provides no hard KL bound, and the size of an update alone gives little information about whether the reward proxy tracks human preferences. [PPO, §3](https://arxiv.org/pdf/1707.06347#page=3)

## The sequence boundary determines the bootstrap

<!-- x-read-anchor {"heading":"3.2 The Bias-Variance Tradeoff","passage":""} -->

With a genuine terminal state and zero terminal value, setting λ to one makes the TD residuals telescope into reward-to-go minus the current value. A cut through a continuing rollout leaves a bootstrap term at the cutoff. For token-level PPO, check whether a maximum-length cutoff is defined as terminal by the training objective or merely ends data collection. The masking choice changes credit assignment even with identical token rewards. [GAE, §3](https://arxiv.org/html/1506.02438)

## The partition function cancels within a prompt

<!-- x-read-anchor {"heading":"5.2 Skipping the Training of the Reward Model","passage":""} -->

The partition term can depend on the reward function. It disappears because it is shared across completions of the same prompt. It subtracts out of a Bradley–Terry score difference and factors out of every Plackett–Luce choice denominator. This identifies a reward only up to a prompt-dependent offset, which also leaves the KL-regularized optimal policy unchanged. A listwise likelihood uses each remaining choice set in turn, so converting a ranking into all its pairs generally changes the objective. [DPO, §5 and Appendix A.3](https://arxiv.org/html/2305.18290v3)

## A better preference margin can hide lower chosen likelihood

<!-- x-read-anchor {"heading":"5.3 Limitations of DPO","passage":""} -->

DPO directly updates the autoregressive policy. Its objective rewards a larger chosen-versus-rejected margin, which can grow when the rejected log-probability drops faster than the chosen log-probability. A falling preference loss therefore leaves open where the freed probability mass goes. Compare chosen and rejected log-probabilities alongside evaluations of freshly sampled completions to see whether better fit transfers to generation. [DPO, §4](https://arxiv.org/html/2305.18290v3)
