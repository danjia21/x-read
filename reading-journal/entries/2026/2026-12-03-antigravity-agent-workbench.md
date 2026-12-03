---
format: notes-v1
title: "Antigravity 实操：从需求确认到交付验收"
source_title: "再见 Codex 和 Claude，美国大豆包给我用爽了！"
source_url: "https://mp.weixin.qq.com/s/aAEC__97wkOEyrHMAYlfrg"
source_language: zh
entry_language: zh
published: "2026-11-26"
read_date: "2026-12-03"
authors: ["程序员鱼皮"]
topics: ["AI Agents", "Software Engineering"]
tags: ["antigravity", "coding-agents", "multi-agent-orchestration", "browser-testing"]
source_access: full
---

# Reading guide

**TL;DR** 作者用办公和前端开发案例展示了 Antigravity 如何在同一工作台内串联规划、执行与验收。实操记录可以用来理解这套工作流，文中对模型和工具的排序则来自个人体验。

先看第三节的卡片工坊，留意作者在哪些节点确认需求、验收产物，再回看第二节的文件整理和权限预设。第四节可重点读蜂群与定时任务：一个案例展示了任务依赖，另一个展示了手动试跑。模型和套餐细节随版本变动。若把两个并行任务改成频繁写入同一模块，计入集成、失败重试和人工验收后，并行还能节省多少时间？

## 文件哈希只覆盖字节完整性

<!-- x-read-anchor {"heading":"AI 办公实战 - 整理笔记并生成报告","passage":""} -->

逐文件比较搬迁前后的 SHA-256 可以验证内容完整性。若还要验证文件归类与去向，需要保留旧路径、新路径及其对应关系，否则同内容文件互换、路径引用失效等问题可能漏检。报告中的聚合数值和页面布局也分别需要用原始 CSV 与实际浏览器来核对。

## 终端审批与运行时隔离的区别

<!-- x-read-anchor {"heading":"权限预设和终端沙箱","passage":""} -->

审批决定一次调用是否获准，沙箱决定命令运行时能接触哪些资源。按 Google 的桌面端文档，Request Review 关闭终端沙箱并逐条要求审批。Default 预设默认在沙箱内运行，Auto 也从沙箱内执行开始，对需要出沙箱的动作另作风险判断。作者观察到的确认卡片只验证了审批路径，判断隔离范围还需看预设及覆盖规则。[Google Antigravity 权限文档](https://antigravity.google/docs/secure-mode)

## 把导出图像当成独立产物验收

<!-- x-read-anchor {"heading":"4、自动测试和成品验收","passage":""} -->

卡片预览与 PNG 导出经过不同渲染路径。双端预览可以发现布局问题，导出还需要实际下载并检查像素尺寸、字体、透明贴纸与长内容裁切。对这类工具，可把断网后导出一张长卡片设为验收用例，同时覆盖资源本地化和成品可用性。

## 并行收益取决于依赖和验收成本

<!-- x-read-anchor {"heading":"3、/swarm 蜂群协作","passage":""} -->

示例中的模板改动与文档编写大体可并行，验证角色则要等待两者完成。文中只给出一次完成时间。若要评估这种拆法，应让单代理执行同一任务，并在两边都计入协调、变更整合和验收。构建通过只能覆盖构建环节，新增模板是否可选、预设能否正确导出仍需端到端检查。

## 手动试跑只验证任务主体

<!-- x-read-anchor {"heading":"4、定时自动化任务","passage":""} -->

Run Now 可试验提示词和输出格式。要确认真正的无人值守执行，还需要查看一次由计划触发的运行记录，核对时区、运行环境与权限。对于按过去 24 小时选材的早报，记录抓取窗口及原始发布日期也便于判断漏报和重复收录。
