---
format: notes-v1
title: "Flow Matching 的三层问题：条件路径、边缘流与一步生成"
source_title: "🤖Flow Matching 到底解决了什么问题？"
source_url: "https://mp.weixin.qq.com/s/exTTE1ceGGiG-gkLl7whIA"
source_language: zh
entry_language: zh
published: "2026-07-14"
read_date: "2026-11-30"
authors: ["mento"]
topics: ["Generative Models", "Embodied AI", "Robot Learning"]
tags: ["flow-matching", "rectified-flow", "meanflow", "stable-diffusion-3", "pi0"]
source_access: full
---
# Reading guide

先读第 2–4 张图，把训练时指定的条件路径、边缘速度场积分出来的轨迹，以及跨时间区间的一步映射分开看。文章用采样预算串起 Flow Matching、reflow 和 MeanFlow。Flow Matching 提供无需模拟 ODE 的训练目标，reflow 改变训练配对，MeanFlow 则直接拟合有限区间的位移。再看 SD3 和 π₀ 两张应用图，分别关注训练时刻加权和动作片段推理的预算。原文的图像基准支持特定实验设置下的少步收益，机器人实验则报告任务分数和系统延迟。正文是八张图片，以下笔记按图片顺序阅读。若在 π₀ 上固定观察编码和训练数据，把动作生成压到一次网络评估，对多峰动作的覆盖和闭环纠错分别有多大影响？

## 条件路径为直线时，边缘速度仍会变化

<!-- x-read-anchor {"heading":"","passage":""} -->

第 2 张图里，原论文称为 OT 的构造是在给定数据点后，把基分布向该点附近的窄高斯推送。这个条件构造没有在两个边缘分布之间求全局最优配对。同一个时空位置可能收到来自不同端点、方向各异的监督，最小二乘回归得到的是对方向的后验平均。后验权重随位置和时间变化，所以直线监督仍可产生弯曲的边缘轨迹。文中转述的 122 与 193 次网络评估可用于比较论文表 1 的两种路径设置。要判断固定推理预算下的表现，应看论文 §6.2 的质量与 NFE 曲线。[Flow Matching 原论文](https://arxiv.org/html/2210.02747)

## Reflow 的界约束了前几轮中最好的结果

<!-- x-read-anchor {"heading":"","passage":""} -->

第 3 张图说每轮都会更直。原论文定理 3.5 在可整流条件下给出凸位移代价不增。定理 3.7 的直度结论是对误差求和后，给出前若干轮中最小误差的界。具体训练轮次还受到回归和数值积分误差影响。若要评估 reflow 是否值得，需把重新积分生成配对的离线计算，与同等推理 NFE 下的质量增益一起报出。蒸馏后的单步结果包含额外拟合的贡献。[Rectified Flow 原论文 §3.2–3.4](https://arxiv.org/html/2209.03003)

## MeanFlow 用训练时的方向导数换取一步推理

<!-- x-read-anchor {"heading":"","passage":""} -->

第 4 张图所说的区间平均速度沿当前 ODE 轨迹定义。在推理时，将其乘以区间长度便得到待估计的端点位移，即使中间轨迹弯曲也成立。训练时用 MeanFlow identity 将平均速度、瞬时速度和沿轨迹的方向导数联系起来，借助 JVP 构造回归目标，无需预先积出整段轨迹。文章的 3.43 FID 可在原论文表 2 的 1-NFE ImageNet 结果中核实。同表的 Shortcut-XL/2 是 10.60，比较时应注明具体配置。[MeanFlow 原论文 §4–5](https://arxiv.org/html/2505.13447)

## SD3 的时间加权可以单独做消融

<!-- x-read-anchor {"heading":"","passage":""} -->

第 5 张图的 logit-normal 改变了有限模型在各噪声水平上的训练样本配额。推理求解器的时间网格是另一项选择。原论文 §5.1 控制了骨干、数据和采样器，并比较了多种路径与时间采样设置。表 5 的 GenEval 0.74 则来自大模型、高分辨率和 DPO 的组合，其中计数和位置等子项也呈现不同的变化。讨论时间加权的作用时，以 §5.1 的受控对比为依据更合适。[SD3 原论文 §5](https://arxiv.org/html/2403.03206)

## π₀ 的控制频率和动作片段重规划有各自的时钟

<!-- x-read-anchor {"heading":"","passage":""} -->

第 6 张图的约 50 Hz 指片段内动作的执行频率。原论文附录 A-D 给出每个新片段 10 次动作网络评估，缓存观察侧的注意力键值。三相机设置下，RTX 4090 本地推理总耗时 73 ms，其中流积分的动作前向共 27 ms。因此，减少积分步数只会直接降低这一部分开销。闭环评估还要记录执行了多少个动作才重规划，以及发生扰动时该窗口如何影响恢复。[π₀ 原论文附录 A-D](https://arxiv.org/html/2410.24164)
