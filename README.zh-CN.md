<a id="report-2026-12"></a>

# Claude Opus 5.5 中转站测评月报｜2026 年 12 月可用率与 API 价格对比

[返回中转站推荐与评测](README.md) · [测评记录表](#worksheet) · [English](README.en.md)

**统计截至 12 月 23 日。** 本期从与 Folkbench 有商业合作的三家中转站各选一个计费分组，跟踪同一型号在 23 期归档中的表现。12 月 23 日，智流 FluxLane 和 CheapAI 的可用率都是 100%。智流当天有 48 个样本，当月已有 23 天实测。CheapAI 当天有 14 个样本，当月有 17 天实测。

![Claude Opus 5.5 各分组 24 小时可用率。Modelflare、智流 FluxLane 各有 23 期实测，CheapAI 有 17 期，12 月 17 至 22 日缺测。](assets/claude-opus-availability.svg)

## 三条线路的实测与报价

| 中转站与计费分组 | 有实测的期数 | 每期样本数 | 各期可用率范围 | 输入价 / 输出价 |
| --- | ---: | ---: | ---: | ---: |
| Modelflare · `claude-first-topup` | 23 / 23 | 118–200 | 97.00%–98.95% | ¥2.656 / ¥13.28 |
| 智流 FluxLane · `Claude-Max｜满血旗舰` | 23 / 23 | 31–48 | 93.75%–100% | ¥4.80 / ¥24.00 |
| CheapAI · `claude-kiro-特惠` | 17 / 23 | 14–48 | 89.13%–100% | ¥0.80 / ¥4.00 |

单价取自 [12 月 23 日归档](https://folkbench.com/data/v1/daily/2026-12-23.json)，单位为人民币元 / 百万 token。三条报价的记录日期依次为 2026 年 11 月 27 日、10 月 13 日和 11 月 11 日（UTC）。[查看当前分组报价](https://getcheapai.dev/prices/)

- **Modelflare** 在 12 月 6 日的可用率为 98.95%，12 月 18 日为 97.00%。这两天分别有 190 和 200 个样本。
- **智流 FluxLane** 有 15 期可用率为 100%。最低的一期是 12 月 1 日，48 个样本的可用率为 93.75%。
- **CheapAI** 在 12 月 17 至 22 日缺少该分组的实测。那几期归档列出了另一个分组，图中保留空白。

<details>
<summary><strong>逐日查看原始归档、名次、可用率和样本数</strong></summary>

每格依次为原榜名次、可用率、样本数。每期对应截止时间前的 24 小时。12 月 7 日和 11 日的三个时间按表头顺序排列。横线表示该分组缺测。

| 日期 | 截止时间（UTC） | Modelflare | 智流 FluxLane | CheapAI |
| --- | --- | --- | --- | --- |
| [12-01](https://folkbench.com/data/v1/daily/2026-12-01.json "public-e1104252c199f8cb004c333d11333bff22dfb14fc44e44eac8ade5cfe6aae1d7") | 12:30 | 1 · 97.97% · 197 | 4 · 93.75% · 48 | 5 · 100% · 48 |
| [12-02](https://folkbench.com/data/v1/daily/2026-12-02.json "public-ef88431616410b415adf41241e62dba2405434614d91010956b34102318d67bf") | 12:30 | 1 · 98.32% · 119 | 4 · 100% · 31 | 5 · 100% · 31 |
| [12-03](https://folkbench.com/data/v1/daily/2026-12-03.json "public-da8e7054679671b7bde269b9b588823759bf2860aec6aef3b47e409fe45b2408") | 13:00 | 1 · 97.24% · 145 | 3 · 95.74% · 47 | 6 · 100% · 47 |
| [12-04](https://folkbench.com/data/v1/daily/2026-12-04.json "public-6cd76ac34ad1ae8e40814b2e1fbfdda50a9b7b905212522ffc0c2321c47f6329") | 12:30 | 1 · 98.10% · 158 | 3 · 95.74% · 47 | 7 · 100% · 48 |
| [12-05](https://folkbench.com/data/v1/daily/2026-12-05.json "public-59bc3a670ace5d243477713571369dca39ac4530ac6047c1d12f272da24ba412") | 13:00 | 1 · 97.40% · 192 | 3 · 97.87% · 47 | 6 · 95.74% · 47 |
| [12-06](https://folkbench.com/data/v1/daily/2026-12-06.json "public-1d38b536bf06634bb1f96cb0c59af6a99295b7b2e1a0641fc9d127f51b5257e3") | 12:30 | 1 · 98.95% · 190 | 3 · 100% · 48 | 7 · 100% · 48 |
| [12-07](https://folkbench.com/data/v1/daily/2026-12-07.json "public-793c251bf4a2ad2bbe2e79a70831b69b4e559428417d7394b62c61df260142d5") | 12:30 / 13:00 / 12:30 | 1 · 98.10% · 158 | 3 · 100% · 47 | 7 · 100% · 48 |
| [12-08](https://folkbench.com/data/v1/daily/2026-12-08.json "public-9addfe486ed3a52c2412cca874e3ae0d3886468085b070efb4c6c209623f504c") | 13:00 | 1 · 97.13% · 174 | 3 · 100% · 46 | 10 · 100% · 47 |
| [12-09](https://folkbench.com/data/v1/daily/2026-12-09.json "public-8780d2aa7b8d73c494250da7d9ef7da100945896a9cafa1393e0c5a2a74d9dcb") | 13:00 | 1 · 97.50% · 200 | 3 · 97.78% · 45 | 11 · 97.78% · 45 |
| [12-10](https://folkbench.com/data/v1/daily/2026-12-10.json "public-e1a3904384476632a8c02a16afba097d16c2f7773ede4f0920fc75270dcf28a2") | 12:30 | 1 · 97.46% · 118 | 3 · 97.78% · 45 | 12 · 89.13% · 46 |
| [12-11](https://folkbench.com/data/v1/daily/2026-12-11.json "public-0a3c370bdcc57fbd5939975f8a6931bb6e6d5728a14e8e011c9e91dacc0d58bf") | 12:30 / 13:00 / 12:30 | 1 · 97.37% · 190 | 4 · 100% · 44 | 13 · 97.73% · 44 |
| [12-12](https://folkbench.com/data/v1/daily/2026-12-12.json "public-b854a82a004477aa1079da9b78112afde655a3eb24b579bf7c8dcb708f9c1b0f") | 13:00 | 1 · 97.66% · 171 | 5 · 100% · 47 | 13 · 97.78% · 45 |
| [12-13](https://folkbench.com/data/v1/daily/2026-12-13.json "public-277021a6377755bbf6a3c253a0cc1264b6d381d996591b3a308d042fa6a0e6f9") | 12:30 | 1 · 98.68% · 152 | 5 · 100% · 48 | 14 · 95.83% · 48 |
| [12-14](https://folkbench.com/data/v1/daily/2026-12-14.json "public-0890b697410a5af20a09cbecfb2d11952b8e8bba3a8427d3803c76b83b2c0378") | 13:00 | 1 · 97.14% · 140 | 4 · 100% · 47 | 13 · 89.36% · 47 |
| [12-15](https://folkbench.com/data/v1/daily/2026-12-15.json "public-a1609764df80256ea6130c25065a8287000b9668cb69aa85b59f896a49e1591b") | 13:00 | 1 · 98.24% · 170 | 6 · 100% · 45 | 14 · 97.78% · 45 |
| [12-16](https://folkbench.com/data/v1/daily/2026-12-16.json "public-cad10d95ca39dba02585cca1f5dd18d847038ce2bd6d234dfff9778902610fab") | 12:30 | 1 · 97.89% · 142 | 5 · 100% · 36 | 13 · 100% · 31 |
| [12-17](https://folkbench.com/data/v1/daily/2026-12-17.json "public-6ba4f746fd470c2e3466c5a9f871cca3216425e6fc946dd01a2b016226db053d") | 12:30 | 1 · 97.45% · 157 | 5 · 100% · 43 | — |
| [12-18](https://folkbench.com/data/v1/daily/2026-12-18.json "public-419c37d8114a95172a5c288fe30a840cb4dd36833954c33a351f20e1d229323f") | 13:00 | 1 · 97.00% · 200 | 5 · 100% · 42 | — |
| [12-19](https://folkbench.com/data/v1/daily/2026-12-19.json "public-269d37cd4a8a4109f9b6821513f5f697eafd351c2669e26246cef2eb1ec5b060") | 12:30 | 1 · 98.83% · 171 | 5 · 97.92% · 48 | — |
| [12-20](https://folkbench.com/data/v1/daily/2026-12-20.json "public-ca1e4037697c94b28fd21c14f24dfb22543bb3d687d33b24e8d7879dac99acd2") | 13:00 | 1 · 97.90% · 143 | 4 · 100% · 47 | — |
| [12-21](https://folkbench.com/data/v1/daily/2026-12-21.json "public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932") | 13:00 | 1 · 97.46% · 197 | 4 · 97.83% · 46 | — |
| [12-22](https://folkbench.com/data/v1/daily/2026-12-22.json "public-4bed21abf3594d8b9af5030461aa79c8686e75b7c7140f56d722a4a9df495fa0") | 12:30 | 1 · 97.46% · 118 | 5 · 100% · 48 | — |
| [12-23](https://folkbench.com/data/v1/daily/2026-12-23.json "public-8f070d0028ecd75115c70a3498f7d4862a6419d4f4416003fd45fd4b3c6f2eeb") | 12:30 | 1 · 97.41% · 193 | 5 · 100% · 48 | 15 · 100% · 14 |

按 `rankings` 中的 `model_id=claude-opus-5-5`、站点、渠道和分组匹配，只纳入有平台实测的发布记录。名次取 `rank_published`，可用率取 `availability_bps` 除以 100 后的百分数，样本数取 `sample_size`。各期窗口可能重叠，因此表中保留各期数值，不将样本直接相加。

12 月 23 日归档版本为 `public-8f070d0028ecd75115c70a3498f7d4862a6419d4f4416003fd45fd4b3c6f2eeb`。各日版本见对应归档的 `snapshot_version`。

</details>

数据来自 [Folkbench](https://folkbench.com/) 的每日公开归档，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 摘录并制图。原榜名次可能受合作档位和运营加分影响。数据只反映表中分组在对应时段的表现。

---

<a id="worksheet"></a>

## API 中转站测评记录表

从同一份代码或数据开始，用相同的模型版本、输出上限、超时和重试规则分别跑两轮。提前约定通过条件，例如修复指定问题且原有测试全部通过。请使用允许外发的样本，表中无需记录 API 密钥或原始请求。

| 项目 | 线路 A | 线路 B |
| --- | --- | --- |
| 中转站、模型版本与计费分组 | | |
| 测试时段与时区 | | |
| 币种与每百万 token 的输入、缓存读取、输出单价 | | |
| 每次平均输入量 / 其中缓存命中量 / 输出量 | | |
| 原始任务数 | | |
| 首次请求成功数 | | |
| 重试次数 | | |
| 成功流式请求的首字延迟中位数 | | |
| 最终通过验收的任务数 | | |
| 全部尝试实际扣费 | | |
| 每个通过任务的平均费用 | | |

**每个通过任务的平均费用 = 全部尝试实际扣费 ÷ 最终通过验收的任务数。** 同一个任务重试多次后通过，分母只加一。没有任务通过时，平均费用一栏留空，另记失败原因。

[查看验收成本算例](https://getcheapai.dev/guides/cost-per-accepted-task/) · [查看重试成本算例](https://getcheapai.dev/guides/coding-relay-discount-retries/)
