---
format: notes-v1
title: "Apollo World 的闭环路测与实车验证"
source_title: "AI开始教AI开车！无人驾驶的下一场竞赛，在虚拟世界打响"
source_url: "https://mp.weixin.qq.com/s/xT82tnGoi4OpTixrRRa1bQ"
source_language: zh
entry_language: zh
published: "2026-11-04"
read_date: "2026-11-29"
authors: ["关注无人驾驶的"]
topics: ["Autonomous Driving", "World Models", "Model Evaluation"]
tags: ["apollo-world", "closed-loop-simulation", "robotaxi"]
source_access: full
---

# Reading guide

先读多智能体和传感器闭环两节。Apollo World 的核心主张是让自车动作同时改变交通参与者的后续行为和驾驶策略接收到的相机、激光雷达观测，从而用同一起点比较不同策略在长尾场景中的表现。接着读完整行程和 Waymo 对比，分别关注状态能维持多久、场景如何控制。文中的演示给出了闭环接入和任务级测试的实例，每日里程则是吞吐量估计。要判断实际研发价值，还有一个问题：仿真中比较得出的策略优劣，能否在留出的实车场景中复现？

## 用配对干预校验交通参与者的响应

<!-- x-read-anchor {"heading":"造一座会自行运转的虚拟城市","passage":""} -->

自回归的因果掩码约束模型使用哪些时间步的信息，动作条件则让输出随控制输入变化。验证交通响应还需要测量这种变化是否合理。可以固定初始交通状态，改变自车的制动时机，比较后车反应时延与让行概率的变化，并按相对速度、车距和道路类型分层，与留出的实车交互数据交叉校验。对罕见动作的分布外外推应单独报告。

## 同时检验相机与激光雷达的几何一致性

<!-- x-read-anchor {"heading":"让萝卜快跑开进虚拟世界","passage":""} -->

端到端策略会把两种观测的联合统计当作输入。可以把点云按每帧外参投影到相机平面，针对动态目标测量轮廓、遮挡边界与深度变化是否同步，并沿车身转向后的若干帧跟踪误差。单帧里都看着合理的两路信号，仍可能通过时序错位诱发虚假的策略故障。

## 整趟订单把漂移变成可测结果

<!-- x-read-anchor {"heading":"从一个路口，开完一整趟 Robotaxi 行程","passage":""} -->

把完成率与随行程时间变化的地图拓扑、信号相位和目标身份一致性一起记录，能区分驾驶策略失效与仿真状态累计漂移。每日十万公里是文章转述的行业估计。用它衡量测试规模时，还需要并行资源、场景去重后的覆盖量，以及按风险分层的失败率，才能解释增加的里程测到了什么。

## Waymo 已展示动作条件反事实

<!-- x-read-anchor {"heading":"","passage":"Waymo World Model 也是此次 Apollo World 的重要参照"} -->

Waymo 的官方材料展示了基于 Genie 3 的自车动作控制、从真实事件切换到生成的相机与激光雷达观测，以及较长片段的推演。比较两家披露时，可以分别看自车动作能否生成反事实、其他交通参与者如何响应，以及推演能否维持完整订单需要的状态。双方的公开演示只覆盖这些问题的部分证据，文章也没有提供同一场景集上的量化对照。[Waymo World Model 官方说明](https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/)
