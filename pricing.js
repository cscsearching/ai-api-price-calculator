// One unit is 10^-12 of the selected currency. Six decimal places per million tokens become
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

  function count(data, key, fallback) {
    const value = String(data[key] === undefined ? fallback : data[key]).trim()
    if (!/^\d{1,9}$/.test(value)) throw new InputError(key, 'integer')
    return BigInt(value)
  }

  function micros(data, key) {
    const value = String(data[key]).trim()
    const [whole, fraction = ''] = value.split('.', 2)
    if (!/^(?:\d{1,9}(?:\.\d{0,6})?|\.\d{1,6})$/.test(value) || (key !== 'budget' && whole.length > 6)) {
      throw new InputError(key, key === 'budget' ? 'budget' : 'price')
    }
    return BigInt((whole || '0') + fraction.padEnd(6, '0'))
  }

  function estimate(data) {
    const currency = data.currency === undefined ? 'USD' : data.currency
    if (currency !== 'USD' && currency !== 'CNY') throw new InputError('currency', 'currency')
    const input = count(data, 'input')
    const cached = count(data, 'cached')
    if (cached > input) throw new InputError('cached', 'subset')
    const output = count(data, 'output')
    const requests = count(data, 'requests')
    const days = count(data, 'days')
    if (days < 1n || days > 365n) throw new InputError('days', 'period')
    const budget = data.budget === undefined || String(data.budget).trim() === ''
      ? null : micros(data, 'budget') * 1_000_000n
    const calls = requests * days
    const tokens = { input: input - cached, cached, output }

    function quote(prefix) {
      const retryField = prefix + '_retries'
      const retries = count(data, retryField, 0)
      if (!calls && retries) throw new InputError(retryField, 'noRequests')
      const totalRequests = calls + retries
      let perCall = 0n
      const parts = {}
      for (const kind of kinds) {
        const cost = tokens[kind] * micros(data, prefix + '_' + kind)
        perCall += cost
        parts[kind] = cost * totalRequests
      }
      const total = perCall * totalRequests
      return {
        perCall, perDay: perCall * requests, parts, total,
        retries, totalRequests, retryCost: perCall * retries,
        affordable: budget === null || !perCall ? null : budget / perCall,
        balance: budget === null ? null : budget - total,
      }
    }

    const a = quote('a')
    const b = quote('b')
    const best = a.total === b.total ? null : a.total < b.total ? 'A' : 'B'
    const high = a.total > b.total ? a.total : b.total
    const low = a.total < b.total ? a.total : b.total
    const savings = high - low
    const cheaper = best === 'A' ? a : b
    // How many more full-price retries erase the cheaper quote's lead?
    const retryLimit = best && cheaper.perCall > 0n ? {
      count: (savings + cheaper.perCall - 1n) / cheaper.perCall,
      tie: savings % cheaper.perCall === 0n,
    } : null
    return { a, b, calls, requests, days, currency, budget, best, high, low, savings, retryLimit }
  }

  // Exact decimal text for exported data, including sub-cent costs.
  function decimal(units) {
    if (units < 0n) return '-' + decimal(-units)
    const fraction = (units % scale).toString().padStart(12, '0').replace(/0+$/, '')
    return (units / scale).toString() + (fraction ? '.' + fraction : '')
  }

  function csv(result) {
    const unit = result.currency.toLowerCase()
    const rows = [[
      'quote', 'days', 'total_requests', 'per_request_' + unit, 'base_per_day_' + unit,
      'uncached_input_' + unit, 'cached_input_' + unit, 'output_' + unit, 'total_' + unit,
      'requests_per_day', 'billed_retries', 'retry_cost_' + unit,
      'budget_' + unit, 'affordable_requests', 'budget_balance_' + unit,
    ].join(',')]
    for (const id of ['a', 'b']) {
      const { perCall, perDay, parts, total, totalRequests, retries, retryCost, affordable, balance } = result[id]
      const costs = [perCall, perDay, parts.input, parts.cached, parts.output, total]
      rows.push([
        id.toUpperCase(), result.days, totalRequests, ...costs.map(decimal),
        result.requests, retries, decimal(retryCost),
        result.budget === null ? '' : decimal(result.budget), affordable, balance === null ? '' : decimal(balance),
      ].join(','))
    }
    return rows.join('\r\n') + '\r\n'
  }

  return { estimate, decimal, dollars: decimal, csv, InputError }
})()

if (typeof module !== 'undefined') module.exports = TokenCosts
