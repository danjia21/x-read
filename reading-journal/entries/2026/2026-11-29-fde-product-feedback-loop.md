---
format: notes-v1
title: "FDE 的交付经验如何进入产品"
source_title: "年薪百万的FDE，我认识的人里一个都没拿到"
source_url: "https://mp.weixin.qq.com/s/GpdE4EaRcg4IFhpBEYh8AQ"
source_language: zh
entry_language: zh
published: "2026-10-13"
read_date: "2026-11-29"
authors: ["吕昊俣"]
topics: ["Software Engineering", "AI Industry"]
tags: ["forward-deployed-engineering", "enterprise-ai", "product-development"]
source_access: partial
access_note: "已读取完整文字正文。抓取结果只保留了正文插图的链接，未核读图中文字和图表细节。"
---

# Reading guide

先读第 2 节的现场分工，再看第 4.3 节和结尾，理解作者为何把下一次同类交付的成本当作检验标准。第 3 节接着追问 AI 缩短原型周期之后，哪些生产工作仍由现场团队承担。Palantir 的公开材料支持现场反馈与核心产品团队协作这一组织做法。文章的薪酬轶事和培训比例缺少可核查的抽样口径。交付团队撤出后，客户能独立处理哪一种原先需要驻场工程师解决的变更？

## 现场探索需要明确的产品接口

<!-- x-read-anchor {"heading":"","passage":"一种叫 Echo（嵌入式分析师）"} -->

Echo 和 Delta 可以理解为两项需要协作的职责。现场人员要把不同使用者的工作目标转成可复现的场景，核心产品团队才能判断哪些需求值得固化为平台能力。一个可交接的反馈项可以附上最小复现、权限约束和验收条件，让接手团队判断问题来自租户配置还是平台本身。Palantir 对组织实践的描述也明确提到核心工程团队参与提炼现场反馈。见 [Palantir Architecture Center](https://www.palantir.com/docs/foundry/architecture-center)。

## 验收时衡量原型之外的工时

<!-- x-read-anchor {"heading":"","passage":"AI能解决的问题仍然只占整个链路的一小部分"} -->

可以分别记录首个可演示版本与生产验收耗时。前者受代码生成速度影响，后者还受数据授权、异常样本积累、业务责任划分和回滚演练约束。按阶段记录返工工时，有助于定位主要成本究竟发生在实现、验收还是上线后的维护。

## 复用收益需要可比的交付样本

<!-- x-read-anchor {"heading":"","passage":"下一个同类客户的交付成本"} -->

比较同类客户时，可以按数据源数量、权限模型与验收要求分组，把维护平台共用组件的成本也算入。否则，后一个客户的数据更整齐，或者交付团队接手了更多长期支持工作，都会扭曲对现场经验复用的判断。Palantir 披露的 2026 年第二季度 157% 净美元留存率反映了原有客户群的收入变化。公司财务指标无法直接估算单次交付的复用收益。见 [Palantir 2026 年第二季度业务报告](https://investors.palantir.com/files/Palantir%20-%20Q2%202026%20Business%20Update.pdf)。

## 客户接手与厂商复用需要各自验证

<!-- x-read-anchor {"heading":"","passage":"70% 的企业可能在 2028 年放弃"} -->

Gartner 的 70% 预测限定于企业放弃由供应商 FDE 构建的 agentic AI。其新闻稿还提出另一项预测，即到 2028 年，能把共性需求纳入厂商核心产品的 FDE 项目不足两成。前一个问题可以通过由客户团队独立完成一次发布来检验，后一个可以追踪已有平台能力在下一次部署中替代了多少定制工作。两项指标对应不同的受益方和责任人。见 [Gartner 原始新闻稿](https://www.gartner.com/en/newsroom/press-releases/2026-09-29-gartner-predicts-70-percent-of-enterprises-will-abandon-agentic-ai-built-by-vendor-forward-deployed-engineering-by-2028)。
