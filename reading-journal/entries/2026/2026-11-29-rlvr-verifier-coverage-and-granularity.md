---
format: notes-v1
title: "RLVR 验证器的覆盖面、反馈粒度与信用分配"
source_title: "验证器是 RLVR 的隐形天花板，还是下一个能力突破口？"
source_url: "https://mp.weixin.qq.com/s/zviYj0ua5SpgisAdLjvvcQ"
source_language: zh
entry_language: zh
published: "2026-09-06"
read_date: "2026-11-29"
authors: ["Pro会员通讯"]
topics: ["LLM Post-Training", "Reinforcement Learning"]
tags: ["rlvr", "grpo", "verifiers", "credit-assignment"]
source_access: partial
access_note: "公开预览包含第一节、第二节开头和表 1。第二节后续、第三节正文及文内编号对应的参考文献列表未在公开页显示，完整解读需通过机器之心 PRO 会员收件箱查看。"
---

# Reading guide

先读第一节的 GRPO 例子，把两个问题分开：验证规则能覆盖哪些任务，给定任务的奖励能区分哪些采样结果。再读表 1，对照各路线改变了什么：评分的位置、奖励的来源，或开放任务的评分标准。组内奖励相同会抹去结果奖励带来的相对优势，这可以直接从 GRPO 的定义推得。表 1 提供方法索引，公开预览缺少比较各路线所需的实验细节。读完可以追问：固定 rollout 预算后，新增的奖励差异有多少能转化为独立评估上的收益？

## 全对组和全错组都缺少组内比较

<!-- x-read-anchor {"heading":"验证器如何卡住RLVR的上限？","passage":"当同一组响应全部正确或全部错误时"} -->

按结果监督版 GRPO 的定义，同分组的中心化奖励都为零。采用零方差保护时，这一组的结果奖励项不给策略提供方向，目标里的 KL 项仍可能贡献梯度。若单条响应通过验证的概率为 `p`，且同组 `G` 次采样在给定题目下独立，出现混合结果的概率是 `1 - p^G - (1-p)^G`。因此，提高奖励粒度是否合算，要看同分组集中在哪些题，以及新增的组内排序是否有实际意义。[DeepSeekMath，§4.1.2–4.1.3](https://arxiv.org/html/2402.03300v3)

## 规则奖励和偏好奖励可以按任务路由

<!-- x-read-anchor {"heading":"验证器如何卡住RLVR的上限？","passage":"确定性验证器"} -->

DeepSeek-R1 的第二阶段 RL 给出了具体分工：数学、代码、逻辑等推理数据沿用规则奖励，通用数据则使用学习型奖励模型。比较验证器的覆盖面时，要先说明规则打算验证哪项要求。即使写作任务的格式和引用可以逐项检查，风格或论证质量仍需要额外的评价依据。[DeepSeek-R1，§3.1–3.2](https://arxiv.org/html/2501.12948v2)

## 过程评分需要检验每一步对结果的贡献

<!-- x-read-anchor {"heading":"","passage":"表 1：2026年有关RLVR验证器能力边界的探索路线及代表工作"} -->

表中 KV-PRM 和 LOTAPO 值得对照。前者关注如何复用已有计算来降低重复过程评分的成本，后者用遮蔽某轮交互后的答案似然变化给该轮分配信用。遮蔽可能同时破坏后续上下文的连贯性，因此似然下降还可能反映输入分布变化。可以加入长度和位置匹配的无关轮次作为对照，观察归因是否仍能区分承载关键证据的交互。
