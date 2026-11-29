---
format: notes-v1
title: "乔布斯 1995 年访谈：从研究原型到可用产品"
source_title: "“如果一个人的生活太狭窄，就很难做出伟大的东西。”｜重温乔布斯30年前的 “The Lost Interview” 《失落的访谈》"
source_url: "https://mp.weixin.qq.com/s/rdgD0wHDGvmktIn6eSw8-Q"
source_language: zh
entry_language: zh
published: "2026-08-23"
read_date: "2026-11-29"
authors: ["BeyondTheContent"]
topics: ["Software Engineering"]
tags: ["personal-computing", "product-development", "computing-history", "web"]
source_access: full
---

# Reading guide

这份中文译文记录的是乔布斯仍在经营 NeXT 时的判断。先读第 8–13 节，把 PARC 的原型、Lisa 的定价和 LaserWriter 的共享放在一起看：同一项技术能服务什么用户，取决于谁负担成本，以及还需要哪些产品一起工作。再读第 16–18 节，比较 NeXT 用框架降低应用开发成本的主张，与 Web 用开放协议降低发布成本的预期。访谈最扎实的是具体的产品取舍，Apple 人事冲突的归因和软件生产率的倍数则来自当事人的回忆与判断。今天评估一项原型时，哪项配套条件最值得先验证：价格、开发成本，还是进入用户工作流的路径？

## PARC 已经走到商用系统这一步

<!-- x-read-anchor {"heading":"Xerox 为什么失败：产品人被逐出决策中心","passage":""} -->

Xerox 自己的技术报告记载了从 Alto 到商用 Star 的延续，包括局域网、文件服务和激光打印。乔布斯讲的是 Xerox 没有借这些技术取得个人电脑市场的主导地位。Star 的存在把问题收窄到商用办公系统与大众个人电脑之间的市场转换。晋升机制是访谈提出的一种解释，单凭一次演示及其后果推不出这条因果链。[Xerox《Office Systems Technology》](https://bitsavers.computerhistory.org/pdf/xerox/sdd/OSD-R8203_Xerox_Office_Systems_Technology_Nov82.pdf)

## 改变售价需要重新设计生产系统

<!-- x-read-anchor {"heading":"怎样把愿景真正做出来：过程不是内容","passage":""} -->

Lisa 与 Macintosh 沿用同一款处理器，访谈却把预期销量、采购条件、工厂和渠道放进同一个设计问题。这里有个相互依赖的假设：目标售价需要规模才能实现，而规模又取决于目标售价能否触达足够多的买家。Mac 最终没有达到最初的价格目标，恰好说明了这种联动的约束。

## 共享改变了购买打印能力的成本

<!-- x-read-anchor {"heading":"桌面出版：Apple 怎样押注 Canon 与 Adobe","passage":""} -->

LaserWriter 的定价要放在整个工作流里看。PostScript 让应用以页面描述交付版面，打印机负责成像。AppleTalk 则让多台 Mac 分摊设备固定成本。两项互补能力加在一起，桌面排版才有了从屏幕到纸面的实用路径，也解释了为什么一台昂贵的外设可以拉动电脑需求。[Adobe《PostScript Language Reference》](https://www.adobe.com/jp/print/postscript/pdfs/PLRM.pdf)

## NeXT 把反复出现的界面工作移进框架

<!-- x-read-anchor {"heading":"NeXT：当终端用户越来越简单，开发者却越来越痛苦","passage":""} -->

把所谓十倍提速拆开，最容易验证的一项是应用团队省掉了多少重复的界面实现与连接工作。NeXTSTEP 留下的 Cocoa 谱系给了具体例子：AppKit 提供窗口和控件等现成组件，而 Interface Builder 把一部分界面搭建与连接工作交给工具。业务逻辑和集成工作能省多少，还要看应用。访谈没有给出用于衡量的任务集或比较基线。[Apple《Cocoa Fundamentals》](https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/CocoaFundamentals/WhatIsCocoa/WhatIsCocoa.html)

## 开放发布与获得分发是两件事

<!-- x-read-anchor {"heading":"1995 年谈 Web：十年以后，它会成为计算时代的定义性技术","passage":""} -->

CERN 在 1993 年公开释放了早期 Web 客户端、服务器和公共代码库，随后又以开放源码许可发布新版服务器。乔布斯关于独立创新的判断有这个具体制度背景。小公司因此可以用与大公司兼容的方式上线，至于用户怎样找到它、是否愿意交易，仍取决于协议之外的发现与信任机制。[CERN 的 Web 许可史](https://home.cern/science/computing/the-birth-of-the-web/licensing-web/)
