---
format: notes-v1
title: "Astra 修复 Qwen 时用了哪些信息？"
source_title: "MIT神作被锤爆：Astra爆改Qwen权重？就吹吧！"
source_url: "https://mp.weixin.qq.com/s/OIXBSI0GEHnPgKqKHHxKog"
source_language: zh
entry_language: zh
published: "2026-11-05"
read_date: "2026-11-29"
authors: ["Jay"]
topics: ["Large Language Models", "AI Agents", "Mechanistic Interpretability"]
tags: ["weight-space-programming", "model-editing", "qwen"]
source_access: full
---

# Reading guide

先读「两种技术路径」，再回看「魔术师戏法」如何把实验条件的差异变成一场表述争议。量子位转述的核心批评是，读者容易把小网络的权重辨识和 Qwen 的分数提升归因于同一种能力。Qwen 实验给出了无梯度修复的证据，但 Astra 可以编程检查张量，并借助练习题上的模型行为定位故障。分数上涨伴随着触及生成上限的比例下降，对数学推理能力本身改善的证据有限。如果给原模型一个同样能减少复读的解码基线，权重编辑还能带来多少分数增益？

## 张量计算和运行模型是两个权限

<!-- x-read-anchor {"heading":"两种技术路径","passage":""} -->

作者的字符级 Transformer 实验提供了一个中间条件。Astra 用 Python 对约 716 万个权重做静态分析，不能把输入送进模型或单层。它通过矩阵乘积找出候选复制头，研究者另用输入上的实测行为验证这些头。这个条件把张量计算的价值和模型执行反馈的价值分开，也补足了报道里的二分法。赛车修复还有一处值得留意的细节：Astra 已看到一条故障轨迹，只是在编辑过程中不能自行运行策略。[MIT 实验 3 与 4](https://rikiyat.github.io/blog/weight-space-programming/) · [Honnibal 的实验条件对照](https://honnibal.dev/blog/astra-read-write-misleading)

## 编辑幅度和诊断成本要分别计算

<!-- x-read-anchor {"heading":"两种技术路径","passage":"最多可以进行50次前向测试"} -->

0.016% 衡量最终补丁的稀疏程度。搜索过程还能访问模型权重以及练习题上的批量前向结果，每次探测平均约 64 条序列。作者报告的补丁从第 15、19 层的部分 MLP 输出列中消去与复读相关的方向。要判断这个方向能否被稳定定位，可以在相同探测预算下重复实验，再用同规模的随机方向编辑作对照。[MIT 实验 8](https://rikiyat.github.io/blog/weight-space-programming/)

## 把完成率纳入成绩解释

<!-- x-read-anchor {"heading":"真正的价值","passage":""} -->

在作者的 Qwen 评测中，MATH-500 采样触及 token 上限的比例从 93.0% 降至 33.1%，同时 IFEval 也明显上升。两者与一个跨任务的生成故障得到缓解相符。作者还在较少复读的 Gemma 3 270M 上尝试了相似流程，数学成绩没有明显改善。这是能力外推的一个反例。要估计 Qwen 的数学增益中有多少来自恢复作答，可把每道题编辑前后的作答完成情况和正确性配对报告。[MIT 实验 8 及附加实验](https://rikiyat.github.io/blog/weight-space-programming/)
