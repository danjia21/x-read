---
format: notes-v1
title: "Skills over MCP 与后台任务的执行边界"
source_title: "MCP大更新！和Skills合体了，能跑Agent自主循环"
source_url: "https://mp.weixin.qq.com/s/47hPMoelUtaomrOPizTYxA"
source_language: zh
entry_language: zh
published: "2026-11-30"
read_date: "2026-12-01"
authors: ["闻乐"]
topics: ["AI Agents", "Agent Infrastructure"]
tags: ["mcp", "agent-skills", "asynchronous-tasks", "elicitation"]
source_access: full
---

# Reading guide

先读 Skills 的按需加载，再看 Tasks 和 Elicitation 如何改变一次工具调用的生命周期。前者让服务端随工具发布操作规程，后两者让服务端持有执行状态，中途需要用户决定时再交回客户端。Anthropic 的公告确认了功能和发布阶段，客户案例可以说明接入方式，对执行质量或可靠性的提升还缺少量化数据。如果一项任务在等待用户确认期间遇到 Skill 升级，恢复时该沿用哪个版本的操作规程，又该如何让用户核对？[Anthropic 发布公告](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)

## Skill 更新会影响既有批准

<!-- x-read-anchor {"heading":"沿用现有Agent Skills标准","passage":""} -->

原文强调工具与文档可以一起维护。对于带文件清单的 Skill，扩展规范还要求宿主在用到文件时核验字节数和 SHA-256，并将持久批准绑定到清单中的 URI 和摘要。只改一份配套脚本也会使原批准失效。同名 Skill 也可能来自不同服务器，所以注册和缓存要用服务器身份与 Skill URI 共同定位。[MCP Skills 扩展规范](https://modelcontextprotocol.io/extensions/skills/overview#integrity-and-verification)

## Task ID 只标识这次执行

<!-- x-read-anchor {"heading":"两周年大更新","passage":"服务器甚至可以运行一整套Agent循环"} -->

服务端可以把多个步骤封装在一个 Task 后面。客户端凭 Task ID 查询状态或重连，仍需区分查询旧任务和重新发起工具调用。重发可能再次创建任务，涉及写操作时，跨重试去重取决于业务接口。规范中的取消也需要服务端配合，发出取消请求后仍可能收到任务完成结果。[MCP Tasks 扩展规范](https://modelcontextprotocol.io/extensions/tasks/overview#how-tasks-work)

## 用户输入可能在连接之外完成

<!-- x-read-anchor {"heading":"两周年大更新","passage":"通过表单或者链接"} -->

普通确认可以在表单中返回，凭证和支付信息等敏感数据须走 URL 模式。用户同意打开链接时，外部交互可能仍未完成。如果后续步骤依赖授权结果，恢复条件应来自服务端可验证的实际结果。[MCP Elicitation 规范](https://modelcontextprotocol.io/specification/2025-11-25/client/elicitation#url-mode-elicitation)
