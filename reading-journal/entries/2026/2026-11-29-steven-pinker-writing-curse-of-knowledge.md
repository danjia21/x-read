---
format: notes-v1
title: "Steven Pinker 谈知识诅咒与 AI 文风"
source_title: "哈佛教授 Steven Pinker 谈写作：为什么大多数人写不好，AI 也写得如此平庸｜How I Write"
source_url: "https://mp.weixin.qq.com/s/4grGWPn9Jj7ZiJNPvOYMuQ"
source_language: zh
entry_language: zh
published: "2026-08-10"
read_date: "2026-11-29"
authors: ["BeyondTheContent"]
topics: ["Cognitive Science", "Writing", "Large Language Models"]
tags: ["steven-pinker", "curse-of-knowledge", "technical-writing", "style-diversity"]
source_access: full
---

# Reading guide

Pinker 把写作中的一类失败归因于作者高估了读者的先验知识。先读第一、三节，把试读理解成一次检查：读者能否用文中已有的信息重建论证？再连读第四、七节，看哪些细节值得占用篇幅。末节提出了两个证据强度不同的问题。语言模型展示了大规模训练可以获得哪些语言能力，而用「平均脸」解释默认文风仍是比喻。用同一篇技术稿让同行和邻域研究者分别复述，他们会在哪一步补进不同的隐含前提？

## 让试读者复述推理

<!-- x-read-anchor {"heading":"一、坏文章为什么如此常见：真正的问题不是傲慢，而是不知道读者不知道什么","passage":"所以最后必须把稿子交给别人"} -->

试读时可以请读者指出哪句话把实验结果与结论连起来，再请作者指出他原来预期读者会补上的那一步。两者的偏差比「这段通顺吗」更容易定位遗漏。Camerer 等人在经济实验中观察到，信息较多的一方难以撇开私有信息来预测另一方的判断。访谈把这一机制类推到写作，试读则是针对目标受众的一次直接检验。[Camerer、Loewenstein 与 Weber](https://www.cmu.edu/dietrich/sds/docs/loewenstein/CurseknowledgeEconSet.pdf)

## 用边界案例给概括定范围

<!-- x-read-anchor {"heading":"四、概括与例子必须成对出现：一个负责压缩，一个负责提供上下文","passage":"上下文与压缩之间的权衡"} -->

技术写作可以用一对只差关键条件的例子检验一句概括。比如报告模型的长度泛化时，先给出超过训练长度但沿用同一模板的实例，再保持长度不变、换掉模板。如果后一种条件下结果大幅变化，读者就知道第一种结果支持的范围有多窄。

## 按读者的推理成本删改

<!-- x-read-anchor {"heading":"七、简洁为什么几乎总能改善文章：每一个多余词都让读者多做一次工作","passage":"若能用更短路径传递同一信息"} -->

删掉指标的分母可以省几个字，却迫使读者翻回表格，甚至误读成另一个指标。编辑论文时，可以优先删去反复宣布段落意图的句子，把篇幅留给会改变结论的比较对象、测量条件和适用范围。

## 将文风比喻变成可检验的问题

<!-- x-read-anchor {"heading":"八、AI 为什么写得清楚却平庸：平均化的风格，以及认知科学必须重新面对的事实","passage":"大模型的风格也许就是一种语言平均脸"} -->

「平均脸」可以具体化为不同输出之间的风格距离缩小。要定位原因，可在同一组题材和写作提示上比较同一底座的不同阶段，并分别操纵风格指令和采样设置，同时测量读者对清晰度的评分。Doshi 与 Hauser 的随机实验考察了一个相近的问题。能获得 GPT-4 构思的作者写出的短篇故事彼此更相似，同时得到更好的写作评分。该实验操纵的是人类作者能否获得构思，模型本身的默认文风需要单独测量。[Doshi 与 Hauser](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532/)

## 分开看能力和学习效率

<!-- x-read-anchor {"heading":"","passage":"儿童也不是被动接收大量文字"} -->

用训练语料折算儿童要听多少年，依赖输入单位和暴露速率等假设。儿童还能通过共同注意与互动获得词义线索。若想检验这些线索提高多少样本效率，可在匹配语言暴露量的条件下控制模型是否能观察指称对象及其变化，再测跨情境指称和组合泛化。
