---
format: notes-v1
title: "个人知识库的写入边界与检索入口"
source_title: "别搞AI个人知识库了，真的没用。。。"
source_url: "https://mp.weixin.qq.com/s/j_9nDTKGyPhogAkSSgBLNw"
source_language: zh
entry_language: zh
published: "2026-11-30"
read_date: "2026-12-02"
authors: ["周彦充"]
topics: ["Cognitive Science", "Large Language Models", "Writing"]
tags: ["personal-knowledge-management", "context-rot", "information-retrieval"]
source_access: full
---

# Reading guide

先读第 02 节的半年实践，留意作者如何为个人笔记和 AI 草稿设置不同的写入权限。再读第 03 节，把经常发生的任务理解成查找和更新笔记的入口。最后回看第 01 节的证据。生成效应和长上下文实验各自解释了一类成本，双库和目录结构的成效主要来自作者的个人经验。如果只改变写入权限、保持检索入口不变，几周后找到并复用一条可靠笔记的时间会缩短多少？

## 生成效应衡量的是记忆表现

<!-- x-read-anchor {"heading":"","passage":"他们发现了生成效应"} -->

Slamecka 和 Graf 比较了参与者根据线索生成词语与直接阅读词语后的记忆表现。将这个结果用于笔记实践，可以尝试合上原文再写下自己的理解，几天后检查能否准确复述。原始资料的价值还可以用另一套指标衡量，例如需要核对数字或出处时能否找回证据。[Slamecka 与 Graf 的论文](https://doi.org/10.1037/0278-7393.4.6.592)

## 档案规模与请求上下文要分别测量

<!-- x-read-anchor {"heading":"","passage":"他们找了 18 个主流大模型"} -->

Chroma 改变模型实际接收的输入长度，并测试干扰项及目标与查询的相似程度。用检索增强生成（RAG）时，可以先测正确证据进入候选集合的比例，再固定正确证据，改变送入模型的干扰文本以测回答准确率。第一项反映检索器能否找回证据，第二项反映模型能否在干扰下利用证据。[Chroma 技术报告](https://www.trychroma.com/research/context-rot)

## 分库的收益来自保留审核权

<!-- x-read-anchor {"heading":"","passage":"AI 只能读取，绝对不能写入"} -->

作者的做法让 AI 继续生成大量候选材料，同时把哪些内容值得长期维护的决定留给人。目录是这种权限安排的一个实现。落地时要看 AI 进程实际持有的写权限，以及搜索结果能否辨认草稿与已审核笔记。若搜索默认混排，两类文件即使分开存放，也仍会争夺同一个检索入口。

## 文件夹数量取决于任务和查找方式

<!-- x-read-anchor {"heading":"","passage":"尼尔森·考恩"} -->

Cowan 讨论的是在限制复述和重新组块等条件下，短时记忆能同时保持多少信息组块。文件夹和链接可在屏幕上反复查看，适合用重复任务中的查找耗时和找回率评估。如果笔记横跨写作和研究两个场景，可以保留单一正文，用链接从两个任务入口访问，减少重复维护。[Cowan 的论文](https://doi.org/10.1017/S0140525X01003922)
