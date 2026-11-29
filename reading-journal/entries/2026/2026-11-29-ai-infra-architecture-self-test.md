---
format: notes-v1
title: "AI Infra 架构自测：通信、显存与推理延迟"
source_title: "你能考几分？2026 大厂 AI Infra 架构师摸底测试（满分 100 分）"
source_url: "https://mp.weixin.qq.com/s/-HVWOHX6ymSaxI_1sYL0oA"
source_language: zh
entry_language: zh
published: "2026-10-28"
read_date: "2026-11-29"
authors: ["charts"]
topics: ["AI Infrastructure", "AI Hardware", "Distributed Systems"]
tags: ["tensor-parallelism", "kv-cache", "llm-serving", "expert-parallelism"]
source_access: full
---

# Reading guide

这套题的主线是从硬件资源和数据路径推导系统行为，覆盖 GPU 拓扑、训练通信、推理调度和容器内存。建议先做第 2 节的通信次数与 KV Cache 容量题，再读第 4 节的简答题，把每个结论补成可测量的假设。给定张量形状和精度后，容量可以直接算出。跨机吞吐、尾延迟和岗位段位都需要各自的实测或校准数据，公开题面只给出了分档和另行获取题解的方式。值得追问的是：同一套请求负载下，增加跨机带宽到什么程度，Prefill–Decode 分离才会比同池的 Chunked Prefill 服务更多同时满足 TTFT 和 TPOT 目标的请求？

## 容器限额也约束权重文件的缓存页

<!-- x-read-anchor {"heading":"01. 判断题（共10题·共10分）","passage":"Page Cache（文件页缓存）"} -->

用 cgroup v2 排查权重加载期间的主机内存压力时，把 `memory.stat` 的 `file`、`shmem` 与 `anon` 拆开看，结合 `memory.events` 的 `max` 和 `oom_kill` 判断限额是否实际触发。文件页可以回收，持续读入和反复缺页仍可能拖慢冷启动。如果回收无法为新的内存申请腾出空间，cgroup 仍可能触发 OOM。[Linux cgroup v2 内核文档](https://www.kernel.org/doc/html/latest/admin-guide/cgroup-v2.html#memory)

## KV 有效载荷与分配器占用需要分别估算

<!-- x-read-anchor {"heading":"02. 单选题（共10题·共20分）","passage":"仅单条请求的 KV Cache 理论占用显存"} -->

题设下，全部 80 层的 K 和 V 合计每 token 320 KiB，8,192 token 共 2.50 GiB，按十进制约 2.68 GB。这个数可作为未量化缓存的有效载荷基线。要估单卡容量，还得看 TP 如何分派或复制 KV heads，并计入块表、对齐和尾块空槽。PagedAttention 消除了等大块池中的 KV 外部碎片，序列最后一块仍可能有未用槽位。[PagedAttention 论文](https://arxiv.org/abs/2309.06180)

## 集合通信按迭代计数，按负载估算线速开销

<!-- x-read-anchor {"heading":"02. 单选题（共10题·共20分）","passage":"每张参与卡理论上需要执行多少次全局通信同步"} -->

经典 Megatron-LM 的 Attention 输出和 MLP 输出各需一次 TP 组内归约，因此 80 层对应每次前向的 160 次层内 AllReduce。批量解码时，一轮集合通信可覆盖整批活跃请求。若实现把一次归约改成 ReduceScatter 和 AllGather，分析器会记录两次调用。每次经典 AllReduce 的逻辑张量大小约为 `B × S × H × 元素字节数`。实际链路流量和延迟还随 TP 组规模、算法及拓扑变化。[Megatron-LM 论文 §3](https://arxiv.org/html/1909.08053)

## 分离部署要计入 KV 交接与两端排队

<!-- x-read-anchor {"heading":"04. 简答题（共20题·共40分）","passage":"PD）分离架构的核心设计动机"} -->

对同一流量回放，分别记录 Prefill 排队、计算、KV 交接和 Decode 排队，再对照同池 Chunked Prefill 的迭代调度数据。分离使两段可独立扩缩并减少互相干扰，但交接成本随有效 KV 字节数与链路争用增长。只有把实际传输范围、可与计算重叠的时间以及两端排队都纳入，才能判断吞吐提升是否发生在给定 TTFT 和 TPOT 目标之内。[DistServe](https://arxiv.org/abs/2401.09670)

## 分层 All-to-All 节省的是跨节点的重复副本

<!-- x-read-anchor {"heading":"04. 简答题（共20题·共40分）","passage":"两级分层 All-to-All"} -->

DeepSeek-V3 报告描述的路由先限制每个 token 命中的节点数。跨机发送到目标节点后，由节点内 NVLink 转发给承载目标专家的 GPU。于是同一 token 在同一目标节点上激活多位专家时，可以共享跨机传输。能否隐藏通信仍取决于路由偏斜、两层带宽和转发重叠度。评估时应看每节点流量与最慢 rank 的完成时间。[DeepSeek-V3 技术报告 §3.2.2](https://arxiv.org/html/2412.19437v2#S3.SS2.SSS2)
