---
format: notes-v1
title: "智元 G2 便利店试岗如何衡量部署可靠性"
source_title: "便利店打工24小时后，智元两名机器人员工「转正」失败"
source_url: "https://mp.weixin.qq.com/s/P2JX1EJESISCo63s8K3RSQ"
source_language: zh
entry_language: zh
published: "2026-11-03"
read_date: "2026-11-29"
authors: ["机器之心"]
topics: ["Embodied AI", "Robot Learning", "Model Evaluation"]
tags: ["agibot-g2", "genie-master", "post-deployment-learning", "failure-recovery"]
source_access: partial
access_note: "已读取完整微信文字正文。现场演示动图仅获得链接，未独立核读画面中的操作、干预与恢复细节。"
---

# Reading guide

先读门店中对抓取、补货和避障的扰动，再读 Genie Master 如何处理执行反馈。六台 G2 在营业中的门店跨班次试岗，两台未达到活动的岗位考核要求。这次演示的价值在于暴露部署中的失败机会。文中的成功率增幅来自前期测试，缺少逐日样本量、任务构成和干预记录。若把测试移到新门店，同样的恢复技能能否在固定人员支持下提高每小时完成的订单数？

## 按业务请求计算端到端成功率

<!-- x-read-anchor {"heading":"真实门店中的感知、操作与调度挑战","passage":""} -->

补货涉及一串共享状态的决策。一次早期误识别会改变后面能接触到的货物，按已执行的动作统计成功率会漏掉因此取消的请求。可以以补货请求为单位，记录首次完成、重试后完成、人工接管和超时四种结局。遇人停机也应保留单独的安全事件记录，以区分合规等待和无法在顾客离开后恢复任务。

## 把恢复、记忆和策略更新分别测量

<!-- x-read-anchor {"heading":"构建部署后的能力迭代闭环","passage":""} -->

EEP 的能力、引导、反馈和任务连续性接口让调度层能根据执行结果重规划。操作可能因此在同一次任务中恢复，也可能在后续任务中通过检索历史经验改善。动作策略更新还需要训练和部署新版参数。要归因文中前期测试的成功率变化，可以冻结同一版本的低层策略，对照开启和关闭记忆，再比较固定记忆下的策略版本，并用同一任务组合回放测试。[智元对 EEP 和两条学习路径的描述](https://agibot.com/news/newsroom/post-133)

## 用接管成本判断规模化收益

<!-- x-read-anchor {"heading":"全栈协同是 Physical AI 落地的前提","passage":""} -->

六台机器人并行时，同一货架或任务服务出错可能引发同时求助。人手需求因此取决于接管请求的到达时间及处理时长，也取决于平均接管率。岗位级报告若保留班次暴露时长、接管日志和恢复时延，就能估算高峰需要多少人兜底，并检查增加机器人后单个工作人员能否照管更多设备。
