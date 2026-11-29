---
format: notes-v1
title: "AI Infra 面试中的性能估算与验证"
source_title: "4 岗抢 1 人：中美 AI infra 面试神同步"
source_url: "https://mp.weixin.qq.com/s/0M_6Xw_5oZw4lPdE_N44Eg"
source_language: zh
entry_language: zh
published: "2026-10-21"
read_date: "2026-11-29"
authors: ["AGI架构师"]
topics: ["AI Infrastructure", "Technical Interviews", "Distributed Systems"]
tags: ["llm-serving", "performance-modeling", "technical-interviews"]
source_access: partial
access_note: "已读完整可提取正文。原文表 1–5 以图片嵌入，提取结果仅含图片链接，表内文字未核读。"
---

# Reading guide

建议先读中美对比，再回看 Anthropic 的出题复盘和国内项目追问。文章把有状态系统构建题、算子题和项目题归到同一项能力：用资源预算解释性能，再设计能证伪解释的测试。DeepSeek 的部署报告和 Anthropic 的复盘各自给出了可追溯的工程案例。招聘平台统计与候选人面经的采样边界更窄，适合用来形成假设。若只有一轮面试，怎样设计一道题，让背过吞吐公式的人和能预测瓶颈迁移的人给出可区分的答案？

## 面试形式改变了可观察的能力

<!-- x-read-anchor {"heading":"面试流程：60–90 分钟造系统，加一轮推理算术","passage":""} -->

限时加速器题测到的是候选人在固定指令集和预算下找到高性能实现的能力。模型成绩变化说明该题的区分度会随工具变化，复盘能支持这一项判断。若要测工作中的归因能力，可以给出两条同样能提速的解释，请候选人先预测访存计数和周期数，再给出区分它们的最小实验。[Anthropic 出题复盘](https://www.anthropic.com/research/AI-resistant-technical-evaluations)

## 供需比的口径决定它能说明什么

<!-- x-read-anchor {"heading":"紧缺从“会调模型”转到“会跑模型”","passage":""} -->

0.26 的倒数约为 3.85。把这个结果解释成岗位数与候选人数之比，需要确认平台如何计数求职者、职位和重复发布。报道同时给出的 AI 总体供需比与 HPC 分项来自不同时间窗，适合当作两条平台观察。要检验人才向 infra 倾斜的判断，可以要求同平台、同时间窗、同岗位分类下的连续数据。

## 从 KV 容量走到端到端吞吐

<!-- x-read-anchor {"heading":"中美对比：外壳两套，题根一套","passage":""} -->

MLA 的容量应按实际缓存维度核算。V3 的 BF16 估算使用每层 512 维压缩 latent 与 64 维位置键，共 61 层，得到 70,272 字节/token。这个量先约束在途序列数，再通过每步可批处理的 token 数影响专家利用率。要判断大规模 EP 的收益，还要计入跨节点 dispatch/combine 的流量与路由偏斜，以及最慢专家造成的步长。[DeepSeek-V3 技术报告](https://arxiv.org/html/2412.19437v2)

## 分离 prefill 和 decode 以后测达标请求率

<!-- x-read-anchor {"heading":"2025→2026 的六个变化","passage":""} -->

单卡 roofline 的转折点取决于有效算力、带宽和每步数据复用。把容量预算扩展到服务层时，多一次 KV 交接就多占一段关键路径。合并部署与 PD 分离部署的对照应使用同一长度分布和到达过程，在同一 TTFT、TPOT 目标下比较单位 GPU 的达标请求率，同时记录 KV 传输时间和排队延迟。[DistServe](https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin)
