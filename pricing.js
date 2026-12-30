// One unit is 10^-12 USD. Six decimal places per million tokens become
// twelve per token, so additions and comparisons never need floating point.
const TokenCosts = (() => {
  const scale = 1_000_000_000_000n
  const kinds = ['input', 'cached', 'output']

  class InputError extends RangeError {
    constructor(field, reason) {
      super(field + ' / ' + reason)
      this.field = field
      this.reason = reason
    }
  }

  function count(data, key) {
    const value = String(data[key]).trim()
    if (!/^\d{1,9}$/.test(value)) throw new InputError(key, 'integer')
    return BigInt(value)
  }

  function rate(data, key) {
    const value = String(data[key]).trim()
    if (!/^(?:\d{1,6}(?:\.\d{0,6})?|\.\d{1,6})$/.test(value)) {
      throw new InputError(key, 'price')
    }
    const [whole, fraction = ''] = value.split('.')
    return BigInt((whole || '0') + fraction.padEnd(6, '0'))
  }

  function estimate(data) {
    const input = count(data, 'input')
    const cached = count(data, 'cached')
    if (cached > input) throw new InputError('cached', 'subset')
    const output = count(data, 'output')
    const requests = count(data, 'requests')
    const days = count(data, 'days')
    if (days < 1n || days > 365n) throw new InputError('days', 'period')
    const calls = requests * days
    const tokens = { input: input - cached, cached, output }

    function quote(prefix) {
      let perCall = 0n
      const parts = {}
      for (const kind of kinds) {
        const cost = tokens[kind] * rate(data, prefix + '_' + kind)
        perCall += cost
        parts[kind] = cost * calls
      }
      const perDay = perCall * requests
      return { perCall, perDay, parts, total: perDay * days }
    }

    const a = quote('a')
    const b = quote('b')
    const best = a.total === b.total ? null : a.total < b.total ? 'A' : 'B'
    const high = a.total > b.total ? a.total : b.total
    const low = a.total < b.total ? a.total : b.total
    return { a, b, calls, days, best, high, low, savings: high - low }
  }

  // Exact decimal text for exported data, including sub-cent costs.
  function dollars(units) {
    const decimal = (units % scale).toString().padStart(12, '0').replace(/0+$/, '')
    return (units / scale).toString() + (decimal ? '.' + decimal : '')
  }

  function csv(result) {
    const rows = ['quote,days,total_requests,per_request_usd,per_day_usd,uncached_input_usd,cached_input_usd,output_usd,total_usd']
    for (const id of ['a', 'b']) {
      const { perCall, perDay, parts, total } = result[id]
      const costs = [perCall, perDay, parts.input, parts.cached, parts.output, total]
      rows.push([id.toUpperCase(), result.days, result.calls, ...costs.map(dollars)].join(','))
    }
    return rows.join('\r\n') + '\r\n'
  }

  return { estimate, dollars, csv, InputError }
})()

if (typeof module !== 'undefined') module.exports = TokenCosts
