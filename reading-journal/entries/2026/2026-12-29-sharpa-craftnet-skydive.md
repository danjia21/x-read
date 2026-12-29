---
format: notes-v1
title: "立钉演示里的零样本指哪一层？从 Skydive 到 CraftNet 触觉控制"
source_title: "深夜炸场！Skydive泄密风波撞上π₁发布，疯狂72小时，迎来惊天反转"
source_url: "https://mp.weixin.qq.com/s/dt_S39KSRoqOyzMRcLmycw"
source_language: zh
entry_language: zh
published: "2026-12-17"
read_date: "2026-12-29"
authors: ["ASI启示录"]
topics: ["Embodied AI", "Robot Learning", "Model Evaluation"]
tags: ["sharpa", "craftnet", "skydive", "tactile-sensing", "dexterous-manipulation"]
source_access: full
---

# Reading guide

**TL;DR** 按报道的分工，Skydive 负责规划任务，Sharpa 的 CraftNet 负责运动与接触控制。即使上层首次接到立钉指令，也不能据此认定整套系统能零样本完成立钉。

先读三层架构，再回看仿真与真机的对照。厂商公开资料能核对各层职责，报道中的动作耗时却无法告诉我们底层练过什么、尝试了多少次。读到门店演示时，可以把同一个问题换成更容易测量的形式：固定灵巧手和底层策略，只更换上层规划器，多少原本失败的订单能在无人接管下完成？

## 先看规划器交给手的指令有多具体

<!-- x-read-anchor {"heading":"","passage":"Skydive调用了System 0"} -->

要判断上层贡献，最有用的证据是一次完整的调用记录。若接口已提供立钉技能，选对技能只考验任务匹配。若上层还要决定夹持点、旋转方向和松手条件，测试就涵盖了操作策略。报道没有给出接口粒度，也未说明底层训练集是否排除了相似的细杆翻转任务。

## 100 Hz 能算出更新次数，算不出止滑时间

<!-- x-read-anchor {"heading":"","passage":"约400次机会"} -->

[Sharpa 的 CraftNet 架构说明](https://www.sharpa.com/blogs/news/sharpa-announces-craftnet-a-hierarchical-vtla-model-for-fine-manipulation)将 S1、S0 的推理频率分别列为约 10 Hz、100 Hz。后者对应两次更新相隔约 10 毫秒。要验证滑动能否及时制止，可以对齐指尖开始滑移、传感器检测到滑移和实际夹持力上升三个时刻，再看这段时间内钉子已经滑了多远。

## 用整单成功率检验长程操作

<!-- x-read-anchor {"heading":"","passage":"连续完成了55个操作步骤"} -->

假设每一步在此前都成功的条件下有 99% 的一次通过率，55 步全程一次通过的概率也只有约 58%。这个示例无需假设各步独立。门店里允许重试时，还应分别统计首次通过、自主恢复和人工接管的订单数，才能判断局部失误给实际服务带来多大代价。
