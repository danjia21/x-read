---
format: notes-v1
title: "冻结 DINOv3 后，世界模型还能看到哪些状态变化？"
source_title: "世界模型团队，正扎堆试 DINOv3。"
source_url: "https://mp.weixin.qq.com/s/DvCYyynHT3I_qtctRj_yXA"
source_language: zh
entry_language: zh
published: "2026-11-08"
read_date: "2026-11-29"
authors: ["深蓝学院-具身君"]
topics: ["World Models", "Embodied AI", "Robot Learning", "Representation Learning"]
tags: ["dinov3", "frozen-encoder", "latent-dynamics", "visuomotor-policy"]
source_access: full
---

# Reading guide

先读隐空间世界模型一节，再回看定位与训练原理。原文的出发点是用冻结的 DINOv3 把未来预测从 RGB 转到密集视觉特征。比较 DexWorldModel 和 LiLa-WAM 时，要看未来特征在训练和推理中各起什么作用。操作基准支持把 DINOv3 纳入骨干对照实验，冻结后能否少用演示数据，还要看任务和数据预算。值得追问的是，在灯光变化与接触状态变化同时出现时，特征距离能否保留后者对控制的影响？

## 特征网格的步长与操作误差

<!-- x-read-anchor {"heading":"DINOv3 定位能力：精确对位还是大致位置？","passage":""} -->

ViT-B/16 的 16 像素步长决定了直接在 token 网格上取匹配峰值时的坐标间隔。关键点头可以利用邻域 token 或跨层特征回归连续坐标，实际精度需要在标注上测量。把亚像素定位转成末端误差还需考虑投影深度和手眼标定，特别是工作距离变化时，同样的图像误差会对应不同的空间误差。

## Gram anchoring 保留同一图像内的 patch 关系

<!-- x-read-anchor {"heading":"DINOv3 核心原理","passage":"KoLeo 特征扩散、Gram 锚定损失"} -->

原报告在 7B 骨干长程训练中观察到，整图任务继续进步时，密集任务会退化。Gram anchoring 在后期细化阶段对齐学生和早期教师的图内 patch 余弦相似度矩阵。KoLeo 则正则化全局嵌入的分布。这个损失约束的是单张图内的关系，跨光照、跨视角的一致性仍需额外验证。较小的 ViT 学生通过蒸馏继承教师的表征，报告里的学生训练未单独施加 Gram anchoring。[DINOv3 技术报告 §4–5](https://arxiv.org/html/2508.10104v1#S4)

## Can 的十个百分点来自微调组

<!-- x-read-anchor {"heading":"视觉动作策略（操作机器人）","passage":""} -->

原论文表 I 的 Can 仿真测试中，微调的 DINOv3-S/16 与微调的 ResNet-18 分别为 90% 和 80%，两种冻结骨干分别为 50% 和 70%。冻结 DINOv3 在 Square 中占优，在 Push-T 中落后。模型架构和预训练数据同时不同，实验能回答这两套骨干在该策略配置下表现如何。要估计冻结方案能省多少演示，需要在相同数据预算下比较成功率随轨迹数的变化。[DINOv3-Diffusion Policy 表 I](https://arxiv.org/html/2509.17684v1#S3)

## 未来特征既可以参与生成，也可以提供辅助监督

<!-- x-read-anchor {"heading":"隐空间世界模型（World Model）","passage":""} -->

DexWorldModel 生成未来的 DINOv3 特征，再据此生成动作块。LiLa-WAM 先把多层 patch 特征压成固定数量的查询 token，未来密集特征只在训练时经解码器提供辅助监督，部署时移除解码器。两者都用冻结特征定义预测目标，但推理开销和动作对预测误差的依赖不同。评估时可以固定策略和预测时距，分别改变背景及抓取前的微小相对位姿，观察特征误差与闭环成功率是否一致。[DexWorldModel](https://arxiv.org/abs/2604.16484) · [LiLa-WAM §3](https://arxiv.org/html/2608.03701v1#S3)
