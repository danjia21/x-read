---
format: notes-v1
title: "AI 密码分析传闻与 RSA 的证据门槛"
source_title: "RSA加密危险了？计算机大佬爆料：O/A在密码学领域取得重大突破！"
source_url: "https://mp.weixin.qq.com/s/EGYmMPXsbstufUn0068YKA"
source_language: zh
entry_language: zh
published: "2026-11-29"
read_date: "2026-11-29"
authors: ["ASI启示录"]
topics: ["Applied Cryptography", "AI for Mathematics"]
tags: ["rsa", "cryptanalysis", "computational-complexity", "tls"]
source_access: full
---

# Reading guide

先读末节的 Aaronson 澄清，再回看开头对数学进展的报道，最后用中段的复杂性和 TLS 两条线判断传闻的适用范围。VP ≠ VNP 有公开预印本和形式化材料。所谓理论密码分析突破目前在文中的依据是转述，具体结果还无法由读者核验。标题引出的 RSA 部署风险，需要额外的算法、参数和协议证据。假如新结果公开，哪些实验能判断它是否改变了实际密钥大小的安全余量？

## Aaronson 对两类消息的把握不同

<!-- x-read-anchor {"heading":"","passage":"Aaronson答记者问：现有密码系统暂时安全"} -->

《Every call》用讽刺式对话呈现他的说法。他表示掌握有关一项理论结果的具体消息，并称该结果对当前部署没有迫在眉睫的危险。对于其他可能涉及实际系统的传闻，他表示自己没有可据以行动的具体信息。这两种证据强度在解读标题时应各自保留。[Aaronson 原帖](https://scottaaronson.blog/?p=10387)

## 代数电路下界落在哪个计算模型

<!-- x-read-anchor {"heading":"","passage":"证明 VP ≠ VNP"} -->

VP 和 VNP 按多项式族定义，相关下界约束域上的算术电路。P 和 NP 按布尔判定问题定义。要从前一结果推出后一分离，还需要能把相关布尔计算转成指定代数模型并保留下界的论证。即便得到 P ≠ NP，它也只给出某些问题的最坏情形困难性。密码系统需要针对密钥生成所诱导的实例分布来界定平均情形安全性。[OpenAI 预印本记录](https://github.com/openai/math/blob/main/history.md) · [Cook 的 P vs NP 问题说明](https://www.claymath.org/library/monographs/MPPc.pdf)

## 渐近复杂度与部署参数

<!-- x-read-anchor {"heading":"","passage":"原本需要几亿年才能算出来的密码"} -->

多项式时间以输入位长为尺度。要判断现有密钥的风险，还得看算法的次数、常数、内存和对典型输入的成功率，并在实际参数下估算成本。文中的穷举描述也不足以给出现行成本，因为通用整数分解早已有优于逐一试除的方法。

## 证书算法只描述 TLS 的一部分

<!-- x-read-anchor {"heading":"","passage":"RSA 算法依然占据了 49.9%"} -->

TLS 1.3 已移除静态 RSA 密钥传输，RSA 仍可用于身份认证。带临时密钥交换的历史会话具有前向保密性，事后泄露签名私钥本身不会泄露这些会话密钥。要评估认证风险，还要看客户端接受的证书链、签名和信任配置。证书占比单独无法量化可解密流量。[RFC 8446 §1.2](https://www.rfc-editor.org/rfc/rfc8446.html#section-1.2)

## 缩减轮数实验衡量的是安全余量

<!-- x-read-anchor {"heading":"","passage":"针对弱化版（7轮）的AES"} -->

AES-128 标准定义的是十轮。缩减轮数版本上的加速只有在轮数、比较基线、资源成本和假设都明确时才有可比性。文章给出的倍数可以提示关注安全余量，推断十轮表现仍需相应证据。[NIST FIPS 197](https://csrc.nist.gov/pubs/fips/197/final)
