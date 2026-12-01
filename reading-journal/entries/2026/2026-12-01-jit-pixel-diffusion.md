---
format: notes-v1
title: "JiT 像素扩散：为什么直接预测干净图像"
source_title: "何恺明团队新作：扩散模型可能被用错了"
source_url: "https://mp.weixin.qq.com/s/-EtY4r6pPvAA8XJ_zM-tpA"
source_language: zh
entry_language: zh
published: "2026-10-28"
read_date: "2026-12-01"
authors: ["AI论文中稿营"]
topics: ["Generative Models"]
tags: ["diffusion-models", "pixel-space", "vision-transformers"]
source_access: full
---

# Reading guide

这篇短文介绍 Li 与 He 的 JiT。它最值得读的地方是把扩散模型的网络输出、训练损失和采样速度场分开：三者各自可以使用不同的参数化。先看文末的九种组合，再回看二维数据的嵌入实验，最后对照原论文中固定 token 数的 ImageNet 消融和低秩 patch embedding。九格消融支持的结论是，在所测的大像素块 JiT 中，改变直接输出比换损失空间更有效；流形假设给出了一个解释。若给噪声预测加一条可传递输入的解析旁路，同时保留同样的训练权重，性能差距会缩小多少？

## 速度损失会改变去噪误差的时间权重

<!-- x-read-anchor {"heading":"实验","passage":""} -->

JiT 训练时让网络直接输出干净像素，再把预测转换为速度来计算损失。固定该输出形式，速度空间的平方误差等价于对像素去噪误差做时间加权，接近干净端时权重更高。论文实现给变换分母设了下限，因此端点附近的权重有限。比较九种组合时，同一行能控制损失空间，同一列能控制网络输出参数化。 [原论文 §3.2、§4.3](https://arxiv.org/html/2511.13720v2)

## 玩具实验中的子空间外噪声可以解析恢复

<!-- x-read-anchor {"heading":"高维观测空间下不同预测目标的生成效果对比","passage":""} -->

论文用固定的随机正交嵌入把二维数据放进更高维的线性子空间，并统一使用速度损失。垂直于该子空间的观测分量只含缩放后的噪声。直接输出干净数据时，后续代数变换可以从观测值恢复这部分；让窄 MLP 直接输出噪声时，这个传递操作也落在模型肩上。图中展示的是样本投影回二维后的分布，因此还需测量垂直分量，才能判断生成样本是否贴近原子空间。 [原论文图 2](https://arxiv.org/html/2511.13720v2#S3.F2)

## 真实图像消融把结论限定在大 patch 设置

<!-- x-read-anchor {"heading":"（JiT）架构示意图","passage":""} -->

原论文表 2 固定 Transformer 隐藏宽度和 token 数，比较 48 维与 768 维的 RGB patch。较小 patch 下，三种直接输出在各损失下都能生成；较大 patch 下，直接输出干净像素的三组配置均明显领先。两组实验也改变了图像分辨率，因此只能把它与固定底层数据的玩具实验结合起来判断维度的影响。 [原论文表 2](https://arxiv.org/html/2511.13720v2#S4.T2)

## 线性瓶颈约束的是每块输入的投影秩

<!-- x-read-anchor {"heading":"创新点","passage":"低秩瓶颈结构"} -->

图 4 中，JiT 用两层线性映射替换 patch embedding。中间宽度限制了每个带噪 patch 进入 Transformer 时可保留的线性方向，但输出仍可由整个 token 序列共同预测。部分瓶颈宽度改善了 FID，说明这套去噪器允许大量压缩局部观测。瓶颈宽度本身无法读作自然图像的内在维数。 [原论文图 4](https://arxiv.org/html/2511.13720v2#S4.F4)
