---
format: notes-v1
title: "Agentic Robots：从技能调用到可验证的执行闭环"
source_title: "具身智能也需要Harness？港中文发布Agentic Robots综述"
source_url: "https://mp.weixin.qq.com/s/Q1ve5b3aFCk80J3mcbPe0A"
source_language: zh
entry_language: zh
published: "2026-11-03"
read_date: "2026-11-29"
authors: ["让你更懂AI的"]
topics: ["AI Agents", "Agent Infrastructure", "Model Evaluation"]
tags: ["robotics", "robot-harness", "vision-language-action", "failure-recovery"]
source_access: full
---

# Reading guide

先读图 2 和 Harness 一节，再沿抽屉取物的例子回看模型、数据与环境。文章的主线是把动作生成接入执行反馈，让系统能检查进度、选择补救动作，再决定哪些经验值得留给下一次任务。图 2 的 17 类功能适合用来定位系统改动，跨方法效果还要看各自的实验条件。如果固定 VLA、可见信息和交互预算，Harness 的监测与恢复还能挽回多少任务？

## 按功能定位干预点

<!-- x-read-anchor {"heading":"","passage":"四大领域，串起任务执行与能力开发"} -->

同一信号可以跨域复用。抓取结束时的物体位姿可以在运行时触发重观测，也可以离线作为轨迹分段的依据。读综述中的实例时，可以先标明信号由谁产生、当次执行能改什么、事后更新哪个组件，再比较两套系统。论文和作者维护的文献索引采用同一组四域分类。[综述原文](https://arxiv.org/abs/2610.20442) · [配套文献索引](https://github.com/chonghanqin/Awesome-Agentic-Robots)

## 技能返回值和任务状态需要分别记录

<!-- x-read-anchor {"heading":"","passage":"Harness：让模型、工具与技能协同执行"} -->

建议把技能接口的完成状态、环境后置条件和观测时间戳逐项记入执行日志。开抽屉的轨迹结束后，可以用新观测检查开度是否足以进入下一阶段。只记录调用成功会把控制器完成轨迹、状态估计过期和任务确实推进混为一谈，后续也就难以区分重观测与重试的收益。

## 补救片段的价值取决于起始状态

<!-- x-read-anchor {"heading":"","passage":"数据与环境：怎样让每次尝试更有价值？"} -->

从失败轨迹提取恢复动作时，可一并保留补救前的观测、触发条件和局部成功标准。否则训练数据会把有效于某种卡滞状态的动作误标成正常流程。把失败状态纳入评测时，可按场景或故障条件划分训练与评测，减少同一次交互的相邻片段流入两边。

## 用配对故障测试衡量恢复本身

<!-- x-read-anchor {"heading":"","passage":"公平评测：成功率的提升来自哪里？"} -->

在同一策略与场景种子下，给两组运行施加相同的遮挡或物体滑落干预，分别观察启用和禁用恢复模块的结果。除最终成功率外，可报告故障后的恢复率、错误触发率与新增墙钟时间，并把无故障场景纳入对照。这样能看出收益来自哪类故障，也能估计监测给正常执行带来的开销。
