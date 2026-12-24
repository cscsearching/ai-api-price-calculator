# AI API 中转站推荐与评测

## 写在前面的话

给 Claude Code 或 Codex 选中转站，有个简单的试法。找一个你已经修好的 bug，把修复前的代码和能复现问题的测试交给它，让它自己定位原因、改文件、跑测试。记得选用允许外发的代码，先去掉密钥和业务数据。

换条线路，从同一份代码开始再跑一遍。两边都通过了测试，再看哪边先完成、哪边中途需要你接手，以及从读代码到跑通测试，账单上总共扣了多少钱。

<a id="sponsors"></a>

**赞助站点**　以下三家站点支持 Folkbench 的日常实测与运维。优惠由各站提供，以各站当前规则为准。部分链接含返佣。

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/sponsors/modelflare-dark.png"><img src="assets/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td><a href="https://folkbench.com/go/modelflare?source=readme"><b>Modelflare</b></a><br>提供 GPT、Claude、Gemini、Grok 等 80 多款模型。单笔充值 20 美元可开通 0.015 倍 GPT 特惠分组，单笔充值 50 美元可开通 0.1 倍 Claude 特惠分组。<a href="https://folkbench.com/go/modelflare?source=readme">通过专属链接注册</a>可获 0.25 美元体验额度。</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/sponsors/fluxlane-dark.png"><img src="assets/sponsors/fluxlane-light.png" width="140" alt="智流 FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme"><b>智流 FluxLane</b></a><br>支持按策略分配请求，线路故障时可自动切换。企业与高校可签订合同、对公转账并申请开票。部分线路低至 0.1 倍，新用户可领取 2 美元体验额度。</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/sponsors/cheapai-dark.png"><img src="assets/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td><a href="https://folkbench.com/go/cheapai?source=readme"><b>CheapAI</b></a><br>20 元起充，计费倍率随可用资源动态调整，GPT 最低可达 0.06 倍。</td>
</tr>
</table>

---

无论是接入编程助手，还是给自己的应用选 API，都值得花几分钟检查下面六项。

1. **稳定性**　选平时最忙的时段，连续跑几轮长任务，记录中途断流和超时的次数。
2. **速度**　聊天看多久开始出字，写代码看从发出指令到拿到完整补丁要多久。
3. **模型与工具**　核对完整型号和计费分组。需要工具调用或长上下文时，用自己的客户端试一遍。
4. **账单**　按请求时间核对客户端和账单上的输入量、输出量。遇到超时重试，看看扣了几笔。
5. **售后**　充值前查清运营主体、退款条件和故障通知渠道。第一次少充一点，够跑完一批日常任务就好。
6. **缓存**　保留原来的代码和指令，第二轮只追加一句追问。核对命中的 token 数和实际收取的缓存读取费。

[Get Cheap AI](https://getcheapai.dev/) 可以按模型查看各站的实测分组、可用率、首字延迟和报价。准备换站时，先用[在线比价](https://getcheapai.dev/prices/)估算同一批请求的费用。

[![Get Cheap AI · AI 中转站测评与 API 价格](assets/ai-api-relay-benchmark.png)](https://getcheapai.dev/)

[站长申请收录与赞助](https://folkbench.com/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=ai-api-price-calculator&utm_content=zh-cn-sponsors) · [测评记录表](README.zh-CN.md#worksheet) · [下载离线计算器（ZIP）](https://github.com/cscsearching/ai-api-price-calculator/archive/refs/heads/main.zip) · [English](README.en.md)

## 中转站月度报告

- [2026 年 12 月中转站报告 · Claude Opus 5.5 三条线路的可用率与价格（截至 12 月 23 日）](README.zh-CN.md#report-2026-12)

## 推荐的

下面按使用场景介绍三家[赞助站点](#sponsors)。分组名和报价摘自 [Folkbench 2026 年 12 月 23 日归档](https://folkbench.com/data/v1/daily/2026-12-23.json)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）。每组价格依次为每百万 token 的输入价和输出价。开通前请核对分组门槛、上下文限制和当前费率。

### [Modelflare](https://folkbench.com/go/modelflare?source=readme)

长期用 Codex 维护同一个项目，经常要反复读取同一批文件。Modelflare 有一项适合这类用法的缓存补偿政策。部分 OpenAI 价格优先、稳定和高级分组分别提供 65%、75% 和 85% 的每日缓存命中率保障。符合条件的请求未达标时，平台会自动补偿差额，结算后可在用量面板核对。

用 GPT-6.3 Astra 做代码审查，`openai-first-topup` 分组的输入价为 ¥0.7968，输出价为 ¥3.984。按每次输入 10 万、输出 2 万个 token 算，100 次审查约 **¥15.94**，未计缓存折扣和重试。选特惠分组前，先确认它适用的缓存条款。

使用 Claude 时，`claude-first-topup` 分组的 Opus 5.5 报价为 ¥2.656 / ¥13.28。12 月 1 日至 23 日，这条线路每天都有实测记录，每期 118 至 200 个样本，可用率在 **97.00% 至 98.95%** 之间。

### [智流 FluxLane](https://folkbench.com/go/fluxlane?source=readme)

智流适合通过一个网关接入多种模型的团队。它支持 GPT、Claude、Gemini、DeepSeek 和 GLM，提供模型能力检测报告。准备把线路接进生产应用时，可以先用一批非敏感任务试一下备用线路切换。

`GPT-PLUS｜优选线路` 分组的 GPT-6.3 Astra 报价为 ¥0.80 / ¥4.00。同样做 100 次代码审查，预计花费 **¥16.00**，与 Modelflare 相差约 6 分钱。按这组用量，多跑一次完整审查就要 16 分钱，足以抵消两家在 100 次审查上的差价。

`Claude-Max｜满血旗舰` 分组的 Opus 5.5 报价为 ¥4.80 / ¥24.00。12 月 1 日至 23 日的归档中，有 15 期的可用率达到 100%。12 月 23 日这期共有 48 个样本，全部可用。

### [CheapAI](https://folkbench.com/go/cheapai?source=readme)

如果你在做批量分类或字段提取，可以先用 CheapAI 跑一小批有标准答案的数据，看看每份合格结果的成本。它的倍率会变，正式跑整批任务前，记得再查一次价格。

以 DeepSeek V4.1 Flash 为例，`国产模型-全网最低` 分组的归档报价为 ¥0.10 / ¥0.40。处理 1 万条记录，每条输入 1,000、输出 100 个 token，不计缓存和重试，合计约 **¥1.40**。

Claude Opus 5.5 的 `claude-kiro-特惠` 分组报价为 ¥0.80 / ¥4.00。12 月 23 日这期的 14 个样本全部可用，之前六期没有该分组的实测记录。如果打算每晚跑批量任务，最好也选在晚上试。

## 中性

### 刚上架的新模型线路

12 月 23 日的归档已经收录 Modelflare 和 CheapAI 的 Claude Opus 5.6 报价，但两家在这个型号下都还没有实测数据。可以先试客户端兼容性。要把日常任务从 5.5 切过去，还需要看 5.6 自己的表现。

### 按月付费的编程套餐

每天都用同一个编程助手，包月比较容易控制预算。偶尔集中跑几个大项目，就要看高峰期的调用上限。把上周调用最密集的几个小时单独拿出来，对照套餐的额度刷新周期，通常比看月均用量更有帮助。

## 不推荐的

### 只能看到余额、查不到逐笔扣费的中转站

一次长任务可能触发多次模型调用。账单如果只显示余额变化，遇到重复扣费或缓存折扣没生效，很难找到对应的请求。试用时就要确认每一笔都能查到时间、模型、分组、用量和扣费。

### 只交付共享密钥的转售渠道

如果多人共用一把密钥，买家又不能单独限额、撤销或更换，别人的调用也可能耗尽可用额度。团队接入前，至少要能给每个项目单独发放和停用密钥。
