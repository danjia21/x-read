---
format: notes-v1
title: "自动驾驶难例挖掘如何验证数据收益"
source_title: "从场景挖掘到难例挖掘：自动驾驶数据闭环的进阶之路"
source_url: "https://mp.weixin.qq.com/s/K-kk9VP_nKB4S4B4RWW5MA"
source_language: zh
entry_language: zh
published: "2026-12-02"
read_date: "2026-12-05"
authors: ["大白"]
topics: ["Autonomous Driving", "Robot Data Collection", "Model Evaluation"]
tags: ["hard-example-mining", "shadow-mode", "closed-loop-evaluation"]
source_access: full
---

# Reading guide

**TL;DR** 场景标签划定候选范围，当前模型的失败决定下一轮该补哪类样本。数据是否值得补，要看独立场景里的收益，以及日常驾驶是否出现退化。

建议先连读第 3 和第 6 节。前者用并线说明怎样把一次失败变成可验证的能力缺口，后者说明如何划分数据来检验泛化。再回到第 2 和第 4 节，看候选来自何处，以及影子模式能提供什么证据。SIL-Wheel 的公开文档能核实从片段评测回到检索的工作流，文中没有比较这些选样策略对量产规划模型的收益。在相同标注与训练预算下，按已复核的失败条件补样，比单纯扩大同类场景的覆盖多带来多少收益？

## 触发器决定可观测的失败

<!-- x-read-anchor {"heading":"挖掘方法不止两种，别把所有异常都叫难例","passage":""} -->

用分歧或高损失触发复核，会改变进入复核队列的分布。多个版本如果共享感知输入和训练数据，就可能在同一条件下给出一致的错误判断。可在同一语义切片中保留一小批随机复核样本，估计触发器漏掉了哪些失败。SIL-Wheel 文档展示了按逐片段评分定位候选、再用检索扩展切片的工具流程。[SIL-Wheel 文档](https://research.nvidia.com/labs/sil/projects/sil-wheel-docs/power_features.html#data-flywheel)

## 用对照定位真正影响决策的条件

<!-- x-read-anchor {"heading":"真正有用的单位，不是一条“高分难例”","passage":""} -->

要检验遮挡是不是晚刹的主要因素，可以按相对速度和可用车距配对，比较遮挡程度不同的并线事件，并保留同等遮挡下处理得当的例子。若同一条件下存在多条合理轨迹，复核时可用安全裕度和减速度等约束判断行为，再决定是否修改轨迹监督。否则参考轨迹选了另一种合理动作，一样可能把样本推到损失榜前面。

## 影子模式只能观测实际驾驶的后续

<!-- x-read-anchor {"heading":"如果把难例挖掘放到车端，事情会复杂不少","passage":""} -->

影子推理能在同一观测下比较两个策略的当前动作。动作一旦分岔，后续关键量如车距和他车是否让行就可能随之变化。Waymax 支持日志回放，也支持基于 IDM 的反应式车辆，后者沿日志路径调整速度。可在两种设定下检查同一失败的结论是否一致，并特别复核依赖对方变道或让行的结果。[Waymax 研究页面](https://waymo.com/research/waymax/)

## 分开测量选样和损失加权的贡献

<!-- x-read-anchor {"heading":"找到难例之后，怎样让它真正进入学习","passage":""} -->

原始 OHEM 在区域候选中动态选样，Focal Loss 针对密集检测降低易分类样本的损失权重。两篇论文的实验都在目标检测上。用于规划时，可先固定训练步数与总样本量，比较定向采样和常规采样，再单独调整关键交互时段的监督权重。否则即使目标切片改善，也难判断收益来自数据构成还是梯度分配。[OHEM](https://arxiv.org/abs/1604.03540) · [Focal Loss](https://arxiv.org/abs/1708.02002)

## 按独立事件估计专项收益

<!-- x-read-anchor {"heading":"怎么证明自己挖对了","passage":""} -->

相邻窗口共享参与者和动作过程，既要按原始事件划分集合，也要按事件聚合指标或重采样来估算区间。若检索规则本身根据某批评测结果迭代过，该批数据仍可用于诊断，最终检验则需要未参与选样的日志。专项切片与代表日常运行分布的切片可以并排报告，以便直接看到收益和回归。
