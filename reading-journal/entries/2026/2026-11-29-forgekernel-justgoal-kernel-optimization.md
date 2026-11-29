---
format: notes-v1
title: "ForgeKernel 与 JustGoal：单形状调优和全负载覆盖"
source_title: "华为三张算子榜被AI「屠」了！"
source_url: "https://mp.weixin.qq.com/s/jpknDSz9hhhniNs8U0uJjg"
source_language: zh
entry_language: zh
published: "2026-10-27"
read_date: "2026-11-29"
authors: ["让你更懂AI的"]
topics: ["AI Agents", "AI Infrastructure", "Model Evaluation"]
tags: ["kernel-optimization", "justgoal", "forgekernel", "cannbench"]
source_access: full
---

# Reading guide

先读 JustGoal 一节，再回看 ForgeKernel 的榜单。文章的核心判断是，基础模型已经能自行选择算子优化策略，专用 harness 的收益需要重新测量。最有解释力的证据在 JustGoal 预印本 §4.4：同一个 Fable 5.1 在单形状任务中用极简方案略占优，要求一次运行覆盖整个负载集合时，复现的 KDA-0.5 harness 则拉开差距。榜单提供了跨硬件的结果，文中的长训案例来自团队自述。若锁定搜索预算和精度验收规则，按真实形状频率加权后，哪种 harness 能给出较低的端到端延迟？[JustGoal 预印本](https://arxiv.org/abs/2610.36434)

## 榜单分数要连同归一化基线解读

<!-- x-read-anchor {"heading":"","passage":"双榜第一的含金量"} -->

SOL Score 衡量候选实现缩小了多少从评测基线到硬件理论延迟下界的差距。理论下界和基线延迟都会随任务变化，两个 SOL 分数之差无法直接换算成延迟的百分比变化。昇腾各榜的加速比也各自依赖测试集合和基线。跨榜成绩支持同一个搜索流程适配多种工具链，判断某个硬件平台上的收益仍需看同一配置下的延迟。[NVIDIA 评分方法](https://research.nvidia.com/benchmarks/sol-execbench/blog/introducing-sol-execbench) · [CANNBench 评测环境](https://gitcode.com/cann/cann-bench/blob/221b7c6d442556cb696104e6608db634c867536f/docker/eval/README.md)

## 调优时的自测与提交后的验收

<!-- x-read-anchor {"heading":"","passage":"提示词很短，正确性检查却没有简化"} -->

预印本把两阶段分开。生成时，JustGoal 由模型搭建自测，提示建议用参考实现相对朴素 FP32 实现的误差乘以一个系数来设容差。生成结束后，作者用独立评测按 FA4 或 FlashInfer-Bench 的标准验收。Fable 5.1 在四个核心算子的单形状复测中通过 12/12，但其他七个算子通过 22/26。报告性能时同时看通过率，才能分辨搜索找到了更快的正确实现，还是只有速度占优的样本进入汇总。[JustGoal §3、§4.5](https://arxiv.org/pdf/2610.36434)

## 同一模型下，任务范围会改变排序

<!-- x-read-anchor {"heading":"","passage":"极简 Goal 模式生成的 Kernel 已经超过了 KDA-0.5"} -->

文章这里比较的是公开发布的 KDA kernel。要衡量 harness 的影响，可读预印本表 2。固定 Fable 5.1 时，单形状下 JustGoal 和复现的 KDA-0.5 的几何平均加速比分别为 1.18× 和 1.12×。全负载覆盖下分别为 0.71× 和 0.97×，即使允许按形状分派，两者也都低于同一组参考实现。研究只在 Fable 5.1 上跑了完整的 2×2 对照，无法把全负载下的相对优势归因于某一个组件。[JustGoal §4.3–4.5](https://arxiv.org/pdf/2610.36434)

## 长训通过后，还要测训练步耗时

<!-- x-read-anchor {"heading":"","passage":"MiniCPM 5 0.9B 的长训测试"} -->

接入训练框架并完成长训，考察的是基准测试以外的兼容性和稳定性。判断训练提速还需要固定模型、并行配置和精度策略，测量每步耗时，以及算子加速是否改变了计算与通信的重叠。若该算子原本已被通信掩盖，设备上的微秒级改进可能很少体现在吞吐上。
