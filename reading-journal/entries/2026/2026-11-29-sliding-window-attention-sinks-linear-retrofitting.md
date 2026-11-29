---
format: notes-v1
title: "用带 attention sinks 的滑动窗口检验线性注意力改造"
source_title: "几亿Token白练了？微软实测：免训练滑动窗口，让线性注意力破防"
source_url: "https://mp.weixin.qq.com/s/zy5nB77yTNFS1WF3d444bA"
source_language: zh
entry_language: zh
published: "2026-09-01"
read_date: "2026-11-29"
authors: ["让你更懂AI的"]
topics: ["AI Infrastructure", "LLM Post-Training"]
tags: ["sliding-window-attention", "attention-sinks", "linear-attention", "kv-cache"]
source_access: full
---

# Reading guide

这篇解读讨论的是现成全注意力模型的改造成本。保留开头少量 KV 和最近一段 KV，就能让免训练的滑动窗口成为线性化后训练的有力基线。先看文章怎样补上这个基线，再把短任务分数、远距检索和解码微基准分别读。六项按似然评分的任务支持较强的能力恢复结论。4K 检索只覆盖一个基座，满注意力仍明显领先。论文后续修订版的自由生成实验还显示，64-token 窗口对数学与代码十分吃紧。若固定每请求的状态字节数和解码延迟，哪类任务会率先从可更新的循环状态中获益？ [论文初版](https://arxiv.org/html/2608.28444v1) · [论文修订版](https://arxiv.org/html/2608.28444v2)

## 保留开头 KV 主要解决注意力分配

<!-- x-read-anchor {"heading":"","passage":"一个漏掉的强基线"} -->

StreamingLLM 发现，开头位置即使语义贡献很小，也会吸收大量注意力权重。把这些位置与最近的 KV 一起保留，能给现成模型保留熟悉的权重分配出口。基线因此涉及淘汰策略和窗口大小两个变量。固定总窗口后再比较是否保留开头位置，才能单独观察 sink 的作用。 [StreamingLLM 原论文](https://arxiv.org/abs/2309.17453)

## 99% 对评分方式有明确依赖

<!-- x-read-anchor {"heading":"","passage":"0 Token vs. 千亿 Token"} -->

恢复率是相对各自教师模型的分数，汇总表适合看相对降幅。比较具体模型时，再读同一教师下的绝对分数。修订版将评测扩展到自由生成后，同一个 Qwen2.5-7B-Instruct 在 GSM8K 上从全注意力的 75.6 降到 SWA(64,4) 的 0.0。实际解码会生成并依赖自己的中间步骤，窗口需要覆盖的内容会随生成改变。 [初版表 1–2](https://arxiv.org/html/2608.28444v1) · [修订版 §4.2](https://arxiv.org/html/2608.28444v2#S4.SS2)

## 感受野只保证存在信息通路

<!-- x-read-anchor {"heading":"","passage":"长上下文差距反而更大"} -->

逐层局部注意力可以把远端信息传到当前位置，但可达性只说明计算图上有路径。精确检索还要求中间表示逐层保留针的信息。初版的 4K BABILong 实验中，SWA 的 15% 是 LoLCATs 的五倍，相当于全注意力分数（60%）的四分之一。判断窗口是否足够时，绝对分数和同基座全注意力的差距都值得保留。 [论文初版 §4.2](https://arxiv.org/html/2608.28444v1#S4.SS2)

## 内存交叉点取决于 KV 布局

<!-- x-read-anchor {"heading":"","passage":"小窗口也有工程优势"} -->

局部 KV 的状态字节数随窗口宽度和 KV 头数一起增长。在线性注意力中，交叉点还取决于循环状态的形状和精度。因此，论文中 SWA-64 与 SWA-512 分处不同内存区间，换成采用 GQA 或不同状态精度的模型后需要重新核算。吞吐图的测量对象是 batch 1 的 4 层模型解码，比较结果同时包含各后端 kernel 的实现成本。 [论文初版 §4.3](https://arxiv.org/html/2608.28444v1#S4.SS3)
