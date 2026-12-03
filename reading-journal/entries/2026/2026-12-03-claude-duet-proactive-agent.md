---
format: notes-v1
title: "主动式 Agent 的通知预算、审批与评估"
source_title: "Anthropic发布15页PDF，介绍如何构建你自己的Duet"
source_url: "https://mp.weixin.qq.com/s/UlLYhJ-aX-a6lDT61wiyEA"
source_language: zh
entry_language: zh
published: "2026-10-23"
read_date: "2026-12-03"
authors: ["最佳人生"]
topics: ["AI Agents", "AI Safety", "Model Evaluation"]
tags: ["claude-duet", "proactive-agents", "human-approval", "shadow-mode"]
source_access: full
---

# Reading guide

把这篇微信文章当作一份以 Claude Duet 的公开行为为参照的设计提案。先读两个循环，区分何时占用用户注意力与何时允许后台准备，再看审批如何约束实际执行，最后读回放和影子模式。示例夜展示了一条决策链，文中的数值是验收目标与校准起点。官方资料可核实审批和凭证隔离等产品行为，微信文末的 PDF 未能独立核验。若把漏报也纳入评估，应该抽查哪些从未进入简报的事件？[Anthropic 的 Duet 安全说明](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)

## 通知决策和任务授权需要各自留下记录

<!-- x-read-anchor {"heading":"为什么必须拆成两个循环","passage":""} -->

一次事件可以具有三种独立结果：进入简报、触发草稿准备、获得提交授权。按事件 ID 串起这三次决策，可区分“系统判断无需打扰”和“系统准备好了动作，仍在等待批准”。通知预算耗尽时，仍能保留准备结果与审批期限。

## 同时段基线可能只有四个历史样本

<!-- x-read-anchor {"heading":"判断：便宜的一半写在代码里","passage":""} -->

按同一星期几和小时汇总后，28 天窗口通常只剩约四个小时桶。若再按事件类型和实体切分，均值与方差会对单次异常很敏感。可为低样本桶设独立状态，并在回放里比较按同类实体做部分汇聚后，对周期噪声和罕见事故的检出率。

## 批准后仍需核对执行条件

<!-- x-read-anchor {"heading":"干活与闸门：只有一条通往外部世界的路","passage":""} -->

审批包固定用户看到的动作，执行还依赖当下的目标状态。例如，退款可能在提交前已由同事处理。将批准绑定到载荷与期限，并在提交时核对对象版本或业务前置条件。外部调用的幂等键负责另一件事，即让超时重试复用同一次提交。

## 官方材料确认了哪些保护措施

<!-- x-read-anchor {"heading":"这份材料的边界","passage":""} -->

Anthropic 公开说明了独立动作检查、敏感信息分类和模型外的凭证代理，也承认分类器可能漏判或误判。微信文把八层结构和两个循环明确归为设计提案。官方说明可用于核对公开的信任边界，八层拆分与具体阈值应按提案评估。[Anthropic 的 Duet 安全说明](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)

## 回放要保留当时可见的数据

<!-- x-read-anchor {"heading":"怎么知道它真的有效","passage":""} -->

按事件当时可见的状态回放，避免把事后事故复盘或迟到数据带进判断输入。报告 P0 召回时同时给出事故总数与漏报数，按去重后的事故计数。少量事故全部检出仍可能对应很宽的不确定区间。影子模式还可抽查被压下的事件，以覆盖用户无法主动评价的漏报。
