---
format: notes-v1
title: "从 Tensor Core 指令吞吐到实际应用性能"
source_title: "英伟达GPU隐藏算力被开源解锁！不改官方驱动，RTX 4090吞吐翻倍"
source_url: "https://mp.weixin.qq.com/s/UUR-hbnGG6b8TXOdqNDnqQ"
source_language: zh
entry_language: zh
published: "2026-10-26"
read_date: "2026-11-29"
authors: ["机器之心编辑部"]
topics: ["AI Infrastructure", "AI Hardware"]
tags: ["nvidia", "tensor-cores", "gemm", "benchmarking"]
source_access: full
---

# Reading guide

先看 RTX 4090 的配对复测，再对照同卡的 cuBLAS 和 RTX 30 系列的 vLLM 结果。文章证据最强的是特定输入精度与累加精度组合下，Tensor Core 指令吞吐接近翻倍。GEMM 的收益随形状和数据类型变化，推理收益还取决于 prefill 与 decode 各自的瓶颈。Turing 和 Windows 案例扩大了已观测范围，样本仍集中在少数板卡和软硬件组合。对于一个具体模型和请求分布，有多少基线 GPU 时间落在能受益的 kernel 上？

## 用相同输入精度的对照定位瓶颈

<!-- x-read-anchor {"heading":"RTX 4090 算力翻倍","passage":"INT8 运算吞吐率基本维持"} -->

在独立复测中，换用 FP16 累加的对照，输入仍是 FP16，速率却几乎不变。与此同时，FP32 累加的 FP16、BF16 和另一个独立探针测得的 TF32 都接近两倍。这个模式支持选择性发射限速的解释，也减少了把提升归因于全卡频率变化的可能。每种模式的五次计时只构成一组配对实验，证据适用于这张卡及其测试环境。[配对复测的指令测试](https://github.com/JustAResearcher/gpu-unlock-ada/blob/main/docs/evidence/rtx4090-pr1-matched/README.md#instruction-throughput)

## 同尺寸的 GEMM 也可能走不同的执行路径

<!-- x-read-anchor {"heading":"RTX 4090 算力翻倍","passage":"在 4096×4096 的测试中"} -->

配对复测里，4096³ 的 FP16 GEMM 提升约 34%，BF16 结果几乎持平。只看形状和元素字节数，两者名义算术强度相同。要解释这个落差，还需核对 cuBLAS 实际选择的 kernel，再看 tile、活跃 warp、Tensor Core 利用率和访存计数。现有吞吐数据足以指出差异，具体瓶颈仍待定位。[配对复测的 GEMM 测量](https://github.com/JustAResearcher/gpu-unlock-ada/blob/main/docs/evidence/rtx4090-pr1-matched/README.md#cublas-gemm-throughput) · [NVIDIA 的 GEMM 性能说明](https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html)

## Prefill 的收益随请求形状变化

<!-- x-read-anchor {"heading":"RTX 30 系列同样算力暴涨","passage":"逐 Token 生成速度都没有明显变化"} -->

较长的 prefill 能在多个 token 间摊薄权重读取成本。低批量 decode 每步可复用权重的 token 更少，且还有 KV cache 流量。文章中的阶段差异与这一机制相符，但连续批处理会改变 decode 的算术强度，长上下文也会改变注意力开销。比较推理结果时，应同时记录 prompt 长度、并发和输出长度，并分别测量首 token 延迟与生成吞吐。[NVIDIA 的算术强度分析](https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html#math-mem-bounds)

## 板卡证据和软件兼容性需要分别验证

<!-- x-read-anchor {"heading":"Windows 11 也有人成功了","passage":""} -->

Windows 样本提供了一个 AD103 配置下的可行性观察。若要把结果推广到零售卡，最直接的后续证据是标准显存板卡上的同卡配对测试，并记录板卡、驱动与固件版本。Turing 的两个样本也宜按测试层级理解。标准显存卡上的 MMA 复测补强了 TU102 指令层结果，扩容卡上的 GEMM 则反映该卡及其库配置下的收益。
