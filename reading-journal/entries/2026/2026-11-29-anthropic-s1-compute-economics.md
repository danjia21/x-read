---
format: notes-v1
title: "读 Anthropic S-1：按量收入、算力交付与现金流"
source_title: "刚刚，Anthropic公开招股书：史上最大IPO，半年狂揽163亿美元"
source_url: "https://mp.weixin.qq.com/s/J6cMP04Q9FtmoMPKirKmyQ"
source_language: zh
entry_language: zh
published: "2026-10-27"
read_date: "2026-11-29"
authors: ["机器之心编辑部"]
topics: ["AI Industry", "AI Infrastructure", "Financial Markets", "Corporate Governance"]
tags: ["anthropic", "ipo", "compute-commitments", "usage-based-pricing"]
source_access: full
---

# Reading guide

先读收入和算力两节，再看治理与估值。文章提出的问题是，Claude 的企业用量增长能否覆盖提前锁定的基础设施支出。初版 S-1 的收入、经营费用和现金流表提供了最直接的证据。客户净收入留存率取决于基期和客户组合，媒体加总的算力合同也混合了不同付款条件。最后用正式招股书校对报道时的发行预期。下一批算力交付后，如果每个成功任务消耗的 token 继续下降，新增任务量能否填补新增容量并维持经营利润率？

## 900% 留存率反映基期队列的收入扩张

<!-- x-read-anchor {"heading":"","passage":"净收入留存率（NRR）达到了惊人的 900%"} -->

基期三个月贡献至少 1 美元的客户即可入组，Claude Pro 和 Max 订阅者除外。分母因此包含当时用量很小、后来扩大调用的客户，收入又按金额加总，少数扩张幅度大的客户就能抬高整体比率。要检验扩张是否普遍，可按基期消费规模重新分组，同时看续用客户比例和组内消费分布。[S-1 的指标定义与风险披露](https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm)

## 总算力费用率包含交付时点和利用率的影响

<!-- x-read-anchor {"heading":"","passage":"降到收入的 48%"} -->

公司用共享容量池承载研究、模型开发、对外服务和内部使用。收入增长快于已交付的算力费用，足以推低这一比率，即使每个推理任务的边际成本没有变化。S-1 也指出新容量上线时，费用可能先于相关收入确认。分析推理经济性还需要分工作负载的利用率、每个成功任务的成本和实际收费。[S-1 的季度趋势与算力成本说明](https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm)

## 净亏损与现金流要用营运资本衔接

<!-- x-read-anchor {"heading":"","passage":"可转债、衍生负债及 SAFEs 等金融工具的公允价值变动"} -->

S-1 的现金流表将金融工具重估加回之后，还要调整客户回款和供应商付款时点等营运资本变化。2026 年上半年经营活动净流入约 39 亿美元。要判断业务能否自筹新增容量，还得看资本开支、预付款与租赁付款的时间表。[S-1 的流动性分析与合并现金流量表](https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm)

## 算力合同需要按年度和付款条件拆开

<!-- x-read-anchor {"heading":"基础设施成本","passage":"招股书汇总总额的那一栏还空着"} -->

合同上限、最低付款和未来采购估计的确定性不同。可先以财务附注中 6 月末后新增和修改协议约 2450 亿美元的最低付款义务为起点，标出其中附条件的部分，再用逐年交付和付款安排估算现金需求。供应商同时参与融资时，采购付款与融资流入也各有触发条件。[S-1 的流动性分析及期后事项附注](https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm)

## 创始人表决权与信托董事席位分别计算

<!-- x-read-anchor {"heading":"上市不交控制权","passage":""} -->

Class F 对提交一般股东表决的事项拥有固定的 50.1% 表决权，在该权利存续期间，新增 Class A 股不会把它稀释到半数以下。长期公益信托通过 Class T 选举特定董事。判断 IPO 后谁可以影响董事会席位和重大股东决议，要分别看两类股份的权利及终止条件。[S-1 的股本结构说明](https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm)

## 用最终发行文件校对报道时的估值预期

<!-- x-read-anchor {"heading":"估值最高 2 万亿美元","passage":""} -->

11 月的正式招股书给出每股 83 美元，基础公开发行 9.8 亿股，对应约 813 亿美元的公开发行总额，其中包括老股出售。公告确认承销商全额行使超额配售权，公开发行总额据此约为 935 亿美元。公司实际净融资还涉及老股出售所得归属、承销费用及同期私募，按正式招股书披露的发行后总股数、以发行价计算，股权市值约为 1.11 万亿美元，低于报道所引的区间。[正式招股书](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm) · [公司交割公告](https://www.anthropic.com/news/ipo-close)
