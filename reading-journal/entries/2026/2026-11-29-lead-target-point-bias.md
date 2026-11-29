---
format: notes-v1
title: "When a CARLA waypoint doubles as a steering cue"
source_title: "No More Shortcuts: Closed-Loop Driving Without Target Point Bias"
source_url: "https://kesai.eu/blog/2026-06-26-lead/"
source_language: en
entry_language: en
published: "2026-06-26"
read_date: "2026-11-29"
authors: []
topics: ["Autonomous Driving", "Model Evaluation"]
tags: ["carla", "imitation-learning", "shortcut-learning", "distribution-shift"]
source_access: full
---

# Reading guide

A precise lane-center waypoint can make an imitation policy look more perceptually competent than it is. Start with the waypoint intervention in Figure 2, then read Figure 3 alongside the ablations in LEAD §3.3 to distinguish where the route cue enters the network from how much route context it carries. The route-deviation result and the paired Fail2Drive cases then expose two different gaps: recovery from states visited by the learner and transfer to unfamiliar scenes. The ablations support a CARLA performance gain, while the videos illustrate possible causes of individual failures. What recovery rate would the policy achieve from controlled off-center poses when route intent stays fixed and waypoint precision varies?

## A richer route cue can reduce fixation on one coordinate
<!-- x-read-anchor {"heading":"Undoing Shortcut Learning","passage":""} -->

A single point can be precise about where to go and ambiguous about how to get there. Three ordered points give the decoder evidence of a lane transition before the active goal advances. LEAD first compares late GRU conditioning with token conditioning using one point. Its next ablation changes point count and the switching threshold together, so that result supports the combined change. The waypoint intervention demonstrates local sensitivity to one input, while these ablations measure the downstream effect on driving. [LEAD §3.3](https://arxiv.org/html/2512.20563v2#S3.SS3)

## Goal perturbation and vehicle displacement test different things
<!-- x-read-anchor {"heading":"","passage":"Figure 4. Infractions per 100"} -->

Dragging a waypoint holds the scene fixed and changes the navigation input. An off-center start with the intended route held fixed changes the policy’s observations and tests recovery from its own state distribution. The higher deviation count is consistent with losing the old model’s tendency to pull back toward the route. A matched closed-loop test could vary initial pose and waypoint noise independently and measure both lane reacquisition and the infractions incurred during it. [LEAD §3.4](https://arxiv.org/html/2512.20563v2#S3.SS4)

## Route scores and perception errors can diverge
<!-- x-read-anchor {"heading":"Testing the generalization boundaries","passage":""} -->

Fail2Drive fixes the road geometry, spawn points, and traffic goals within each pair, making the performance gap interpretable for the chosen scenario changes. The blog’s missed-obstacle example exposes a separate measurement problem. An auxiliary head reports what its readout can decode from shared features. Establishing what the planner actually used would require an intervention, such as matched rollouts with and without the obstacle at a location where it should change the trajectory. [Fail2Drive §3.1](https://arxiv.org/html/2604.08535#S3.SS1)
