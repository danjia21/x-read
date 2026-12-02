---
format: notes-v1
title: "ReDrive：用未来表征预测训练驾驶策略"
source_title: "世界模型只训不推！华科&地平线ReDrive：推理期极简的端到端自动驾驶框架"
source_url: "https://mp.weixin.qq.com/s/usUokTqLkdtoRUwFrKXZ3A"
source_language: zh
entry_language: zh
published: "2026-10-16"
read_date: "2026-12-02"
authors: ["深蓝学院"]
topics: ["Autonomous Driving", "World Models", "Representation Learning"]
tags: ["redrive", "navsim", "v-jepa-2", "flow-matching"]
source_access: full
---

# Reading guide

先读 2.2 和 2.3，沿着未来特征损失的梯度看两次训练各自改了什么。第二阶段塑造视频编码器，第三阶段借冻结的预测器直接微调规划器。部署时从历史帧编码直接生成轨迹。再用论文的消融表核对第 3 节。文中的两项 NAVSIM 主结果有表格支持，但 3.5 个 PDMS 点对应的是解冻编码器的收益，未来预测分支在同一对照中的增量是 0.7。如果测试场景中存在多条同样合理的自车轨迹，用单一日志未来监督规划器会如何影响这些轨迹的覆盖率？[ReDrive 论文实验](https://arxiv.org/html/2609.33854v1#S4)

## 共享编码器承担两项任务

<!-- x-read-anchor {"heading":"2.2 阶段二：世界建模‑规划联合训练（核心）","passage":""} -->

真值自车轨迹只作为未来预测分支的条件，未来帧只进入生成监督目标的 EMA 编码器。规划分支读的是历史表征。这样，预测未来的辅助任务可以更新共享特征，同时保留部署时可用的输入。论文用冻结编码器、重新训练规划器的实验检验特征是否可复用。联合训练后的编码器比仅做驾驶域预训练的版本高 3.5 个 PDMS 点，这个对照包含了联合训练期间两项损失对编码器的更新。[ReDrive 论文表 7](https://arxiv.org/html/2609.33854v1#S4.T7)

## 冻结预测器依然能给轨迹提供梯度

<!-- x-read-anchor {"heading":"2.3 阶段三：规划器自适应调优","passage":""} -->

这里的 on-policy 样本来自 Action-DiT 的多步去噪。规划器生成轨迹之后，特征损失经预测器对轨迹输入的导数回传给规划器。监督目标仍来自日志中的未来帧，因此替代动作的真实后果没有被观测到。预测器对轨迹横移有响应，只能说明它使用了动作条件。检验这种梯度能否指导日志之外的有效动作，需要能提供替代轨迹后果的评测。[ReDrive 论文 §3.4](https://arxiv.org/html/2609.33854v1#S3.SS4) · [动作敏感性分析](https://arxiv.org/html/2609.33854v1#S4.SS4)

## 对齐消融基线

<!-- x-read-anchor {"heading":"NAVSIM仿真基准实验","passage":"PDMS实现3.5个点提升"} -->

论文表 5 在相同的四帧预训练设置下比较了两项变化。只解冻编码器并用规划损失微调，PDMS 从 85.7 升至 89.2。加入未来预测分支后升至 89.9。表 6 给出的第三阶段增量是 0.3。引用辅助任务的独立收益时，89.2 是表 5 中对应的基线。[ReDrive 论文表 5](https://arxiv.org/html/2609.33854v1#S4.T5) · [表 6](https://arxiv.org/html/2609.33854v1#S4.T6)

## NAVSIM 的交互范围

<!-- x-read-anchor {"heading":"NAVSIM仿真基准实验","passage":"交通参与者采用回放模式"} -->

回放准确描述了 v1 的背景交通。v2 支持反应式车辆，并用两阶段伪闭环评测考察初始动作偏离之后的表现。每个阶段内，自车执行已生成的轨迹，规划器不会接收逐时刻的环境反馈。比较结果时应保留评测版本和交通代理配置。推理图可以确认预测器已移除，但这些分数没有测量实车闭环表现或硬件延迟。[NAVSIM 交通代理文档](https://github.com/autonomousvision/navsim/blob/main/docs/traffic_agents.md)
