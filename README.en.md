# AI API Price Calculator · Comparing API relays

English · [简体中文](README.md)

Which API relay costs less for the same model and workload? Compare two sets of input, cache-read and output prices. Open the calculator offline in your browser. No sign-up, API key or installation required.

[![Example for 30,000 calls. Quote A costs $420, quote B costs $352.50. Find rates on Get Cheap AI.](assets/comparison.svg)](https://getcheapai.dev/)

**[Download the calculator](https://github.com/cscsearching/ai-api-price-calculator/archive/refs/heads/main.zip)** · **[Compare provider rates on Get Cheap AI](https://getcheapai.dev/)**

## Try your own numbers

1. Extract the ZIP and open [index.html](index.html) in a modern browser. Keep the files together.
2. Enter the average input and output tokens per request. Count cached tokens **inside** the input total. If nothing is cached, enter `0` for cached input.
3. Set the number of requests per day and choose a period from 1 to 365 days.
4. Enter both quotes in USD per million tokens. Check the breakdown or download the comparison as a CSV.

Looking for numbers to enter? [Get Cheap AI](https://getcheapai.dev/en/) lists model prices alongside measured availability and latency. Compare quotes for the same model and check the provider's cache terms. The calculator uses only the rates you type.

## When a higher input price costs less

Take 1,000 requests per day for 30 days. Each request includes 4,000 input tokens, of which 3,000 are cache hits, and produces 1,000 output tokens. These are **illustrative rates**, independent of any provider.

| Token type | Tokens in 30 days | A per 1M | B per 1M | A cost | B cost |
| --- | ---: | ---: | ---: | ---: | ---: |
| Uncached input | 30M | $2.50 | $3.00 | $75.00 | $90.00 |
| Cache read | 90M | $0.50 | $0.25 | $45.00 | $22.50 |
| Output | 30M | $10.00 | $8.00 | $300.00 | $240.00 |
| **Total** | | | | **$420.00** | **$352.50** |

Quote B costs $15 more for uncached input. Its lower cache-read and output rates save $82.50, bringing the total down **$67.50 (16.1%)**. Try changing cached input and output to zero to see when A wins.

## How costs are calculated

```text
uncached input = total input − cached input
per request    = (uncached input × input rate
                + cached input × cache-read rate
                + output × output rate) / 1,000,000
period total   = per request × requests per day × days
```

Rates accept up to six decimal places. The comparison uses integer arithmetic before display rounding. CSV exports preserve the full precision. Estimates assume flat prices and exclude cache writes, tiered rates, fixed fees and taxes.

All calculations run locally. The calculator never sends your inputs to a provider. Links to external sites open only when you select them.

## Development

Edit [pricing.js](pricing.js) for the arithmetic, [app.js](app.js) for the interface and [style.css](style.css) for layout. To run the arithmetic and CSV tests with Node.js 20 or later, use `node --test pricing.test.cjs`.
