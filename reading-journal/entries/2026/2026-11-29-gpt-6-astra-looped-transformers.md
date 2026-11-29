---
format: notes-v1
title: "循环深度、推理预算与 Astra 的思维链监控"
source_title: "万字详解GPT-6 Astra，Sebastian Raschka带你读懂循环Transformer与隐藏的思维链"
source_url: "https://mp.weixin.qq.com/s/yGW1TTsDs2XXjbSGk25Hlw"
source_language: zh
entry_language: zh
published: "2026-09-14"
read_date: "2026-11-29"
authors: ["Sebastian Raschka"]
topics: ["Large Language Models", "AI Safety", "Model Evaluation"]
tags: ["recurrent-depth", "looped-transformers", "chain-of-thought", "monitorability"]
source_access: full
---

# Reading guide

先读 §2.2 和 §2.4–2.5，区分权重复用节省的存储、每个 token 的实际计算，以及路由带来的训练数据预算变化。再读 §5.2 和 §6.3–6.4。Raschka 认为更短的思维链可能反映更少的试错与回溯。系统卡支持 Astra 的文本轨迹更难监控，SMELT 支持特定预算下循环架构的效率收益，两组证据之间仍缺乏可识别的因果联系。在同一批任务上，如果对齐正确率、推理 FLOPs 和后训练配方，共享权重的循环深度会怎样改变监控器能从轨迹中读出的信息？

## 权重、激活与 KV 缓存按不同的单位计费

<!-- x-read-anchor {"heading":"2.2 循环的成本","passage":""} -->

比较部署成本时，按独立块数估计权重驻留，按展开后的注意力调用数及各调用实际缓存的序列长度估计 KV 驻留。即便投影矩阵相同，各轮输入仍依赖前一轮的状态，直接跨轮复用 KV 会改变注意力可读的信息。训练还要考虑展开图上的激活保存或重算，所以优化器状态的节省无法直接转化成相同比例的峰值显存下降。

## 路由让每个深度看到不同的前缀

<!-- x-read-anchor {"heading":"2.4 用路由决定循环次数","passage":""} -->

MoR 只缓存到达相应深度的 token 时，路由既决定当前位置的计算量，也决定后续位置在该深度能访问哪些历史位置。论文另有复用第一轮 KV 的变体，适合对照缓存策略的影响。读图 11 时应同时记录实际训练 token 数，因为等 FLOPs 曲线包含了路由节省算力后可见更多训练数据的收益。[Mixture-of-Recursions](https://arxiv.org/abs/2507.10524)

## 轨迹长度与检测能力要在同一批任务上比较

<!-- x-read-anchor {"heading":"5.2 token 用量与更短的思维链","passage":""} -->

跨模型的等准确率比较无法区分题目难度构成、回溯次数和轨迹中遗漏的信息。系统卡报告仅看动作的监控器在 Astra 上表现更好，而仅看思维链时结果更差。这个方向差异值得和总 token 数一起看。可在同一批任务上按轨迹长度分层，分别报告文本、动作和两者合用的检测表现，并关注文本能在动作执行前提供多少预警。[Astra 系统卡](https://deploymentsafety.openai.com/gpt-6-astra/aggregate-monitorability-findings)

## SMELT 的匹配条件界定了结论的适用范围

<!-- x-read-anchor {"heading":"6.3 在算力预算对齐条件下的循环","passage":""} -->

SMELT 同时对齐每 token FLOPs、非嵌入参数和 KV 预算，需要联合调整宽度、专家数与注意力配置。6.8%–18% 是实验范围内由拟合的计算最优前沿估计出的同损失训练 FLOPs 节省。它衡量的是整套可部署架构的预算权衡，生产延迟还取决于专家并行、通信和解码批量。[SMELT](https://arxiv.org/abs/2609.01343)

## 跨 token 的连续反馈是另一种信息通路

<!-- x-read-anchor {"heading":"6.4 全带宽 Transformer","passage":""} -->

循环深度增加产生下一个 token 前的计算步数。全带宽 Transformer 则把上一步的顶层状态送回下一步的输入，拓宽跨解码步保留的信息。文中图 22 的训练阶段差异提示，跨模型的轨迹长度比较应控制后训练。要检验文本的忠实性，还要测量改变反馈状态后，行为变化能否从轨迹中读出。[Full-bandwidth transformer](https://arxiv.org/abs/2608.08888)
