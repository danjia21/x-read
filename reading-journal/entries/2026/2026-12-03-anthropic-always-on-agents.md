---
format: notes-v1
title: "持续运行 Agent 的恢复边界"
source_title: "Anthropic 公开 Personal Agent 实现框架：一个不会下班、还能自己醒来的 Agent"
source_url: "https://mp.weixin.qq.com/s/3tIThXChTVhmriC3_-S7MA"
source_language: zh
entry_language: zh
published: "2026-12-01"
read_date: "2026-12-03"
authors: ["Hao"]
topics: ["AI Agents", "Agent Infrastructure", "Distributed Systems"]
tags: ["always-on-agents", "durable-execution", "event-driven-systems"]
source_access: full
---

# Reading guide

Goodnote 这篇文章介绍了 William Hu 在 Anthropic 给出的持续运行 Agent 架构。一次推理可以很短，任务跨越数天靠的是运行之间可恢复的状态。先读 run 与 session 的区别，再把收件箱和定时器连着读，最后顺着一次审批回复追到发件箱。原文的组件划分足以解释流程，未提供故障注入结果或长期运行的成本对照。如果进程恰好在外部动作已生效、本地却还没记录时退出，下一次运行凭什么判断该重试还是继续？ [Anthropic 原文](https://claude.com/resources/articles/building-always-on-agents)

## 收件箱去重只覆盖事件入口

<!-- x-read-anchor {"heading":"事件收件箱（Event inbox）","passage":""} -->

来源事件 ID 能挡住 webhook 重投。同一条已入库事件仍可能在执行外部动作后、确认完成前因进程退出而重新领到。若外部 API 支持幂等，应把稳定的业务操作 ID 带过重试边界。遇到超时且结果未知的接口，则要先查远端状态或交给人工核对。单 worker 解决并发领取，这个恢复窗口依然存在。

## 定时器推进与事件入库共享提交边界

<!-- x-read-anchor {"heading":"定时器（Timers）","passage":""} -->

若先推进下次到期时间、再写入收件箱，两个写入之间的崩溃会漏掉一次触发。在同一数据库中，可以用一个事务提交两项写入，并以定时器 ID 与本次计划触发时间做事件唯一键。停机期间的多次到期需要另外定义语义。逐次补跑适合独立结算，按最新一次合并更符合简报场景。

## 任务恢复需要结构化进度

<!-- x-read-anchor {"heading":"上下文窗口内部（Inside the context window）","passage":""} -->

历史压缩可以合并讨论，恢复程序仍须知道下一步是否已获批准、外部操作是否完成、结果在哪里。把这些字段随任务进度持久化，可让新 session 直接读取当前状态。独立保存来源引用，也让后台记忆整理可以修订摘要而保留核查依据。

## 延迟审批绑定到当时的工具请求

<!-- x-read-anchor {"heading":"权限（Permissions）","passage":""} -->

恢复前应关联待执行调用的操作、目标、参数和审批者。用户回复期间，权限可能已撤销，目标状态也可能已改变。重新检查这些条件可以避免把一次具体授权沿用到后来变更的动作。请求代理保护凭据，授权决策仍需落在实际调用上。 [Anthropic 对延迟调用的说明](https://claude.com/resources/articles/building-always-on-agents#permissions)

## 发件箱区分待发送与已交付

<!-- x-read-anchor {"heading":"发件箱（Outbox）","passage":""} -->

将任务状态和待发通知一起提交，可以避免进度已经完成却漏建通知。分发器超时重试时仍需要稳定的消息 ID 或渠道回执。用于减少打扰的记忆应区分待发送与已交付，否则投递失败也可能压掉下一次提醒。
