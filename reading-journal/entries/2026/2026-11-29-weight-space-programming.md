---
format: notes-v1
title: "权重空间编程的证据边界：静态诊断、策略合成与 Qwen 去循环"
source_title: "MIT让GPT-6 Astra直接修改Qwen权重！数学成绩飙升"
source_url: "https://mp.weixin.qq.com/s/JhpDYH4I18BPu8cnyF9G3A"
source_language: zh
entry_language: zh
published: "2026-11-03"
read_date: "2026-11-29"
authors: ["机器之心编辑部"]
topics: ["Large Language Models", "Mechanistic Interpretability", "Model Evaluation"]
tags: ["weight-space-programming", "model-editing", "qwen", "induction-heads"]
source_access: full
---

# Reading guide

先连读 Qwen 去循环和 Gemma 数学补充实验。作者展示了有诊断线索时，用少量定向权重编辑修复生成故障的可行性。Qwen 同时出现完成率和任务分数的大幅变化，Gemma 的结果则给出了对普通算术和代数错误的直接参照。再读字符模型和迎合实验，比较纯权重判断与借助输入相关激活的诊断各覆盖哪些问题。最后把 MinAtar 和围棋作为策略合成来读，留意规则、代码和试跑反馈分别提供了什么信息。若从未见过的任务中预先选定故障类型，并给 Astra 和人工编辑者相同的诊断预算，靶向编辑的收益能复现多少？

## 中间层权重可以暴露跨头连接

<!-- x-read-anchor {"heading":"实验 3：只看网络中间层，Astra 能判断语言模型学会了什么吗？","passage":""} -->

在字符模型里，前层的 previous-token head 可以把旧位置的前驱字符写到该位置，供后层用当前字符查询。于是后层可以指向旧序列里与当前字符匹配的那个前驱字符之后的位置。权重乘积可以筛出具备这种连接的候选头，验证它们在自然输入中的作用还需要看激活或干预结果。三选一的语料识别也可能利用训练数据中重复串密度等结构特征。[Elhage 等人的电路分析](https://transformer-circuits.pub/2021/framework/index.html#how-induction-heads-work)

## 策略先验与试跑反馈都要计入比较

<!-- x-read-anchor {"heading":"实验 6：编写一个围棋算法","passage":""} -->

MinAtar 和围棋的起点都是由任务描述得到的程序式策略。围棋编辑还可以按着法规则组织特征传播，并根据对局结果筛选改动。原文的每次评估调用包含 128 条轨迹，所以 50 次调用所提供的黑箱反馈远多于 50 步游戏交互。PPO 对比说明这组任务适合检验程序式先验，若要估计样本或算力效率，还需统一计算预训练先验、环境反馈和搜索成本的口径。[作者实验设置](https://rikiyat.github.io/blog/weight-space-programming/)

## 注意力分布可以提供可检验的因果假设

<!-- x-read-anchor {"heading":"实验 7：哪个语言模型更会迎合用户？","passage":""} -->

静态权重下，Astra 找到了许多检查点差异，但这些差异缺少输入语义上的坐标。允许它设计对照提示并读取 attention pattern 后，就能把差异对应到用户建议的位置。要估计这些头对迎合的贡献，可以在保持问题和措辞一致的反事实提示之间交换相关头的输出，再检查对用户建议的偏好是否随之转移。注意力图本身只反映路由强度，实际写入取决于 value 和输出投影。

## 编辑收益需要和生成完成率一起读

<!-- x-read-anchor {"heading":"实验 8：让语言模型的数学能力变得更强","passage":""} -->

同一评测设置下，Qwen 的触顶率从约 93% 降到约 33%，IFEval 的同步改善也符合跨任务的生成故障得到缓解。原博客说编辑时可用 GSM8K 与 MATH 的训练题及前向结果，评测题不向 Astra 开放。这里的梯度缺席与反馈缺席是两种实验条件。只改动约万分之 1.6 的参数也无法估计行为影响的范围，因为多个 MLP 输出列都可以把同一方向写入残差流。[原始评测与采样设置](https://rikiyat.github.io/blog/weight-space-programming/)

## Gemma 结果限定了能力提升的说法

<!-- x-read-anchor {"heading":"补充实验：提高一个不会陷入循环的模型的数学能力","passage":""} -->

Gemma 的错误已经表现在能结束的推理里，编辑者要改变的是算术和代数步骤本身。作者报告的约一个百分点以内的变化支持更窄的判断，即这组尝试没有建立稳定的数学增益。若要分解 Qwen 增益，可按同一题和相同采样种子配对，分别报告触顶转为正常结束的样本，以及编辑前后都正常结束的样本，再比较两组的答案正确性变化。[原始补充实验](https://rikiyat.github.io/blog/weight-space-programming/)
