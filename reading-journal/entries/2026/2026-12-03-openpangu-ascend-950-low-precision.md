---
format: notes-v1
title: "昇腾 950 上的 openPangu：低精度训练、推理与生成式推荐"
source_title: "openPangu首发昇腾950低精度训练，全面解锁国产算力潜力"
source_url: "https://mp.weixin.qq.com/s/VvkPYChtTKFbShCbq68wrw"
source_language: zh
entry_language: zh
published: "2026-12-02"
read_date: "2026-12-03"
authors: ["关注AI的"]
topics: ["AI Infrastructure", "AI Hardware", "Distributed Systems"]
tags: ["openpangu", "ascend-950", "mxfp8", "moe", "generative-recommendation"]
source_access: full
---

# Reading guide

这篇报道用三个负载说明低精度矩阵乘如何转化为端到端收益。先读 505B MoE 的训练对照，再看推理中多轮 Agent 的前缀复用和单请求 Decode 的测试条件，最后读推荐系统如何把用户历史的 Prefill 移到请求到来前。训练部分给出了同并行配置下的吞吐对照及长程 Loss 轨迹；推理与推荐结果更依赖请求分布、缓存状态和部署条件。这些数字来自团队披露。若用同一套负载分别关闭量化、通信重叠和缓存复用，哪一项最能改善端到端尾延迟或每 token 成本？

## 分块缩放也约束权重布局

<!-- x-read-anchor {"heading":"MXFP8 与 BF16 混合计算，给不同模块分配合适的精度","passage":""} -->

[OCP MX 规范](https://www.opencompute.org/documents/ocp-microscaling-formats-mx-v1-0-spec-final-pdf)规定 MXFP8 每 32 个元素共享一个 scale。缩放向上取整会给极值留出余量，也可能让同块的小值更易下溢，所以应把下溢率与重构误差一起看。若前向和反向沿不同维度分块，转置会改变共享 scale 的元素分组，这解释了为何驻留两套量化权重、通信时只传当前方向的表示可以同时减少重复量化和流量。

## 长程轨迹对照的证据边界

<!-- x-read-anchor {"heading":"1T Token 训练，MXFP8 与 BF16 保持接近的收敛表现","passage":""} -->

文中报告平均相对 Loss 偏差为 0.16%，并在三个训练节点比较下游任务。这个组合能检验误差是否随训练积累到明显退化。判断略高的下游均分是否有意义，还需要评测方差、逐任务分数与多随机种子对照。MXFP4 那组对照针对权重量化感知训练，基线是 MXFP8，结论应限定在文中的量化范围及观测区间。

## 矩阵乘提速后，训练关键路径在哪里

<!-- x-read-anchor {"heading":"505B MoE 模型，FP8 训练性能提升 24%","passage":""} -->

计入量化后，专家分组矩阵乘约为原来的 1.83 倍，整网吞吐增幅为 24%。两者之间的差距提示要看专家通信、调度与计算重叠。文中在 MXFP8 配置内打开 MegaMoE 后，吞吐再提升 10.9%，对应的是另一组对照。复现实验需要明确两组对照的融合开关、tokens/s 和 MFU 的峰值口径，才能把收益归因到格式与流水线。

## 量化格式名与实际缓存字节数

<!-- x-read-anchor {"heading":"从 HiF8 到 MXFP4 全栈，率先推出 W4A4C4 协同量化方案","passage":""} -->

W4A4C4 描述主要数据路径的目标位宽。文中同时保留了 KV 的旋转分量及部分投影层的 BF16。若以 16 bit 为基线，单独把一段载荷变成 4 bit 可得到名义 4 倍压缩；整池预算还取决于高精度分量的比例、scale 和对齐开销。Code 与 Agent 的平均分差也需要逐任务分数来检验是否掩盖个别任务回退。

## 缓存命中衡量的是输入 token

<!-- x-read-anchor {"heading":"Prefill 优化，围绕 KV Cache 减少重复计算","passage":""} -->

93.74% 的分母是输入 token，长且高重复的前缀会对它有较大影响。4 QPS 的预热测试里，平均 TTFT 同时受缓存读取、排队和短 Prefill 图回放影响。按未命中 token 数和缓存位置分桶报告 TTFT 分位数，才能判断哪些请求正在受益，以及共享池读取何时比重算更贵。

## Decode 指标受并行与预测接受率约束

<!-- x-read-anchor {"heading":"Decode 优化，让单请求时延与多请求吞吐同时提升","passage":""} -->

8 卡单请求的 2.03 ms/token 与 32 卡长上下文吞吐对应不同并行策略和负载。两组都启用了 MTP7，单位输出 token 的成本会随候选接受长度变化。复测时可报告每轮接受 token 数、请求并发和输出长度分布，以判断 CCU 与融合算子的收益能否迁移到目标负载。

## 推荐侧时移 Prefill 的成本与收益

<!-- x-read-anchor {"heading":"架构特色：PD 时域分离，以「时间换效率」破 SLA 红线","passage":""} -->

提前生成用户 KV 缩短请求内的路径，也将计算和存储开销移到请求前。缓存有效性由用户历史和模型版本决定，用户刚产生新行为时还要考虑增量更新或重算。解读 128 beam 的时延数字时，应同时观察缓存新鲜度、冷请求的尾延迟和近线预计算消耗，这些因素决定策略在流量变化时是否仍然划算。
