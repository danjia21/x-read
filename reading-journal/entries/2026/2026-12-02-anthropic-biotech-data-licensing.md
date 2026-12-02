---
format: notes-v1
title: "药企为何对 Anthropic 的训练数据授权持保留态度"
source_title: "药企，正在集体拒绝Anthropic！"
source_url: "https://mp.weixin.qq.com/s/4PhWJxZmcXawBFW5lBTwfQ"
source_language: zh
entry_language: zh
published: "2026-12-02"
read_date: "2026-12-02"
authors: ["智药局"]
topics: ["AI Industry", "Data Governance"]
tags: ["anthropic", "biotech", "data-licensing"]
source_access: full
---

# Reading guide

先看 Relation 和 Noetik 对数据授权的顾虑，再用 Generate 和诺和诺德的合作对照。文章最值得追问的是数据的用途和期限：同一家模型厂商既能帮药企提高研发效率，也在经营自己的研发项目，训练授权因此会改变双方未来的议价能力。公开公告可以确认合作范围与部分付款结构，拒绝报价和对未来竞争的判断主要来自报道转述。若一批数据已经影响了后续模型版本，授权到期时，双方能用什么证据核验用途限制仍然有效？

## 数据价值取决于记录了哪些失败

<!-- x-read-anchor {"heading":"最缺的那块拼图—数据","passage":""} -->

论文和内部记录往往对应不同的抽样过程。哪些项目会发表，取决于结果、经费和项目取舍，因而公开资料中的成功率很难直接用于校准下一项决策。内部记录的增量价值取决于它是否保留比较所需的上下文，例如当时采用的判断标准以及项目因何停止。缺少这些上下文时，扩充样本仍可能把商业取舍误学成科学结论。

## 里程碑款对应研发收益

<!-- x-read-anchor {"heading":"卖给药企，也不卖给AI公司","passage":"交易总额最高可达17亿美元"} -->

Relation 的公告把 5,500 万美元的首付款、股权投资及研发经费合计列示，另列最高 17 亿美元里程碑款和分级销售提成。诺华取得合作产出靶点的全球开发与商业化权利。交易价值随管线推进而兑现，公告中的金额适合用来理解风险与收益怎么分担。要把它作为训练数据授权的估值参照，还需要知道授权用途与实际付款条件。[Relation 的合作公告](https://www.globenewswire.com/news-release/2025/12/09/3202076/0/en/Relation-announces-strategic-collaboration-with-Novartis-to-advance-therapeutics-for-atopic-diseases.html)

## 产品试用与数据授权是两个决策

<!-- x-read-anchor {"heading":"也有人选择上船","passage":""} -->

诺和诺德的公告称，双方将先在特定研发工作流中试用 Claude Science，并把数据治理纳入合作设计。公告披露了应用范围，训练复用条款仍需从合同确认。类似地，Anthropic 公开披露了六项研发合作及内部研发项目，因此供应商向下游延伸的担忧有具体背景。仅凭这些公开材料，仍无法判断各家伙伴的数据是否进入通用模型。[诺和诺德的合作公告](https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=916768) · [Anthropic 的研发进展](https://www.anthropic.com/research/early-progress-drug-development)
