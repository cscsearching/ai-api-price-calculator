const test = require('node:test')
const assert = require('node:assert/strict')
const { estimate, decimal, dollars, csv, InputError } = require('./pricing.js')

const sample = {
  input: '4000', cached: '3000', output: '1000', requests: '1000', days: '30',
  a_input: '2.50', a_cached: '0.50', a_output: '10',
  b_input: '3', b_cached: '0.25', b_output: '8',
}

test('the original USD example counts cached tokens once and exports daily and period volumes', () => {
  const result = estimate(sample)
  assert.equal(result.best, 'B')
  assert.equal(dollars(result.savings), '67.5')
  assert.deepEqual(csv(result).split('\r\n'), [
    'quote,days,total_requests,per_request_usd,base_per_day_usd,uncached_input_usd,cached_input_usd,output_usd,total_usd,requests_per_day,billed_retries,retry_cost_usd,budget_usd,affordable_requests,budget_balance_usd',
    'A,30,30000,0.014,14,75,45,300,420,1000,0,0,,,',
    'B,30,30000,0.01175,11.75,90,22.5,240,352.5,1000,0,0,,,',
    '',
  ])
})

test('one billed retry flips the 100-review comparison and exhausts the CNY budget', () => {
  const review = {
    currency: 'CNY', input: 100000, cached: 0, output: 20000, requests: 100, days: 1, budget: '16',
    a_input: '0.7968', a_cached: '0.7968', a_output: '3.984',
    b_input: '0.80', b_cached: '0.80', b_output: '4',
  }
  const initial = estimate(review)
  assert.equal(initial.best, 'A')
  assert.equal(decimal(initial.savings), '0.064')
  assert.deepEqual(initial.retryLimit, { count: 1n, tie: false })
  assert.equal(initial.a.affordable, 100n)
  const after = estimate({ ...review, a_retries: 1 })
  assert.equal(after.best, 'B')
  assert.equal(decimal(after.savings), '0.09536')
  const [header, a, b] = csv(after).split('\r\n')
  assert.ok(header.includes('total_cny'))
  assert.ok(!header.includes('usd'))
  assert.equal(a, 'A,1,101,0.15936,15.936,8.04768,0,8.04768,16.09536,100,1,0.15936,16,100,-0.09536')
  assert.equal(b, 'B,1,100,0.16,16,8,0,8,16,100,0,0,16,100,0')
})

test('retries apply once per period, including cache reads, and stay separate by quote', () => {
  const result = estimate({ ...sample, a_retries: '3', b_retries: '2', budget: '400' })
  assert.equal(result.calls, 30000n)
  assert.equal(result.a.totalRequests, 30003n)
  assert.equal(decimal(result.a.total), '420.042')
  assert.equal(decimal(result.a.balance), '-20.042')
  assert.equal(result.a.affordable, 28571n)
  assert.equal(result.b.totalRequests, 30002n)
  assert.equal(decimal(result.b.perDay), '11.75')
  assert.equal(decimal(result.b.parts.cached), '22.5015')
  assert.equal(decimal(result.b.retryCost), '0.0235')
  assert.equal(decimal(result.b.total), '352.5235')
  assert.equal(result.b.affordable, 34042n)
})

test('the retry threshold distinguishes a tie from an overtake and handles a free quote', () => {
  const data = { ...sample, input: 1000000, cached: 0, output: 0, requests: 3, days: 1,
    a_input: 2, b_input: 1, b_retries: 1 }
  assert.deepEqual(estimate(data).retryLimit, { count: 2n, tie: true })
  assert.equal(estimate({ ...data, b_retries: 3 }).retryLimit, null)
  const free = estimate({ ...data, b_input: 0, budget: 0 })
  assert.equal(free.retryLimit, null)
  assert.equal(free.a.affordable, 0n)
  assert.equal(free.b.affordable, null)
  assert.equal(free.b.balance, 0n)
})

test('budget buys only whole calls at the unrounded rate, even above Number.MAX_SAFE_INTEGER', () => {
  const data = { ...sample, input: 1, cached: 0, output: 0, a_input: '0.000001', b_input: '0.333334' }
  const large = estimate({ ...data, budget: '999999999.999999' })
  assert.equal(large.a.affordable, 999999999999999000000n)
  assert.equal(estimate({ ...data, budget: '.000001' }).b.affordable, 2n)
  assert.equal(estimate({ ...data, budget: '  ' }).b.balance, null)
})

test('fully cached inputs, no cache, and no traffic', () => {
  const all = estimate({ ...sample, cached: '4000', output: 0 })
  assert.equal(dollars(all.a.total), '60')
  assert.equal(all.a.parts.input, 0n)
  const none = estimate({ ...sample, cached: 0, output: 0 })
  assert.equal(dollars(none.a.total), '300')
  assert.equal(none.best, 'A')
  const empty = estimate({ ...sample, requests: 0 })
  assert.equal(empty.high, 0n)
  assert.equal(empty.best, null)
})

test('a one-token difference survives until display, and equal quotes tie', () => {
  const tiny = { ...sample, input: 1, cached: 0, output: 0, days: 1, requests: 1,
    a_input: '0.000001', b_input: '0' }
  assert.equal(dollars(estimate(tiny).savings), '0.000000000001')
  assert.equal(estimate({ ...tiny, a_input: 0 }).best, null)
  assert.equal(dollars(estimate({ ...tiny, a_input: '.5' }).a.total), '0.0000005')
})

test('invalid fields stop estimation and identify the field to fix', () => {
  for (const [field, value] of [
    ['cached', 4001], ['requests', ''], ['output', 1.5], ['days', 0], ['days', 366],
    ['input', -2], ['a_input', 'NaN'], ['b_output', '2e3'], ['a_cached', '0.0000001'],
    ['a_input', '1000000'], ['a_retries', '-1'], ['b_retries', '1.5'], ['a_retries', '1000000000'],
    ['currency', 'EUR'], ['budget', '-1'], ['budget', '1e3'], ['budget', '.0000001'],
    ['budget', '1000000000'],
  ]) {
    assert.throws(() => estimate({ ...sample, [field]: value }),
      error => error instanceof InputError && error.field === field)
  }
  assert.throws(() => estimate({ ...sample, requests: 0, b_retries: 1 }),
    error => error instanceof InputError && error.field === 'b_retries' && error.reason === 'noRequests')
})
