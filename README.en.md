# AI API relay benchmarks and pricing for Claude Code and Codex

## Before you choose a relay

For **Claude Code**, start with [23 daily snapshots of Claude Opus 5.5 availability](README.zh-CN.md#report-2026-12) (in Chinese). Two routes reported 100% availability on the same day. One had 48 samples and the other had 14.

For **Codex**, compare [GPT-6.3 Astra API prices by billing group](https://getcheapai.dev/en/#gpt-6-3-astra). In the code review example below, Modelflare and FluxLane differ by just ¥0.06 across 100 reviews. One extra retry could change which costs less.

Once you have two candidates, give each the same bug you’ve already fixed. Start from the same revision, use code you can share and remove secrets and customer data. If both patches pass the tests, compare the time to completion, how often you had to intervene and the total cost.

<a id="sponsors"></a>

**Sponsors** · These providers help fund Folkbench’s daily tests and operations. They supply the offers below. Check each provider’s site for current terms. Some links may earn a commission.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/sponsors/modelflare-dark.png"><img src="assets/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td><a href="https://folkbench.com/go/modelflare?source=readme_en"><b>Modelflare</b></a><br>Access 80+ models, including GPT, Claude, Gemini and Grok. A single US$20 top-up unlocks the 0.015× GPT group, and US$50 unlocks the 0.1× Claude group. <a href="https://folkbench.com/go/modelflare?source=readme_en">Sign up for US$0.25 in trial credit</a>.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/sponsors/fluxlane-dark.png"><img src="assets/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_en"><b>FluxLane</b></a><br>Set routing policies and switch to a backup route on failure. Contracts, bank transfers and invoices are available for companies and universities in China. Selected rates start at 0.1×. New users can claim US$2 in trial credit.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/sponsors/cheapai-dark.png"><img src="assets/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td><a href="https://folkbench.com/go/cheapai?source=readme_en"><b>CheapAI</b></a><br>Top up from CNY 20. Pricing adjusts with available capacity, with GPT rates as low as 0.06×.</td>
</tr>
</table>

---

Six things to check during a trial.

1. **Reliability.** Run several long jobs during your busiest hours and count timeouts and dropped streams.
2. **Speed.** For chat, time the first visible response. For coding, time the whole patch.
3. **Models and tools.** Record the exact model version and billing group. Test tool calls in your usual client. If quality drops, repeat the same tasks on a known route before [checking for a model switch](https://getcheapai.dev/en/guides/check-api-model-switch/).
4. **Billing.** Match a request’s timestamp and token counts to the invoice. Check how many charges a timeout and retry generated.
5. **Support.** Check who operates the service, how refunds work and where the provider posts incident updates. Start with enough credit for a small trial.
6. **Prompt caching.** Keep the code and instructions identical and append a short follow-up. Check the cache hit rate and read charges. This [Claude Code cost comparison](https://getcheapai.dev/en/guides/cache-discount-accepted-cost/) shows when retries can erase a discount.

[Get Cheap AI’s API relay rankings](https://getcheapai.dev/en/) show measured availability and time to first token by model and billing group. [Compare API prices per million tokens](https://getcheapai.dev/en/prices/) and estimate costs for your workload.

[![Get Cheap AI · API relay availability, latency and prices](assets/ai-api-relay-benchmark.png)](https://getcheapai.dev/en/)

[Apply for a listing or sponsorship](https://folkbench.com/en/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=ai-api-price-calculator&utm_content=en-sponsors) · [Trial worksheet (Chinese)](README.zh-CN.md#worksheet) · [Download the offline calculator (ZIP)](https://github.com/cscsearching/ai-api-price-calculator/archive/refs/heads/main.zip) · [简体中文](README.md)

## Monthly relay reports

- [December 2026 · Claude Opus 5.5 availability and prices across three routes, through December 23 (Chinese)](README.zh-CN.md#report-2026-12)

## Recommended

These three [sponsors](#sponsors) suit different workloads. Billing group names and rates come from the [December 23, 2026 Folkbench archive](https://folkbench.com/data/v1/daily/2026-12-23.json) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Price pairs show input first and output second, in CNY per million tokens. Check group eligibility, context limits and current rates before budgeting.

### [Modelflare](https://folkbench.com/go/modelflare?source=readme_en)

If you keep returning to the same codebase in Codex, check Modelflare’s cache policy. Select OpenAI Price Priority, Stable and Premium groups guarantee daily cache hit rates of 65%, 75% and 85% respectively. Modelflare automatically credits eligible shortfalls and shows the adjustment in the usage dashboard.

GPT-6.3 Astra on `openai-first-topup` costs ¥0.7968 / ¥3.984. For 100 code reviews at 100,000 input and 20,000 output tokens each, that comes to **¥15.94** before cache discounts or retries. Check which cache terms apply to the promotional group before topping up.

For Claude Opus 5.5, `claude-first-topup` lists ¥2.656 / ¥13.28. All 23 daily snapshots through December 23 included this route, with 118–200 samples per window and availability between **97.00% and 98.95%**.

### [FluxLane](https://folkbench.com/go/fluxlane?source=readme_en)

FluxLane suits teams that need one gateway for GPT, Claude, Gemini, DeepSeek and GLM. It offers model capability reports and automatic failover. Try the backup route with a batch of non-sensitive tasks before using it in production.

GPT-6.3 Astra on `GPT-PLUS｜优选线路` costs ¥0.80 / ¥4.00. The same 100 reviews come to **¥16.00**, about ¥0.06 more than Modelflare. One extra full review at ¥0.16 would cost more than the difference across all 100 reviews.

Claude Opus 5.5 on `Claude-Max｜满血旗舰` costs ¥4.80 / ¥24.00. This route reached 100% availability in 15 of the 23 daily windows. All 48 samples in the December 23 window were successful.

### [CheapAI](https://folkbench.com/go/cheapai?source=readme_en)

For classification or field extraction, try CheapAI with a small set of records you’ve already labeled. Check the cost per correct result and confirm the current multiplier before starting the full batch.

[DeepSeek V4.1 Flash](https://getcheapai.dev/en/#deepseek-v4-1-flash) on `国产模型-全网最低` lists ¥0.10 / ¥0.40. At 1,000 input and 100 output tokens per record, processing 10,000 records costs about **¥1.40** before cache discounts or retries.

Claude Opus 5.5 on `claude-kiro-特惠` lists ¥0.80 / ¥4.00. All 14 samples on December 23 were successful. The preceding six snapshots had no measurements for this group. Try it during your scheduled batch window before committing to recurring jobs.

## Neutral

### Newly listed model versions

The December 23 archive lists Claude Opus 5.6 prices for Modelflare and CheapAI. Neither had measurements for that model in this snapshot. You can test client compatibility now, but base a migration on what you observe with 5.6 itself.

### Monthly coding plans

A subscription can make spending predictable if you use the same assistant every day. For work that comes in bursts, compare your busiest few hours last week with the plan’s quota and reset interval.

## Not recommended

### Relays with a balance but no itemized charges

A single coding task can trigger several model calls. If you can only see the balance, it’s hard to trace duplicate charges or missed cache discounts. Look for a timestamp, model, billing group, token counts and cost for each request.

### Resellers that only offer a shared API key

Other buyers can exhaust a shared quota. Before connecting a team project, make sure you can issue, limit, rotate and revoke its key independently.
