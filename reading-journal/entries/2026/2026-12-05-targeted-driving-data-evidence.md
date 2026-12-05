---
format: notes-v1
title: "专项驾驶数据的收益如何验证与归因"
source_title: "专项数据交付以后，如何证明模型是否真的有提升？"
source_url: "https://mp.weixin.qq.com/s?__biz=MzkxNzg4MjA1NQ==&mid=2247484324&idx=1&sn=35e964c0c4a3442d04ce0df3ecfc6420&chksm=c1b8960cf6cf1f1a4dcd24f5b96b423da8b6b7c4a0dd12b61c5c15d58c2715f6fe5613578b09&cur_album_id=4527399631739371527&scene=189#wechat_redirect"
source_language: zh
entry_language: zh
published: "2026-12-05"
read_date: "2026-12-05"
authors: ["时光"]
topics: ["Autonomous Driving", "Model Evaluation"]
tags: ["data-selection", "closed-loop-evaluation", "data-attribution"]
source_access: full
---

# Reading guide

**TL;DR** 判断专项数据是否值得继续采集，先在独立驾驶事件上验证收益和回归，再用受控训练实验估计数据贡献。训练样本和已知故障的回测适合排查训练链路和确认修复范围。

先读第 3 至 5 节，关注测试事件的独立性、闭环里哪些状态会随自车动作更新，以及专项收益是否伴随其他场景的退化。再读第 6 节，确认训练对照能回答哪一种投入决策。第 1、2 节可以作为结果异常时的排查顺序。路口情节和回测数字都是虚构示例。nuPlan 和 MOSAIC 的研究结果适合用来理解评测目标与数据预算各自如何影响结论。

如果只能多训练一次，团队最想知道的是增加训练预算有没有收益，还是在现有预算里换入这批片段值不值？

## 记录参与训练的有效标签

<!-- x-read-anchor {"heading":"数据交付了，模型真的用上了吗？","passage":"关键时刻有没有有效的训练目标"} -->

即使样本 ID 出现在 dataloader 日志里，遮挡解除的时刻仍可能没有进入规划头的训练目标。按批次统计目标时段通过 mask 的有效标签数，并记录重复采样次数和 loss 权重，可以区分目标行为几乎没有监督与已有监督但效果有限这两种情况。

## 用驾驶事件做切分和误差估计

<!-- x-read-anchor {"heading":"最初的问题，真的修好了吗？","passage":"同一次事件的相邻片段"} -->

同一事件切出的重叠窗口应整体进入同一数据分区。如果验收指标要支持跨路口外推，还需要把同一地点作为分组单位留出，避免重复路线泄漏。新旧模型可在同一批独立事件上配对估计差值，并按事件或更高层分组重采样来估计区间。把相邻窗口当作独立样本会夸大置信度。

## 闭环结果取决于仿真里谁会响应

<!-- x-read-anchor {"heading":"轨迹更像参考答案，车就开得更好吗？","passage":"其他交通参与者能否作出可信的反应"} -->

自车按规划动作推进时，仿真中的其他车辆仍可能沿记录轨迹播放。这样的评测能暴露跟踪误差累积，但对需要其他车辆让行或改变速度的交互，只能观察固定交通轨迹下的结果。Dauner 等人在 nuPlan 上发现，长时距自车轨迹预测与短时距闭环规划适合分开处理。对遮挡制动案例，应同时记录交通参与者的响应设置，并检查安全收益是否伴随通行或舒适性变化。[Dauner 等，CoRL 2023](https://proceedings.mlr.press/v229/dauner23a.html)

## 数据边际收益随预算改变

<!-- x-read-anchor {"heading":"专项问题好了，其他地方呢？","passage":"达到全量训练表现所需的样本数减少了42%"} -->

MOSAIC 用先导训练拟合不同簇的数据量与指标之间的关系，再按预测的边际收益分配采样预算。项目页报告的 42% 是在 Navtrain 上达到全量训练表现所需的样本降幅。若汇总分数上升，仍需单独检查稀有安全切片的回归，因为同一个汇总分数可以由不同的分项表现组成。[MOSAIC，NVIDIA Research](https://research.nvidia.com/labs/av-applied-research/projects/mosaic-scaling/site/)

## 先确定对照回答追加还是替换

<!-- x-read-anchor {"heading":"能把提升归因给这批数据吗？","passage":"只改变是否加入这批专项数据"} -->

如果加入专项片段后也增加了优化步数，实验估计的是这套追加方案的整体效果。若实际投入决策是在固定算力下替换一部分现有数据，对照组应使用原有采样配比，两组保持相同的优化步数和样本预算。两种实验可以得出不同排序。若差异接近训练波动，可在不同种子下重复成对训练，并单独报告测试事件的抽样误差。
