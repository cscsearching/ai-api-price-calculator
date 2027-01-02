'use strict'

const form = document.querySelector('#inputs')
const byId = id => document.getElementById(id)
const language = byId('language')
const download = byId('export')
const currency = byId('currency')
const reviewNote = byId('review-note')
const rows = document.querySelectorAll('[data-cost]')
const labels = [...document.querySelectorAll('[data-zh]')].map(el => [el, el.textContent])
const errors = {
  integer: ['Use a whole number from 0 to 999,999,999.', '请填写 0 到 999,999,999 之间的整数。'],
  price: ['Use a nonnegative rate with up to six digits before and after the decimal point.',
    '单价不能为负数，整数和小数部分最多各 6 位。'],
  budget: ['Enter a nonnegative budget with up to nine whole digits and six decimal places, or leave it empty.',
    '预算可以留空，填写时不能为负数，整数最多 9 位，小数最多 6 位。'],
  currency: ['Choose USD or CNY.', '请选择美元或人民币。'],
  noRequests: ['Enter at least one original request per day before adding retries.', '有重试时，每天至少要有 1 次原始请求。'],
  subset: ['Cached input cannot exceed total input.', '缓存命中量不能超过输入总量。'],
  period: ['Choose a period from 1 to 365 days.', '请输入 1 到 365 之间的天数。'],
}
let zh = (navigator.languages?.[0] || navigator.language).toLowerCase().startsWith('zh')
let current

function symbol() {
  return currency.value === 'CNY' ? '¥' : '$'
}

function money(value, full = false) {
  if (full || value < 1_000_000_000_000n) {
    const [whole, part = ''] = TokenCosts.decimal(value).split('.')
    return symbol() + BigInt(whole).toLocaleString('en-US') + '.' + part.padEnd(2, '0')
  }
  // Round once at the end. Exports keep the exact amount.
  const cents = (value + 5_000_000_000n) / 10_000_000_000n
  return symbol() + (cents / 100n).toLocaleString('en-US') + '.' + String(cents % 100n).padStart(2, '0')
}

function retryMessage(best, limit) {
  if (!limit) return ''
  const other = best === 'A' ? 'B' : 'A'
  const n = limit.count.toLocaleString('en-US')
  if (zh) return best + ' 再多 ' + n + ' 次付费重试，费用就会' +
    (limit.tie ? '与 ' + other + ' 持平。' : '超过 ' + other + '。')
  const extra = n + (limit.count === 1n ? ' more billed retry' : ' more billed retries')
  return 'With ' + extra + ', ' + best + (limit.tie ? ' would tie ' : ' would cost more than ') + other + '.'
}

function renderCell(cell, key, quote, showExact) {
  const value = key in quote ? quote[key] : quote.parts[key]
  cell.title = ''
  cell.className = ''
  if (value === null) {
    cell.textContent = key === 'affordable' ? (zh ? '单次费用为零' : 'Zero cost per call') : '—'
  } else if (key === 'totalRequests' || key === 'affordable') {
    cell.textContent = value.toLocaleString('en-US')
  } else if (key === 'balance') {
    const amount = money(value < 0n ? -value : value, true)
    cell.className = value < 0n ? 'over' : 'within'
    if (value === 0n) cell.textContent = zh ? '刚好用完' : 'Exact fit'
    else if (value < 0n) cell.textContent = zh ? '超支 ' + amount : amount + ' over'
    else cell.textContent = zh ? '剩余 ' + amount : amount + ' left'
  } else {
    cell.textContent = money(value, key === 'perCall' || showExact)
    cell.title = money(value, true)
  }
}

function render(result) {
  const { best, low, high, days, calls, savings, retryLimit, budget } = result
  byId('period').textContent = zh ? days + ' 天预估费用' :
    'Estimated cost · ' + days + (days === 1n ? ' day' : ' days')
  byId('calls').textContent = calls.toLocaleString('en-US') + (zh ? ' 次原始请求' : calls === 1n ? ' initial call' : ' initial calls')
  const showExact = (best && savings < 1_000_000_000_000n) ||
    (budget !== null && [low, high].some(cost => cost !== budget && money(cost) === money(budget)))
  const estimate = money(low, showExact)
  byId('estimate').textContent = estimate
  const label = best ? (zh ? '报价 ' : 'Quote ') + best : (zh ? '同价' : 'Tie')
  byId('quick-total').textContent = label + ' · ' + estimate
  let saving = zh ? '两组报价费用相同' : 'Both quotes cost the same'
  if (best) {
    const pct = (savings * 1000n + high / 2n) / high
    const share = pct === 0n ? '<0.1%' : pct === 1000n && low > 0n ? '>99.9%' : Number(pct) / 10 + '%'
    saving = (zh ? '报价 ' + best + ' 节省 ' : 'Quote ' + best + ' saves ') + money(savings) + ' (' + share + ')'
  }
  byId('saving').textContent = saving
  byId('retry-limit').textContent = retryMessage(best, retryLimit)
  byId('insight').hidden = !retryLimit
  byId('budget-results').hidden = budget === null
  for (const [index, id] of ['a', 'b'].entries()) {
    const quote = result[id]
    const bars = byId('bar-' + id).children
    for (const [i, part] of ['input', 'cached', 'output'].entries()) {
      const width = high ? Number(quote.parts[part] * 100000n / high) / 1000 : 0
      bars[i].style.width = width + '%'
    }
    for (const row of rows) renderCell(row.cells[index + 1], row.dataset.cost, quote, showExact)
  }
}

function refresh() {
  const error = byId('error')
  error.hidden = true
  byId('report-currency').textContent = currency.value
  byId('budget-sign').textContent = symbol()
  for (const field of form.querySelectorAll('[aria-invalid]')) {
    field.removeAttribute('aria-invalid')
    field.removeAttribute('aria-describedby')
  }
  current = null
  download.disabled = true
  try {
    const result = TokenCosts.estimate(Object.fromEntries(new FormData(form)))
    render(result)
    current = result
    download.disabled = false
  } catch (problem) {
    if (!(problem instanceof TokenCosts.InputError)) throw problem
    const field = form.elements.namedItem(problem.field)
    field.setAttribute('aria-invalid', 'true')
    field.setAttribute('aria-describedby', 'error')
    const label = field.labels[0]?.querySelector('span')?.textContent || field.getAttribute('aria-labelledby')
      .split(' ').map(id => byId(id).textContent).join(' · ')
    error.textContent = label + ' — ' + errors[problem.reason][zh ? 1 : 0]
    error.hidden = false
    byId('period').textContent = zh ? '预估费用' : 'Estimated cost'
    byId('estimate').textContent = '—'
    byId('quick-total').textContent = zh ? '请检查输入' : 'Check inputs'
    byId('saving').textContent = error.textContent
    byId('calls').textContent = ''
    byId('insight').hidden = true
    byId('retry-limit').textContent = ''
    byId('budget-results').hidden = true
    for (const bar of document.querySelectorAll('.track i')) bar.style.width = '0'
    for (const cell of document.querySelectorAll('[data-cost] td')) {
      cell.textContent = '—'
      cell.title = ''
      cell.className = ''
    }
  }
}

function translate() {
  document.documentElement.lang = zh ? 'zh-CN' : 'en'
  for (const [el, english] of labels) el.textContent = zh ? el.dataset.zh : english
  document.title = document.querySelector('h1').textContent
  language.lang = zh ? 'en' : 'zh-CN'
  language.textContent = zh ? 'English' : '中文'
  refresh()
}

form.addEventListener('input', event => {
  if (event.target === currency) form.elements.namedItem('budget').value = ''
  if (event.target === currency || event.target.matches('.rates input[inputmode="decimal"]')) reviewNote.hidden = true
  refresh()
})
form.addEventListener('submit', event => event.preventDefault())
form.addEventListener('reset', () => {
  reviewNote.hidden = true
  setTimeout(refresh, 0)
})
byId('review').addEventListener('click', () => {
  // README's Dec 23 comparison has no cache discount. Use the input rate for reads.
  const example = {
    currency: 'CNY', input: 100000, cached: 0, output: 20000, requests: 100, days: 1, budget: 16,
    a_input: '0.7968', a_cached: '0.7968', a_output: '3.984', a_retries: 0,
    b_input: '0.80', b_cached: '0.80', b_output: '4.00', b_retries: 0,
  }
  for (const [name, value] of Object.entries(example)) form.elements.namedItem(name).value = value
  reviewNote.hidden = false
  refresh()
})
language.addEventListener('click', () => { zh = !zh; translate() })
download.addEventListener('click', () => {
  if (!current) return
  const url = URL.createObjectURL(new Blob([TokenCosts.csv(current)], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.download = 'api-costs-' + current.currency + '-' + current.days + 'd.csv'
  link.href = url
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
})
translate()
