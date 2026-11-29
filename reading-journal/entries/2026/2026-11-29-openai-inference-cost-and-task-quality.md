---
format: notes-v1
title: "从 GPT-6.2 降价看长任务的完成成本"
source_title: "OpenAI怎么就突然撑不住了？"
source_url: "https://mp.weixin.qq.com/s/FGeE-3riFtdm_M9hcbrjQg"
source_language: zh
entry_language: zh
published: "2026-11-26"
read_date: "2026-11-29"
authors: ["坚少"]
topics: ["AI Industry", "Large Language Models", "Model Evaluation"]
tags: ["gpt-6-2", "inference-cost", "long-horizon-tasks"]
source_access: full
---

# Reading guide

先读第 04 节，再回到第 02 节。文章最值得检验的判断是，模型服务即使降低单次调用成本，也可能因中断、重试和人工返工而抬高任务的完成成本。第 02 节列出了值得复测的长任务症状。官方公告可核对 Astra 的 API 降价，招股书可核对 Anthropic 的季度数据。文中对 OpenAI 现金续航和生产推理预算的解释仍缺少直接证据。在固定任务和验收标准下，新版本能否以更低的总成本维持长任务的完成率？

## 现金续航取决于现金流和付款时点
<!-- x-read-anchor {"heading":"经营数据里藏着的窟窿","passage":""} -->

估算现金续航期需要期初可动用现金、融资到账日、资本开支和算力合同的付款时间表。调整后营业亏损可能排除某些费用，也受费用确认时点影响，直接拿它外推月度净现金消耗会混淆两个口径。文中没有给出支持其续航估计的现金流明细。

## 把输出中断与推理预算分开验证
<!-- x-read-anchor {"heading":"产品翻车的根由","passage":""} -->

OpenAI 公告中的两项降价适用于 GPT‑6.2 Astra 相对 GPT‑6 Astra 的标准 API 费率，Sol 沿用 GPT‑6.1 Sol 的费率。要检验文章的推理预算假设，可以在同一产品入口固定任务、工具、超时和最大输出长度，记录终止状态，再改变推理档位做配对复测。报告写得短、触及 token 上限、工具流程提前结束，对应不同的故障信号。 [OpenAI 发布公告](https://openai.com/index/introducing-gpt-6-2-astra-sol/)

## 对齐财务口径与评测配置
<!-- x-read-anchor {"heading":"竞品的步步紧逼","passage":""} -->

Anthropic 招股书支持第三季度 170 亿美元营收和 5.67 亿美元营业亏损。公司公告也确认了 11 月 19 日在纳斯达克开始交易。做跨公司对比时，应先将文中 OpenAI 的调整后营业亏损调节到同一口径。Google 公告确认 Neon 提供百万 token 上下文，但其公布的 SWE-sweep 得分在两个执行框架中分别为 12.8% 和 39.0%。这样的差距说明，横向比较要逐项核对工具配置和推理档位。 [Anthropic 招股书](https://ipo.anthropic.com/documents/us/prospectus.pdf) · [Anthropic 上市公告](https://www.anthropic.com/news/ipo-close) · [Google 发布公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)

## 按验收通过的任务计成本
<!-- x-read-anchor {"heading":"大模型降本的真实陷阱","passage":""} -->

用同一批任务，把首轮调用、失败重试和人工修订的总成本除以通过验收的任务数，并同时报告完成率与尾部延迟。代码任务可按测试通过和改动范围验收，长报告可抽检证据覆盖与引用正确性。按任务长度分桶能看出平均费用下降时，最耗时的一批任务是否反而变贵。
