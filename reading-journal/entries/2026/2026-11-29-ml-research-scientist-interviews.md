---
format: notes-v1
title: "机器学习研究科学家面试：从简历筛选到限时实现"
source_title: "拿到DeepMind、Meta等多家Offer后，她把机器学习求职面试的真相写了出来"
source_url: "https://mp.weixin.qq.com/s/UvBLOxFYkP-j_quLG17Aqw"
source_language: zh
entry_language: zh
published: "2026-07-27"
read_date: "2026-11-29"
authors: ["机器之心"]
topics: ["Future of Work", "Machine Learning"]
tags: ["research-scientist", "technical-interviews", "flash-attention"]
source_access: full
---

# Reading guide

机器之心编译了 Silvia Sapora 对博士毕业求职的复盘。先看「面试结构」和「我如何准备：技术」，区分简历初筛提供的研究信号，与后续面试要求现场展示的代码、调试和推导能力。再看「流程安排」和「谈判」，理解为什么截止日会改变同一份 Offer 的价值。具体题型和时间冲突来自亲历，能说明这些情形确实会出现。论文篇数、刷题量和 Offer 转化则来自一个人的流程，适用范围随团队与候选人而变。若用同样的面试时间评估研究能力，修复一段有真实故障的训练循环，与从零写一个熟悉模块，分别能看出哪些能力？

## 进入面试与通过面试是两种条件概率

<!-- x-read-anchor {"heading":"获得面试机会","passage":""} -->

论文数量的经验估计对应的是收到回音的机会。作者报告的 Offer 结果则限定在走完的流程，晚回复、未面完和转去工程岗位的公司都在分母之外。把这两个观察分开，才能理解为什么复盘对准备面试有参考价值，却无法估计某项履历对通过率的边际贡献。[Sapora 的英文原文](https://silviasapora.github.io/blog/ml-interviews.html)

## 用梯度和掩码检验分块注意力

<!-- x-read-anchor {"heading":"机器学习编程与调试","passage":""} -->

FlashAttention 这项练习可以明确到可验证的层级。先写一个标准注意力实现作参照，再用分块前向实现维护每行的最大值、归一化量和加权输出。块间最大值变化时，已累积的量也要重新缩放。用小张量比较输出及对 Q、K、V 的梯度，覆盖因果掩码和尾块。若题目继续问性能，再解释分块如何减少 HBM 与片上存储之间的数据搬运，以及反向何时重算分数块。[FlashAttention 原论文](https://arxiv.org/abs/2205.14135)

## 模拟面试可以检验推理的可见性

<!-- x-read-anchor {"heading":"用大语言模型模拟面试（Claude/Gemini）","passage":""} -->

作者观察到模拟题与真题重合，但常见题型本身就会造成重合，单次求职无法区分题目命中和真正的准备收益。可以把同一道题换成一个约束有变化的版本，例如在自注意力基础上改为查询和键序列长度不同，观察自己是否能及时说清张量形状、接口假设及测试思路。这样的变化让复盘落到可观察的失误上。

## 流程并行的目标是可比较的决策窗口

<!-- x-read-anchor {"heading":"我如何准备：流程安排","passage":""} -->

早拿到一份 Offer 的好处取决于有效期。若首选岗位的面试在到期后才结束，手里的选择实际上仍是串行的。区分可以择时启动的环节和只能由对方决定的环节，才能判断是先兑现已有机会，还是用一部分有效期等待新增信息。公司间的完成时间不同，单纯让更多流程同时开始，仍可能只得到彼此错开的决策窗口。
