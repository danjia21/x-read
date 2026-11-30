---
format: notes-v1
title: "从研究级证明到原创发现：如何读 TCSExam"
source_title: "为什么中国大模型证明不了黎曼猜想？"
source_url: "https://mp.weixin.qq.com/s/b0P6VucqBAkJ5scBZ3su-g"
source_language: zh
entry_language: zh
published: "2026-11-26"
read_date: "2026-11-30"
authors: ["拾柒年蝉"]
topics: ["AI for Mathematics", "Model Evaluation", "AI Agents"]
tags: ["tcsexam", "lean", "mathematical-discovery"]
source_access: full
---

# Reading guide

文章借 Alpöge 与 Claude 合作的黎曼猜想证明追问：竞赛跑分接近时，模型独立找到研究路线的能力是否也接近？建议先读第五节的提示实验，再回看第三、四节的成功率和开销。提示实验在同一批题上改变可用信息，比较比个案更清楚，但只覆盖两个模型配置；榜单则反映整套智能体的表现。随后对照黎曼猜想和 Ghys 猜想案例，留意数学家何时选题、筛选路线和验证陈述。文章后半段关于蒸馏、算力和研发反馈的解释仍待检验。如果固定工具与预算，再按题目和研究阶段记录专家介入，哪些系统仍能更快找到经得起独立核验的新引理？

## 把形式化核验拆到声明与公理层面

<!-- x-read-anchor {"heading":"一、从数学竞赛走向数学研究：美国AI正在跨越什么门槛","passage":""} -->

这项成果最强的证据是可复跑的声明匹配和内核检查。Rubinstein 团队对短版运行比较器，确认五个定理与挑战文件的声明一致，且六个内核均接受证明，定理只依赖 Lean 的三个标准公理。读原文所列代码量时，可以把这些检查放在首位。至于证明中哪一步产生了新的可迁移方法，则需要沿实际论证阅读。[Waterloo 核验日志](https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/)

## 记录人在哪里改变搜索过程

<!-- x-read-anchor {"heading":"上海人工智能实验室：三维Ghys猜想的突破","passage":""} -->

上海 AI 实验室的项目报告把专家筛选关键方向和后续校准写得相对具体。这个案例可以用来追问成本如何分布：生成候选路线由模型扩展，判断哪些路线值得投入则包含专家劳动，SHEAF 负责组织后续形式化。论文覆盖余维一的情形，其中包含复维三。比较研究系统时，这些边界比推导页数更有信息量。[上海 AI 实验室项目报告](https://www.shlab.org.cn/shlab-s2-ghys)

## 每次尝试和每道题是两种观测单位

<!-- x-read-anchor {"heading":"三、姚期智与月之暗面联合研究：排行榜下面的另一组数据","passage":""} -->

Full 版的定理证明赛道只有 20 个目标，部分系统在每道题上运行三次。同一道题的多次成败共享题目难度，因而比较区间宜按题配对重采样，并报告每道题的尝试预算。Lite 的五个目标只能提供更粗的分辨率。即使两版综合排名相关性很高，也不能据此直接比较只在不同版本参评的系统。[TCSExam，第 4 节、附录 D](https://moonshotai.github.io/TCSExam/paper/tcsexam.pdf)

## 单位成果成本受尝试分布影响

<!-- x-read-anchor {"heading":"四、真正的差距还藏在时间和计算资源里","passage":""} -->

平均尝试耗时除以成功率，把成功和失败的耗时都记入账，适合描述这一批题产生合格交付物的开销。实际部署时，反复重试仍会集中在较难的题上，并行运行也会改变日历耗时。若要比较固定窗口内的产出，可以用每道题达到首个合格解的时间，并保留到预算上限仍未解决的观测。不同供应商对缓存和推理 token 的记账口径也会影响开销比较。[TCSExam，附录 D.5](https://moonshotai.github.io/TCSExam/paper/tcsexam.pdf)

## 提示提升可以定位工作流瓶颈

<!-- x-read-anchor {"heading":"五、给出正确思路之后，中国模型为什么突然变强？","passage":""} -->

Kimi K3 在 Bare 和 Ladder 下均成功 7 次，至少成功一次的题目却从 3 道变为 4 道。这个差别提示我们同时看成功覆盖面与稳定性。Guided 提供引理之间如何衔接的信息，其增益适合解释为当前工作流对搜索指导的响应。若给领先配置也做同样的干预，再按题比较增益，才有条件判断指导能解释多少系统间差距。[TCSExam，附录 E，表 20](https://moonshotai.github.io/TCSExam/paper/tcsexam.pdf)

## 验证正确性与判定新颖性要追溯不同证据

<!-- x-read-anchor {"heading":"2. 蒸馏可以传递数学能力，但未必能传递产生能力的过程","passage":""} -->

开放猜想赛道中获接受的六次尝试都能追溯到已公开的两项反例。检查器验证反例满足题目定义，运行轨迹则记录了已知结果如何进入提交。要测新颖性，还需记录每题在运行时是否仍然开放，以及代理能访问的资料版本。训练阶段是否见过某种证明，需要另外取证。[TCSExam，第 5 节、附录 D，表 15](https://moonshotai.github.io/TCSExam/paper/tcsexam.pdf)
