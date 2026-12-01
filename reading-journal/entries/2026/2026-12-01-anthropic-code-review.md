---
format: notes-v1
title: "Claude Code 的代码审查如何分配人工注意力"
source_title: "AI 写了 90% 的代码后，Anthropic 怎么做 Code Review？"
source_url: "https://mp.weixin.qq.com/s/utHBVoaKvn-cDPm7cnw1WA"
source_language: zh
entry_language: zh
published: "2026-10-27"
read_date: "2026-12-01"
authors: ["智能系统实验室"]
topics: ["AI Agents", "Software Engineering", "Model Evaluation"]
tags: ["claude-code", "code-review", "continuous-integration"]
source_access: full
---

# Reading guide

生成代码的成本下降后，Claude Code 团队如何决定哪些变更值得人仔细读？先看第一节中审批、合并队列与灰度各自覆盖的风险，再看第二、三节怎样约束审查反馈的成本，同时保留对严重缺陷的检出能力。团队原文确认合并数量上升与回滚比例下降发生在同一时期。这组内部观测留下一个问题：如果同期合入的 PR 平均更小、更多受 feature flag 保护，在可比风险层内，生产事故率和人工耗时分别变了多少？

## 合并吞吐量与回滚比例来自不同比较

<!-- x-read-anchor {"heading":"核心矛盾：写代码归零，读代码天价","passage":""} -->

原文的每日合入量来自 Anthropic monorepo，六月至九月的 PR 合并量和回滚比例来自独立的 Claude Code 仓库。回滚比例还受发布策略影响：一项问题功能可以关 flag，因此单看 revert 无法覆盖已上线缺陷。评估审查改动时，可一并查看同风险层内的事故率、回滚或关闭功能的次数，以及每次变更所需的人力。[Claude Code 团队原文](https://claude.dev/blog/solving-code-review-at-anthropic/)

## 验证凭证需要对应候选变更

<!-- x-read-anchor {"heading":"1. Pre-PR 自我验证（证据优先）","passage":""} -->

本地输出对人有用，前提是能追溯到候选提交、实际执行的命令和环境。否则旧日志也可能给新改动背书。合并队列则对叠加目标分支及队列前序 PR 后形成的候选版本运行必需检查，覆盖单独测试各个 PR 时容易漏掉的组合回归。Cherny 在原文中的“两到三倍”是经验估计，原文未给统一的可靠性指标。[Claude Code 团队原文](https://claude.dev/blog/solving-code-review-at-anthropic/) · [GitHub 的合并队列说明](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue)

## 人审门槛依赖信任范围和目录规则

<!-- x-read-anchor {"heading":"5. 风险分级人工审批","passage":""} -->

公众号的审批表简化了团队原文。原文描述低审查门槛只适用于受信任作者，同时保留敏感路径与 CI 工作流的硬约束，列举的 auto-updater 也出现在中风险示例里。用风险分类器分配人力时，路径规则可以保底，但跨目录改动的风险仍需结合行为判断。权限检查移到相邻模块后，路径命中情况就可能改变。[Claude Code 团队原文](https://claude.dev/blog/solving-code-review-at-anthropic/)

## 增量审查要追踪变更的影响范围

<!-- x-read-anchor {"heading":"四大收敛断路器","passage":""} -->

原文在最初几轮之后才缩小复审范围。此前已存在的代码也可能因为新调用路径而变得可达，因此定责应看变更是否引入了会触发缺陷的条件。复审可以从相邻提交的差异出发，沿受影响的调用路径验证上轮结论。用文件行号去重容易在代码移动后重复告警，用稳定的问题位置和失效条件匹配更有意义。[Claude Code 团队原文](https://claude.dev/blog/solving-code-review-at-anthropic/)

## 事故库容易高估对已知错误的召回

<!-- x-read-anchor {"heading":"三、事故即 Eval：审查器的科学优化","passage":""} -->

每次复测应给审查器事故发生前的 PR 和当时可见的仓库快照，修复补丁只留给评分端。否则审查器可以沿着修复反推答案。用较晚发生、未用于调整提示词的事故作留出集，并对比已知干净的 PR。开发者驳回也需要区分事实性误报、确认属于预期行为，以及真实但超出本次 PR 范围的缺陷。
