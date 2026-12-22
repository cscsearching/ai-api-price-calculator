# AI 中转站怎么选？中转测评与 API 价格计算器

[![Get Cheap AI 中转站测评，按模型查看可用率、首字延迟和 API 价格](assets/ai-api-relay-benchmark.png)](https://getcheapai.dev/)

<p align="center">
  <strong><a href="https://getcheapai.dev/">查中转站实测榜单 ↗</a></strong>　·　
  <a href="https://getcheapai.dev/prices/">比较 API 单价 ↗</a>　·　
  <a href="https://github.com/cscsearching/ai-api-price-calculator/archive/refs/heads/main.zip">下载离线计算器 ↓</a>　·　
  <a href="README.zh-CN.md">测评记录表</a>　·　
  <a href="README.en.md">English</a>
</p>

**看到 100% 可用率，值得换站吗？** OpenLux 的一条 Claude 线路在 12 月 22 日的 48 次观测中全部可用。六天前，同一分组在 37 次观测中的可用率只有 75.68%。选中转站时，把观测时段和样本数放在百分比旁边，结论可能会变。

## 中转测评实录 · Claude Opus 5.5 · 2026 年 12 月 16–22 日

从 [Folkbench 2026 年 12 月 22 日公开归档](https://folkbench.com/data/v1/daily/2026-12-22.json) 中，选出同型号、有平台实测且以美元报价的两条线路。下图按分组回看七个日期的可用率，点击图片可查 [Get Cheap AI 当前线路](https://getcheapai.dev/#claude-opus-5-5)。

[![Claude Opus 5.5 中转站可用率对比，12 月 16 日灵渠较高，12 月 22 日 OpenLux 较高](assets/claude-opus-availability.svg)](https://getcheapai.dev/#claude-opus-5-5)

**前两天灵渠的可用率较高，后五天 OpenLux 较高。** 其中 12 月 20 日两条线路的观测窗口相差半小时。各日样本数不同，不能把最后一天的百分比当成长期保证。

<details>
<summary><strong>查看七日中转测评数据、样本数和原始归档</strong></summary>

每格依次为原榜名次、可用率、样本数。每行是截至所列时间的 24 小时窗口。两个截止时间依次对应灵渠和 OpenLux。日期链接指向 2026 年对应的原始 JSON，时间使用 UTC。

| 归档日期 | 灵渠AI网关 | OpenLux | 窗口截止 |
| --- | --- | --- | --- |
| [12-16](https://folkbench.com/data/v1/daily/2026-12-16.json "public-cad10d95ca39dba02585cca1f5dd18d847038ce2bd6d234dfff9778902610fab") | 第 8 · 94.29% · 35 次 | 第 11 · 75.68% · 37 次 | 12:30 |
| [12-17](https://folkbench.com/data/v1/daily/2026-12-17.json "public-6ba4f746fd470c2e3466c5a9f871cca3216425e6fc946dd01a2b016226db053d") | 第 7 · 92.86% · 42 次 | 第 10 · 88.10% · 42 次 | 12:30 |
| [12-18](https://folkbench.com/data/v1/daily/2026-12-18.json "public-419c37d8114a95172a5c288fe30a840cb4dd36833954c33a351f20e1d229323f") | 第 7 · 93.02% · 43 次 | 第 11 · 97.56% · 41 次 | 13:00 |
| [12-19](https://folkbench.com/data/v1/daily/2026-12-19.json "public-269d37cd4a8a4109f9b6821513f5f697eafd351c2669e26246cef2eb1ec5b060") | 第 8 · 87.50% · 48 次 | 第 11 · 95.83% · 48 次 | 12:30 |
| [12-20](https://folkbench.com/data/v1/daily/2026-12-20.json "public-ca1e4037697c94b28fd21c14f24dfb22543bb3d687d33b24e8d7879dac99acd2") | 第 8 · 80.85% · 47 次 | 第 11 · 100.00% · 48 次 | 13:00 / 12:30 |
| [12-21](https://folkbench.com/data/v1/daily/2026-12-21.json "public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932") | 第 10 · 87.50% · 48 次 | 第 12 · 100.00% · 48 次 | 12:30 |
| [12-22](https://folkbench.com/data/v1/daily/2026-12-22.json "public-4bed21abf3594d8b9af5030461aa79c8686e75b7c7140f56d722a4a9df495fa0") | 第 8 · 89.36% · 47 次 | 第 10 · 100.00% · 48 次 | 12:30 |

在归档的 `rankings` 中查找 `model_id=claude-opus-5-5`。灵渠AI网关使用 `lingqu` 的 `Claude (官方)` 组，OpenLux 使用 `openlux` 的 `Claude-Code-1` 组。分组名按原文保留，不代表官方认证。可用率取 `availability_bps` 除以 100 后的百分数，样本数取 `sample_size`。

</details>

### 这两条线路每月分别要花多少？

以下按 **12 月 22 日归档报价**估算。每天 1,000 次，持续 30 天，每次输入 4,000 个 Token、输出 1,000 个，缓存命中为 0。单价为美元 / 百万 Token，灵渠与 OpenLux 的报价分别采集于 2026 年 12 月 21 日和 12 月 7 日。

| 中转站与分组 | 输入单价 | 输出单价 | 3 万次请求估算 |
| --- | ---: | ---: | ---: |
| 灵渠AI网关 · Claude (官方) | $1.40 | $7.00 | **$378.00** |
| OpenLux · Claude-Code-1 | $0.70588 | $3.5294 | **$190.59** |

这组用量合计输入 1.2 亿、输出 3,000 万个 Token。按表中单价，两者相差 **$187.41**。在计算器中点「恢复示例」，将缓存命中量改成 0，再填入两组输入、输出单价即可复算。估算不含额外重试和套餐限制，实际扣费以账单为准。

数据来源为 [Folkbench](https://folkbench.com/) 的七份公开快照，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 摘录并制图。可用率来自平台实测，费用由本文按假设用量计算。原榜可能含合作档位和运营加分，部分站外链接可能含返佣。

## 选 AI 中转站，先看哪几项实测数据？

| 你的用途 | 优先看什么 | 怎么比较 |
| --- | --- | --- |
| 对话、翻译 | 首字延迟 | 固定模型和输入长度，比较从发出请求到看到第一个字要等多久。 |
| 编程助手、长上下文 | 缓存读取价、输出单价 | 从用量记录里分开取总输入、缓存命中和输出。确认对应分组是否给缓存折扣。 |
| 批量提取、定时任务 | 可用率、样本数 | 对齐观测时段和分组，记录失败重试的实际扣费，再按验收通过的任务数分摊。 |
| 更换线路 | 探针一致率、实际任务表现 | 用同一批样题复测。单次回答不同，无法据此断定服务商换了模型。 |

实际选站时，先对齐**模型版本、计费分组、币种**。两条线路即使来自同一家中转站，也可能有不同的报价和实测结果。可以直接用这份 [中转测评记录表](README.zh-CN.md) 记下样本和费用。

## 中转站价格对比，缓存命中多少才值得换？

换一组**虚构报价**单独看缓存折扣。以下 A、B 与上面的两家中转站无关。每天调用 1,000 次，连续 30 天，每次输入 4,000 个 Token，输出 250 个。单价为美元 / 百万 Token。

| 报价 | 未缓存输入 | 缓存读取 | 输出 |
| --- | ---: | ---: | ---: |
| A | $2.50 | $0.50 | $10.00 |
| B | $3.00 | $0.25 | $8.00 |

只改变每次输入中命中缓存的 Token 数，其他条件保持一致。

![两组中转站报价的月费曲线在缓存命中 50% 时相交，此时两家均为 255 美元](assets/cache-break-even.svg)

| 每次命中 | 占输入比例 | A 月费 | B 月费 | 哪家更省 |
| ---: | ---: | ---: | ---: | --- |
| 0 | 0% | $375.00 | $420.00 | A 省 $45.00 |
| 2,000 | 50% | $255.00 | $255.00 | 两家相同 |
| 3,000 | 75% | $195.00 | $172.50 | B 省 $22.50 |

**50% 只适用于上面的用量和报价。** 如果把每次输出改成 1,000 个 Token，保持 3,000 个输入命中缓存，A 的月费变为 $420，B 为 $352.50。这正是计算器打开时的默认示例。

## 用自己的 API 用量算一遍

1. [下载 ZIP](https://github.com/cscsearching/ai-api-price-calculator/archive/refs/heads/main.zip)，解压后用浏览器打开 [index.html](index.html)。无需安装依赖或填写 API 密钥。
2. 从服务商的用量记录中取每次请求的平均值。**输入总量包含缓存命中量**。例如输入 4,000、命中 3,000，普通输入只计 1,000。
3. 填入每天请求数和天数，再填两份美元报价。若缓存命中仍按输入原价计费，将缓存读取单价填成输入单价。
4. 查看单次、每天和整个周期的费用，或下载 CSV。用量和报价只在本机计算。

计算器使用手动填写的固定单价，不会向中转站发起探测。缓存写入费、阶梯价、固定费用和税费需另算。

## 中转测评常见问题

**同一款模型，为什么输入单价低的线路反而更贵？**

输出和缓存读取可以分别计费。先在 [API 价格对比页](https://getcheapai.dev/prices/) 核对同一币种下的输入、输出单价，再查服务商的缓存规则。未提供缓存价时，别把未知价格填成免费。

**两条线路可用率差不多，怎么把重试成本算进去？**

用同一批任务，分别记录所有尝试的实际扣费和最终通过验收的任务数。总扣费除以通过数，就是每个可用结果的平均开销。[查看重试成本算例](https://getcheapai.dev/guides/coding-relay-discount-retries/)

**一个探针结果能证明模型身份吗？**

同一模型的回答也可能波动。先在已知线路上重复测试，看看判断方法本身会误判多少次，再对照候选线路。[查看模型切换排查指南](https://getcheapai.dev/guides/check-api-model-switch/)

---

[计算逻辑](pricing.js) · [界面交互](app.js) · [样式](style.css) · [测试算例](pricing.test.cjs) · [English](README.en.md)
