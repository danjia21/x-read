---
format: notes-v1
title: "Gemini 4 Neon 与 Step 5：一次可验收交付值多少钱"
source_title: "Gemini 4 Neon 和 Step 5 是今年最大的黑马了。"
source_url: "https://mp.weixin.qq.com/s/US6nR0rUd0c8XFWHrpgScQ"
source_language: zh
entry_language: zh
published: "2026-12-01"
read_date: "2026-12-01"
authors: ["阿颖"]
topics: ["Large Language Models", "Model Evaluation", "AI Industry"]
tags: ["gemini-4-neon", "step-5", "inference-cost", "agent-evaluation"]
source_access: partial
access_note: "已读取完整正文及配图链接；未核阅配图内容及文中提到的视频演示。"
---

# Reading guide

阿颖用 Gemini 4 Neon 和 Step 5 提出一个关于模型采购的假设：一项高频任务一旦有多个模型能胜任，等待时间、返工和交付成本就可能比榜单上多拿几分更影响选型。先读帕累托前沿一段，明确比较所用的任务分布和推理配置，再读螺旋翻页案例，看看作者怎样把主观的动效评价变成可复测的行为。案例提供了具体的验收线索，但缺少对照和重复试验，市场份额的推论也还需要采用数据支持。对自己的任务流，哪些可观测信号足以判断何时值得把任务升级到更贵的模型？

## 前沿上的一个点对应一套推理配置

<!-- x-read-anchor {"heading":"","passage":"帕累托前沿（Pareto Frontier）"} -->

Google 在 Vals Index 上报告 Neon 的质量与每任务成本处在前沿，并分别给出 high 和 xhigh 档的比较。换一个任务集、推理档或缓存命中率，成本与通过率都可能移动。用于选型时，可以把候选项定义为模型、推理档、工具配置和重试策略的组合，比较达到同一验收门槛所需的总费用和尾部等待时间。终止或转人工的尝试也计入成本，否则失败较多的组合会显得便宜。[Google 发布说明](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)

## 稀疏激活量和服务延迟之间还有一层部署

<!-- x-read-anchor {"heading":"","passage":"每个 Token 只激活 27B 参数"} -->

阶跃公开的 Preview 模型卡给出了 600B 总参数和 27B 每 token 激活参数。总量关系到权重驻留和跨设备部署，激活量只约束单步所用计算的一部分。专家通信、上下文长度、批处理和生成步数都会改变用户实际等待的时间。文章把 Preview 的规格用于正式版描述，此处可核实的官方数字来自 Preview。文中的 Neon 参数规模则来自社区反推，缺少服务配置时，仅凭吞吐难以识别参数量。[阶跃 Preview 模型卡](https://huggingface.co/stepfun-ai/Step-5-Preview-BF16)

## 把「第一稿好用」拆成可观测结果

<!-- x-read-anchor {"heading":"","passage":"螺旋式翻页的 3D 卡片效果"} -->

翻页案例的价值在于给出了可复现的交互条件：单张切换、松手后的惯性停靠、反向滚动时换向。可将这些条件写成固定的输入序列，并把视觉评价留给独立评分。用同一浏览器工具、相同时间预算和多次独立运行记录首轮通过率，再记录修复到验收的人工时间，才能估计作者关注的交付下限。文中的演示记录了成功轨迹，尚不足以估计失败率。
