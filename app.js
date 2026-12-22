'use strict'

const form = document.querySelector('#inputs')
const byId = id => document.getElementById(id)
const language = byId('language')
const download = byId('export')
const labels = [...document.querySelectorAll('[data-zh]')].map(el => [el, el.textContent])
const errors = {
  integer: ['Use a whole number from 0 to 999,999,999.', '请填写 0 到 999,999,999 之间的整数。'],
  price: ['Use a nonnegative USD rate with up to six digits before and after the decimal point.',
    '单价不能为负数，整数和小数部分最多各 6 位。'],
  subset: ['Cached input cannot exceed total input.', '缓存命中量不能超过输入总量。'],
  period: ['Choose a period from 1 to 365 days.', '请输入 1 到 365 之间的天数。'],
}
let zh = (navigator.languages?.[0] || navigator.language).toLowerCase().startsWith('zh')
let current

function money(value, full = false) {
  const exact = TokenCosts.dollars(value)
  if (full || value < 1_000_000_000_000n) {
    const [whole, part = ''] = exact.split('.')
    return '$' + BigInt(whole).toLocaleString('en-US') + '.' + part.padEnd(2, '0')
  }
  // Round once at the end. Exports keep the exact amount.
  const cents = (value + 5_000_000_000n) / 10_000_000_000n
  return '$' + (cents / 100n).toLocaleString('en-US') + '.' + String(cents % 100n).padStart(2, '0')
}

function render(result) {
  const { best, low, high, days, calls, savings } = result
  byId('period').textContent = zh ? days + ' 天预估费用' :
    'Estimated cost · ' + days + (days === 1n ? ' day' : ' days')
  byId('calls').textContent = calls.toLocaleString('en-US') + (zh ? ' 次请求' : calls === 1n ? ' call' : ' calls')
  const showExact = Boolean(best && money(low) === money(high))
  byId('estimate').textContent = money(low, showExact)
  let saving = zh ? '两组报价费用相同' : 'Both quotes cost the same'
  if (best) {
    const pct = (savings * 1000n + high / 2n) / high
    const share = pct === 0n ? '<0.1%' : pct === 1000n && low > 0n ? '>99.9%' : Number(pct) / 10 + '%'
    saving = (zh ? '报价 ' + best + ' 节省 ' : 'Quote ' + best + ' saves ') + money(savings) + ' (' + share + ')'
  }
  byId('saving').textContent = saving
  for (const [index, id] of ['a', 'b'].entries()) {
    const quote = result[id]
    const bars = byId('bar-' + id).children
    for (const [i, part] of ['input', 'cached', 'output'].entries()) {
      const width = high ? Number(quote.parts[part] * 100000n / high) / 1000 : 0
      bars[i].style.width = width + '%'
    }
    for (const row of document.querySelectorAll('[data-cost]')) {
      const key = row.dataset.cost
      const cell = row.cells[index + 1]
      const value = quote[key] ?? quote.parts[key]
      cell.textContent = money(value, key === 'perCall' || (key === 'total' && showExact))
      cell.title = money(value, true)
    }
  }
}

function refresh() {
  const error = byId('error')
  error.hidden = true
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
    const label = field.labels[0]?.textContent || field.getAttribute('aria-labelledby')
      .split(' ').map(id => byId(id).textContent).join(' · ')
    error.textContent = label + ' — ' + errors[problem.reason][zh ? 1 : 0]
    error.hidden = false
    byId('period').textContent = zh ? '预估费用' : 'Estimated cost'
    byId('estimate').textContent = '—'
    byId('saving').textContent = error.textContent
    byId('calls').textContent = ''
    for (const bar of document.querySelectorAll('.track i')) bar.style.width = '0'
    for (const cell of document.querySelectorAll('[data-cost] td')) {
      cell.textContent = '—'
      cell.title = ''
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

form.addEventListener('input', refresh)
form.addEventListener('submit', event => event.preventDefault())
form.addEventListener('reset', () => setTimeout(refresh, 0))
language.addEventListener('click', () => { zh = !zh; translate() })
download.addEventListener('click', () => {
  if (!current) return
  const url = URL.createObjectURL(new Blob([TokenCosts.csv(current)], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.download = 'api-costs-' + current.days + 'd.csv'
  link.href = url
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
})
translate()
