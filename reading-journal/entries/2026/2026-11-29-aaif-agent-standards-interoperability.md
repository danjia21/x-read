---
format: notes-v1
title: "AAIF 的四个新项目如何检验 Agent 互操作性"
source_title: "刚刚，你每天在用的Skills发生了一件大事"
source_url: "https://mp.weixin.qq.com/s/1bI7Sy4_a1KRWIIKDRkn9Q"
source_language: zh
entry_language: zh
published: "2026-10-23"
read_date: "2026-11-29"
authors: ["Neon Neon"]
topics: ["AI Agents", "AI Infrastructure"]
tags: ["aaif", "agent-skills", "open-responses", "interoperability"]
source_access: full
---

# Reading guide

机器之心借 AAIF 一次接收四个项目，追问共同治理能否让 Agent 应用更容易更换底层组件。先读项目概览，分清技能发现、模型接口、训练环境和执行隔离四处边界，再看 Open Responses 一节，把厂商支持与具体工作流的兼容结果分别记录。基金会公告可以核实项目归属，采用规模主要来自贡献方披露，文中没有端到端迁移的对照结果。[AAIF 公告](https://aaif.io/news/agentic-ai-foundation-announces-four-new-projects) [Anthropic 公告](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)

如果同一条多轮工具调用流程换了模型提供方和 Agent 宿主，哪些失败可以由标准一致性测试解释，哪些只能靠任务级回归测试发现？

## 训练环境和执行沙箱的验收目标各异

<!-- x-read-anchor {"heading":"四个项目，到底有什么用？","passage":""} -->

OpenEnv 的迁移可以用同一条动作轨迹来检查，观察状态、反馈与终止条件是否仍有相同含义。OpenSandbox 的迁移则要检查同一工作负载看到的文件、网络与进程边界是否符合预期。把环境的执行放进沙箱后，仍需分别验证两层契约，才能判断差异来自任务定义还是运行时。[AAIF 项目说明](https://aaif.io/news/agentic-ai-foundation-announces-four-new-projects)

## Skill 可移植性取决于宿主解释与权限

<!-- x-read-anchor {"heading":"Anthropic 又把 Agent Skills 交了出来","passage":""} -->

规范要求 `name` 和 `description`，用 `compatibility` 声明环境依赖，并将 `allowed-tools` 标为实验字段。对同一份 Skill，迁移测试应覆盖能否被发现、何时加载正文、引用资源能否解析，以及执行脚本时实际授予了什么权限。格式校验只覆盖这些环节中的一部分。[Agent Skills 规范](https://agentskills.io/specification)

## 模型迁移要检验整轮工具调用

<!-- x-read-anchor {"heading":"Open Responses，值得观察","passage":""} -->

Open Responses 把消息和工具调用表示为可进出模型的 item，并为流式事件规定状态转换。对依赖工具的应用，可用一次完整往返检验迁移成本：流式接收工具调用、回传工具结果、识别失败或未完成的终态。记录哪些可选能力仍需适配，再单独比较任务成功率。AWS 的公告可以确认 Bedrock 有实际接口支持，覆盖范围仍须按模型和应用用到的能力核对。[Open Responses 规范](https://www.openresponses.org/specification) [AWS 公告](https://aws.amazon.com/blogs/opensource/open-responses-joins-aaif-with-aws-support/)

## 技能审查应覆盖模型实际读到的内容

<!-- x-read-anchor {"heading":"Agent 时代的 Linux 来了","passage":"开放之后，真的安全吗？"} -->

VirusTotal 的 62% 以已判为恶意的提交样本为分母，描述其中没有恶意代码的比例。这个结果支持在代码审查之外核对 Agent 实际读取的文档，并由宿主独立决定敏感操作的权限。要估计某个技能目录里的风险，还需要来自该目录的代表性样本。[VirusTotal 研究](https://blog.virustotal.com/2026/10/how-some-malicious-ai-skills-hide.html)
