---
format: notes-v1
title: "Genie 4 与游戏制作中的状态一致性"
source_title: "干掉游戏引擎？谷歌最新世界模型拉爆了"
source_url: "https://mp.weixin.qq.com/s/Qio_5W1Mx5PpPwnUMx4s_g"
source_language: zh
entry_language: zh
published: "2026-10-28"
read_date: "2026-11-29"
authors: ["热爱分享的"]
topics: ["World Models", "Video Generation", "Model Evaluation"]
tags: ["genie-4", "interactive-simulation", "game-development"]
source_access: full
---

# Reading guide

先读 Genie 4 的音频与 Gemini 段落，再跳到游戏原型和互动内容的讨论。竞核把这代模型的近期价值放在原型探索和短程互动上，生产环节则受制于状态一致性。DeepMind 的发布材料能核实原生音频与 Gemini 的分工，但文章转述的时长变化缺少同口径测量。对互动原型，先用一个有明确因果后果的分支试验：玩家把钥匙留在门外，离开场景再返回，模型能否在不同镜头和对话中保留同一个可验证的事实？

## 交互时长需要统一失效定义

<!-- x-read-anchor {"heading":"","passage":"连续交互时长也大约从"} -->

DeepMind 对 Genie 3 的发布描述是 720p、24 fps，以及持续数分钟的一致性；文中转述的约一分钟到两分钟可能采用了另一种口径。做代际比较时，分别测量会话上限、动作到反馈的延迟，以及首次违反指定状态约束的时间。第三项可以在离开视野、回到原位置、检查被移动物品的协议下测量，并跨场景报告分布。[Genie 3 发布说明](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) · [Genie 4 发布说明](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/)

## Gemini 的角色分工与可测试的约束

<!-- x-read-anchor {"heading":"","passage":"在用户输入与模型生成中间加入了一个"} -->

官方描述将现实外观和行为与 Gemini Omni 联系起来，将维持场景连贯所需的推理归给其他 Gemini 模型。这是功能层面的公开描述，仍缺少足以判断状态如何编码、更新或恢复的接口细节。原生音频可用动作干预测试：同一场景中分别关上和敞开一扇门，检查遮挡、声音衰减和角色反应是否随动作一起改变。[Genie 4 发布说明](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/)

## 三条研究路线采用不同的成功指标

<!-- x-read-anchor {"heading":"","passage":"三种代表性范式"} -->

Genie 面向用户可直接观察和操控的模拟。V-JEPA 2 在表征空间预测，后训练的 V-JEPA 2-AC 用动作条件预测做图像目标规划。Dreamer 4 则把视频动力学用在想象轨迹中的策略训练，并在真实 Minecraft 环境中测策略能否取得钻石。生成质量、动作排序质量和环境任务成功率需要分别测量；单一展示很难支持三条路线在能力上趋同的判断。[V-JEPA 2](https://arxiv.org/abs/2506.09985) · [Dreamer 4](https://arxiv.org/abs/2509.24527)

## 用原型制作的返工量衡量价值

<!-- x-read-anchor {"heading":"","passage":"用于游戏研发前期制作快速原型"} -->

短原型容许丢弃生成结果，成本可以按每个获选交互方案的制作与返工时间衡量。互动分支进入生产后，可把库存、任务条件和分支历史交给有显式状态的逻辑，再让生成模型呈现场景。验收时重放同一动作序列，允许视听细节变化，同时检查分支结果和状态约束是否仍成立。
