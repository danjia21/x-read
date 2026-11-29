---
format: notes-v1
title: "Vidu S2 的流式回放训练、帧对齐编辑与交互延迟"
source_title: "实时编辑、实时互动视频双旗舰，Vidu S2发布即体验"
source_url: "https://mp.weixin.qq.com/s/pPbsRYvQDIKmds7wqDUSew"
source_language: zh
entry_language: zh
published: "2026-09-15"
read_date: "2026-11-29"
authors: ["关注AI的"]
topics: ["Video Generation", "Vision-Language Models", "Model Evaluation"]
tags: ["vidu-s2", "streaming-video", "video-editing", "self-replay-forcing"]
source_access: full
---

# Reading guide

先读 Self-Replay Forcing 和帧对齐注意力两节。前者解释生成端如何在训练中接触部署时会遇到的自生成历史，后者解释编辑端如何将输入运动与输出外观分别交给源帧和参考图。再看两阶段架构与 VLM 反馈，两者分别影响持续出帧速度和指令开始生效的时间。技术报告的公开基准为特定任务和比较对象提供了量化结果，长时质量曲线来自内部评测，连续交互中的响应尾延迟仍需专门测量。当角色快速运动且用户中途切换参考时，从输入到首个正确变化的延迟与身份漂移会如何随历史窗口变化？

## 跨块梯度的范围由回放窗口限定

<!-- x-read-anchor {"heading":"","passage":"让模型带着自己的错误复盘"} -->

报告中的 on-policy 指采样来自当前学生模型的推理轨迹。学生生成的块和 KV 缓存先停止梯度，回放时再给所选块独立加噪，并对窗口内各块施加 Distribution Matching Distillation（DMD）监督。后段损失能沿回放计算图影响窗口内较早的表示，窗口外由 rollout 继承的历史仍是固定条件。要判断增益从何而来，可以在相同 rollout 分布下分别消融重加噪和跨块梯度。[Vidu S2 技术报告 §2.2](https://arxiv.org/html/2609.11638#S2.SS2)

## 源视频的缓存开销与输出的时间依赖

<!-- x-read-anchor {"heading":"","passage":"像 P 图一样 P 视频，时间轴却不乱"} -->

帧对齐限制的是目标对源视频的可见范围。已消费的源帧可以退出缓存，目标侧仍能借助自身历史维持遮挡前后的外观。在人物快速转身、衣物被手臂遮住再显露时，需要分别检查姿态跟随与纹理回归，平均外观评分容易把这两种表现合在一起。[Vidu S2 技术报告 §3.2](https://arxiv.org/html/2609.11638#S3.SS2)

## 出帧率和控制响应需要各自计时

<!-- x-read-anchor {"heading":"","passage":"720p 实时如何成立"} -->

低分辨率 Backbone 承担主要生成成本，Refiner 做单步的高分辨率恢复。报告给出的 25–42 FPS 衡量持续产出速度。要评估现场换装，可从参考图提交开始计时，直到新服装首次稳定出现。分块等待、参考图编码、VLM 决策及播放缓冲都可能进入这条路径，即使输出一直维持同样的帧率。[Vidu S2 技术报告 §2](https://arxiv.org/html/2609.11638#S2)

## 左右眼同时编辑仍需检查视差

<!-- x-read-anchor {"heading":"空间视频，正在成为新的竞争方向","passage":""} -->

单目转双目时，快速运动的深度边界会同时考验视差稳定和遮挡区填补。原生双目输入走拼接编辑路径，联合推理为共享外观提供了条件，几何一致性还需用左右视图对应点的视差及其随时间的变化检验。衣服纹理或背景被改动后，这类测量能暴露逐眼观感评分容易遗漏的闪烁。[Vidu S2 技术报告 §4](https://arxiv.org/html/2609.11638#S4)
