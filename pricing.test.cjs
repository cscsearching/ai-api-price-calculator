const test = require('node:test')
const assert = require('node:assert/strict')
const { estimate, dollars, csv, InputError } = require('./pricing.js')

const sample = {
  input: '4000', cached: '3000', output: '1000', requests: '1000', days: '30',
  a_input: '2.50', a_cached: '0.50', a_output: '10',
  b_input: '3', b_cached: '0.25', b_output: '8',
}

test('the README example counts cached tokens once and exports exact totals', () => {
  const result = estimate(sample)
  assert.equal(result.best, 'B')
  assert.equal(dollars(result.savings), '67.5')
  assert.deepEqual(csv(result).split('\r\n').slice(0, 3), [
    'quote,days,total_requests,per_request_usd,per_day_usd,uncached_input_usd,cached_input_usd,output_usd,total_usd',
    'A,30,30000,0.014,14,75,45,300,420',
    'B,30,30000,0.01175,11.75,90,22.5,240,352.5',
  ])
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
  ]) {
    assert.throws(() => estimate({ ...sample, [field]: value }),
      error => error instanceof InputError && error.field === field)
  }
})
