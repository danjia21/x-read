---
format: notes-v1
title: "OJO 的设计评审能替代多少团队协作？"
source_title: "Figma 早晚会被颠覆吧。"
source_url: "https://mp.weixin.qq.com/s/8uEc8Ber3xfYzjxaLJ-jTA"
source_language: zh
entry_language: zh
published: "2026-12-16"
read_date: "2026-12-29"
authors: ["阿颖"]
topics: ["AI Agents", "Product Design"]
tags: ["ojo", "glim", "figma", "design-review"]
source_access: partial
access_note: "已读完整文字。提取结果仅保留截图链接，未呈现钢琴曲谱和漆器网站两组改版前后对比，无法核验视觉效果。"
---

# Reading guide

**TL;DR** 作者看好 OJO，因为同一个人可以借助参考图出稿、请 Glim 评审，再让主 Agent 改稿。案例展示了个人如何完成多轮试错，Figma 会否失去团队协作入口则取决于定稿之后的工作。

先看漆器网站的制作顺序，分清哪些选择在挑参考图时已经做出，哪些留给了 Glim。再回看作者为何想把评审单独交给一个 Agent。最后读老项目导入一段，追问一个更能检验标题的问题：上线后需求再变，设计师和开发者会回到哪里确认最新版本和当初的取舍？

## 让两个方案回答同一个产品问题

<!-- x-read-anchor {"heading":"","passage":"同时摆放好几套方案"} -->

以曲谱为例，一版首页优先展示最近练习的曲目，另一版优先提供搜索。两版各自押注了不同的高频任务。让老用户续练、新用户找谱，分别记录第一步点在哪里，比笼统问哪版更美更能帮助团队决定首页该留给谁。

## 单独的评审入口提供了做对照的机会

<!-- x-read-anchor {"heading":"","passage":"为什么 OJO 不直接把 Glim"} -->

界面上的角色分工无法说明 Glim 是否看过主 Agent 的设计理由。可以固定初稿、任务说明和推理预算，分别让主 Agent 自评、让只见成稿的评审挑错，再由同一执行者改稿。盲测用户能否完成任务，才有机会区分独立视角的收益和多改一轮的收益。

## 参考图也可能替用户选了商业目标

<!-- x-read-anchor {"heading":"","passage":"给朋友做了一个漆器网站"} -->

假设参考站用大幅作品照讲工艺，委托人却想接定制订单。可以保留材质、色调与留白，把首屏分别做成作品展览和定制入口，再观察访客能否找到询价方式。这样就能看出 Remix 时哪些视觉偏好值得保留，哪些页面结构需要重做。

## 迁移成本在第二次修改时才显现

<!-- x-read-anchor {"heading":"","passage":"连接 Figma 和 GitHub"} -->

试着在导入后让设计师更新共享组件，同时让开发者修改该组件的交互状态。再把 Glim 的建议应用到其中一个页面，检查组件引用是否保留、冲突由谁裁决、评审意见能否追溯到上线版本。若团队仍需回原工具完成这些操作，OJO 就更像是团队在进入 Figma 前使用的原型工具。
