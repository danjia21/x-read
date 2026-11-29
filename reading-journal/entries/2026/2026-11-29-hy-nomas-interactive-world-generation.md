---
format: notes-v1
title: "Hy-Nomas：多轮视频生成中的动作时序、相机控制与记忆"
source_title: "腾讯开源 Hy-Nomas ：支持自由文本与连续相机控制的交互式世界生成"
source_url: "https://mp.weixin.qq.com/s/glFr0u_zF39ZwLS4_s4Y8g"
source_language: zh
entry_language: zh
published: "2026-10-28"
read_date: "2026-11-29"
authors: ["Jiaxiang Cheng"]
topics: ["World Models", "Video Generation", "Model Evaluation"]
tags: ["hy-nomas", "segment-forcing", "camera-control", "spatial-memory"]
source_access: full
---

# Reading guide

从架构节的图 4 入手，再回看数据节如何标注主体、时间窗与可见后果。Hy-Nomas 的核心设计是用时序掩码限制旧指令再次触发，同时让后续生成从历史视频读取动作留下的变化。接着看 Segment Forcing 如何模拟带误差的历史，再对照交替控制和空间记忆两组评测。交替任务中的成对偏好为控制能力提供了证据。空间记忆使用预设的短程往返路线，仍有必要检验多轮编辑后的状态保持。一个值得追问的问题是，场景被修改后，重访时保留该修改的概率会怎样随离场时间和镜头路径变化？

## 动作指令的时效与视觉后果的寿命

<!-- x-read-anchor {"heading":"模型架构：自回归化的 DiT 与两处注意力设计","passage":"因果注意力：从片段因果到动作感知"} -->

可以用「开门、移开镜头、转回来」检验图 4 的设计。后段应看到门处于打开状态，同时避免再次生成开门动作。时间窗控制动作文本的可见性，因果注意力则仍允许读取可用的历史视频。动作若未在前段正确生成，或者关键帧已滑出缓存，掩码本身无法恢复门的状态。由于片段内部可以双向注意，时间窗也只是规定直接的文本注意力路径，片段内部的动作前兆和视觉后果仍可能经视频特征传播。[技术报告](https://arxiv.org/html/2610.36729)

## 相机轨迹的尺度决定了控制信号的含义

<!-- x-read-anchor {"heading":"模型架构：自回归化的 DiT 与两处注意力设计","passage":"连续相机控制：把键鼠操作变成生成条件"} -->

全视频共享平移归一化因子，使模型有机会保留跨片段的位移比例。例如，相同帧率下后段的平移增量约为前段两倍，归一化后该比例仍在。用键鼠指令判断控制精度时，可以对输出视频估计相机轨迹，分别比较旋转、相对平移与回程漂移。这样能区分画面看起来在移动和生成视角确实沿指定轨迹变化。

## Segment Forcing 注入哪一种历史误差

<!-- x-read-anchor {"heading":"训练：三条 Curriculum 串起五个阶段","passage":"Segment Forcing：面对自己生成的历史"} -->

每段的 flow-matching 损失仍从真实 latent 的加噪样本计算。用于更新缓存的一步估计也从这个样本出发，所以它主要暴露模型于局部预测误差，对完全由模型生成的前缀中累积的几何或语义漂移覆盖有限。逐段释放计算图也意味着后段损失无法沿缓存回传给前段。蒸馏第二阶段需要另读，因为其中短序列由学生完全生成，长序列也包含自回归生成的后缀。[技术报告 §5.4–5.5](https://arxiv.org/html/2610.36729#S5.SS4)

## 四次网络求值与一轮响应时间

<!-- x-read-anchor {"heading":"训练：三条 Curriculum 串起五个阶段","passage":"两阶段蒸馏：100 NFEs 到 4 NFEs"} -->

NFE 降幅对应每段的 DiT 采样预算。要估算用户从输入到看见首帧的延迟，还需计入 Prompt Enhancer、缓存更新、VAE 解码和设备间传输。官方的 RTX 4090 配置在 INT8 存储 DiT 权重与缓存的同时保留 BF16 计算，并采用 CPU offload 和滑窗。比较在线演示与单卡配置时，尤其要核对片段长度、可见历史和端到端延迟。[官方推理配置说明](https://github.com/Tencent-Hunyuan/Hy-Nomas#inference-with-low-mem-gpu)

## 空间记忆分数同时受运镜误差影响

<!-- x-read-anchor {"heading":"评测：Hy-Nomas-Bench 与 GSB 结果","passage":""} -->

空间记忆子集围绕显著的静态目标执行四组去程和回程，平均请求时长为 18 秒。若回程视角存在漂移，回访画面的差异可能来自拍摄位置、场景内容，或两者。解读对 Genie 3 的胜平负时，可先看生成片段能否回到可比的实际位姿，再检查此前可见物体的外观和布局。成对偏好只反映该协议下的相对表现，无法直接估计单个系统在可比位姿下重访成功的概率。[官方数据集卡](https://huggingface.co/datasets/tencent/Hy-Nomas-Bench)
