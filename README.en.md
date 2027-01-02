# AI API relay benchmarks and pricing for Claude Code and Codex

**[Download the offline calculator (ZIP)](https://github.com/cscsearching/ai-api-price-calculator/archive/refs/heads/main.zip)** · [Trial worksheet (Chinese)](README.zh-CN.md#worksheet) · [简体中文](README.md)

Extract the ZIP and open [index.html](index.html) in a browser. Select **Try 100 code reviews** and change A’s billed retries from `0` to `1`. Which quote still fits a ¥16 budget? All calculations run locally. No installation or API key required.

## Before you choose a relay

For **Claude Code**, start with [23 daily snapshots of Claude Opus 5.5 availability](README.zh-CN.md#report-2026-12) (in Chinese). Two routes reported 100% availability on the same day. One had 48 samples and the other had 14.

For **Codex**, compare [GPT-6.3 Astra API prices by billing group](https://getcheapai.dev/en/#gpt-6-3-astra). In the code review example below, the two routes differ by just ¥0.06 across 100 reviews. One extra retry could change which costs less.

Once you have two candidates, give each the same bug you’ve already fixed. Start from the same revision, use code you can share and remove secrets and customer data. If both patches pass the tests, compare the time to completion, how often you had to intervene and the total cost.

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

## Monthly relay reports

- [December 2026 · Claude Opus 5.5 availability and prices across three routes, through December 23 (Chinese)](README.zh-CN.md#report-2026-12)

## API cost examples

Billing groups and rates come from the [December 23, 2026 Folkbench archive](https://folkbench.com/data/v1/daily/2026-12-23.json) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Rates are in CNY per million tokens. Estimates exclude cache discounts and retries.

### 100 code reviews with GPT-6.3 Astra

At 100,000 input and 20,000 output tokens per review, 100 reviews use 10 million input and 2 million output tokens. For [Modelflare](https://folkbench.com/en/services/modelflare)’s `openai-first-topup` group, the December 23 rates put the cost at `10 × 0.7968 + 2 × 3.984 = 15.936` CNY.

| Billing group | Input rate | Output rate | Cost of 100 reviews |
| --- | ---: | ---: | ---: |
| `openai-first-topup` | ¥0.7968 | ¥3.984 | ¥15.94 |
| `GPT-PLUS｜优选线路` | ¥0.80 | ¥4.00 | ¥16.00 |

The difference is ¥0.064. One more full-price review takes A from ¥15.936 to **¥16.09536**, making B cheaper by ¥0.09536. The calculator uses these archived rates for the review example and prices cache reads at the regular input rate.

<details>
<summary>Compare your own quotes and read the CSV</summary>

1. Enter average tokens per request. Include cache hits in the input total. Daily requests count original calls only.
2. Enter both quotes per million tokens in the same currency, USD or CNY. Switching currency clears the budget and leaves the rate numbers unchanged. No exchange rates are applied.
3. Enter the extra billed retries for each quote over the **entire period**. Each retry uses the same tokens as one original request. The result shows how many more billed retries would erase the cheaper quote’s savings if the other quote stays unchanged.
4. Optionally enter a budget for the period. Each quote gets the full budget for comparison. The number of calls it covers includes retries and rounds down to whole calls at the exact per-request price. A zero price leaves this count undefined. Estimates exclude cache writes, tiered rates, fixed fees and taxes.

In the CSV, `requests_per_day` counts original calls per day and `billed_retries` counts extra calls over the period. The old `requests` column is now `total_requests`, equal to daily requests × days + billed retries. The old `per_day_usd` column is now `base_per_day_usd` to indicate the daily cost before retries.

Amounts retain full precision and use the suffix `_usd` or `_cny`. Token costs and totals already include retries. A negative budget balance indicates an overrun. Invalid inputs clear the estimate and disable export.

</details>

### 10,000 records with DeepSeek V4.1 Flash

[DeepSeek V4.1 Flash](https://getcheapai.dev/en/#deepseek-v4-1-flash) on `国产模型-全网最低` lists ¥0.10 for input and ¥0.40 for output. At 1,000 input and 100 output tokens per record, processing 10,000 records costs about **¥1.40**.

## Other factors to consider

### Newly listed model versions

The December 23 archive lists prices for two Claude Opus 5.6 routes without measurements for either one. You can test client compatibility now, but base a migration on what you observe with 5.6 itself.

### Monthly coding plans

A subscription can make spending predictable if you use the same assistant every day. For work that comes in bursts, compare your busiest few hours last week with the plan’s quota and reset interval.

## Not recommended

### Relays with a balance but no itemized charges

A single coding task can trigger several model calls. If you can only see the balance, it’s hard to trace duplicate charges or missed cache discounts. Look for a timestamp, model, billing group, token counts and cost for each request.

### Resellers that only offer a shared API key

Other buyers can exhaust a shared quota. Before connecting a team project, make sure you can issue, limit, rotate and revoke its key independently.
