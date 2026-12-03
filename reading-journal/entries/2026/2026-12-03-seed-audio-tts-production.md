---
format: notes-v1
title: "Seed Audio 1.5 与 Seed TTS 3.0：固定画面后的声音编辑"
source_title: "字节新发的音频模型，真是无可挑剔。"
source_url: "https://mp.weixin.qq.com/s/YVSaX-KZa8qUdGTvIkbU5A"
source_language: zh
entry_language: zh
published: "2026-12-02"
read_date: "2026-12-03"
authors: ["阿颖"]
topics: ["Generative Models", "Model Evaluation"]
tags: ["audio-generation", "text-to-speech", "prosody", "audio-post-production"]
source_access: partial
access_note: "已读完整可提取正文。提取结果仅保留配图链接，未核读截图内的提示词与积分明细，也未取得文中嵌入的配音和前后对比媒体。"
---

# Reading guide

先看 Seed Audio 1.5 的重配音和分轨案例，再看 Seed TTS 3.0 对单句表演的控制。前者的制作价值在于固定镜头后还能修改声音，后者关心同一个角色能否按脚本意图改变说法。字节的发布页支持视频参考、时间戳控制及分轨这几项功能描述。具体听感和积分花费来自作者在即梦的体验，本文所附音视频未能取得。若项目只要求改一句对白，交付前要再做多少轮才能保住口型、环境声与前后句的表演连续性？

## 画面约束了时间，声音设计仍有选择

<!-- x-read-anchor {"heading":"Seed Audio 1.5","passage":"推门进入房间"} -->

同一画面可能对应多种合理的声场。用固定镜头评估视频条件的贡献，可以分别听动作瞬态是否与画面对齐、对白是否与口型对齐，以及景别变化时声音的远近感是否连贯。保留视频和声音参考，只改一条关于情绪或空间的指令，还能检查模型会不会连带改动本应固定的声音。官方说明时间戳可以覆盖对白、音乐、音效与环境声。[Seed Audio 1.5 发布页](https://seed.bytedance.com/zh/seedaudio1_5)

## 分轨的价值取决于替换后的混音

<!-- x-read-anchor {"heading":"Seed Audio 1.5","passage":"自由分轨"} -->

产品说明支持按角色或声音类别拆出轨道。检验它是否适合返工，可以静音待换轨，听其余轨里是否残留对白、配乐或混响尾音，再把新轨放回去检查过渡点。单轨听起来干净时，重混仍可能暴露空间感或响度变化。按成片的可用分钟统计积分和人工修整时间，也能把原文的单次费用换算成可比较的制作成本。[Seed Audio 1.5 发布页](https://seed.bytedance.com/zh/seedaudio1_5)

## 控制标签要和自然度分开测

<!-- x-read-anchor {"heading":"Seed TTS 3.0","passage":"80 多种控制标签"} -->

音色相似度衡量说话人身份是否稳定。韵律还涉及停连、重音、基频轮廓和语速，它们共同影响一句话听起来是在陈述、反问还是打趣。可以固定文本和参考音色，对同一句做有标签与无标签的盲听，分别评价指令达成率、自然度和说话人一致性。多句脚本还要听标签的影响是否延续到下一句。原文的标签数量和听感来自作者体验，未给出这类对照结果。
