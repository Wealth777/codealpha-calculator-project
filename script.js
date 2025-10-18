// state
const exprEl = document.getElementById('expr')
const resultEl = document.getElementById('result')
const historyEl = document.getElementById('history')
const themeToggle = document.getElementById('theme-toggle')
const themePopup = document.getElementById('theme-popup')
const clearAllBtn = document.getElementById('clear-all')

let expr = ''
let cursor = 0
let lastAns = null
let history = []
const HISTORY_LIMIT = 5
let historyIndex = -1

// helpers
function renderExpr() {
  const left = expr.slice(0, cursor)
  const right = expr.slice(cursor)
  exprEl.innerHTML = ''
  const leftNode = document.createElement('span')
  leftNode.textContent = left || ''
  const caret = document.createElement('span')
  caret.className = 'caret'
  const rightNode = document.createElement('span')
  rightNode.textContent = right || ''
  exprEl.appendChild(leftNode)
  exprEl.appendChild(caret)
  exprEl.appendChild(rightNode)
}
function renderResult(v) {
  resultEl.textContent = String(v)
}
function pushHistory(text) {
  history.unshift(text)
  if (history.length > HISTORY_LIMIT) history.length = HISTORY_LIMIT
  renderHistory()
}
function renderHistory() {
  historyEl.innerHTML = ''
  history.forEach((h, i) => {
    const div = document.createElement('div')
    div.className = 'h-item'
    if (i === historyIndex) div.classList.add('active')
    div.textContent = h
    div.addEventListener('click', () => {
      useHistory(i)
    })
    historyEl.appendChild(div)
  })
}
function useHistory(i) {
  const item = history[i]
  if (!item) return
  const parts = item.split(' = ')
  const value = parts[0]
  expr = value
  cursor = expr.length
  renderExpr()
  renderResult(parts[1] || '')
  historyIndex = -1
  renderHistory()
}

// editing
function insertAtCursor(s) {
  expr = expr.slice(0, cursor) + s + expr.slice(cursor)
  cursor += s.length
  renderExpr()
}
function deleteLeft() {
  if (cursor === 0) return
  expr = expr.slice(0, cursor - 1) + expr.slice(cursor)
  cursor -= 1
  renderExpr()
}
function clearAll() {
  expr = ''
  cursor = 0
  lastAns = null
  history = []
  historyIndex = -1
  renderExpr()
  renderResult(0)
  renderHistory()
}

// evaluation
function factorial(n) {
  if (n < 0) return NaN
  if (n === 0) return 1
  let r = 1
  for (let i = 1; i <= n; i++) r *= i
  return r
}
function safeEval(input) {
  try {
    let s = input
    s = s.replace(/π/g, 'Math.PI')
    s = s.replace(/\be\b/g, 'Math.E')
    s = s.replace(/√/g, 'Math.sqrt')
    s = s.replace(/\^/g, '**')
    s = s.replace(/÷/g, '/')
    s = s.replace(/×/g, '*')
    s = s.replace(/\blog10\(/g, 'Math.log10(')
    s = s.replace(/\bln\(/g, 'Math.log(')
    s = s.replace(/\bsin\(/g, 'Math.sin(')
    s = s.replace(/\bcos\(/g, 'Math.cos(')
    s = s.replace(/\btan\(/g, 'Math.tan(')
    s = s.replace(/\bexp\(/g, 'Math.exp(')
    // factorial: handle n!
    s = s.replace(/(\d+)!/g, (_, n) => factorial(parseInt(n)))
    // allow use of Ans
    s = s.replace(/\bAns\b/g, String(lastAns === null ? 0 : lastAns))
    // evaluate
    const val = Function('return ' + s)()
    if (Number.isFinite(val)) return val
    return 'Error'
  } catch (e) {
    return 'Error'
  }
}

// UI wiring
document.querySelectorAll('.num, .op, .fn').forEach(btn => {
  btn.addEventListener('click', e => {
    const v = e.currentTarget.dataset.value || e.currentTarget.textContent.trim()
    if (v === 'pi') insertAtCursor('π')
    else insertAtCursor(v)
  })
})

document.getElementById('btn-del').addEventListener('click', () => deleteLeft())
document.getElementById('btn-eq').addEventListener('click', () => evaluate())
document.getElementById('btn-fact').addEventListener('click', () => insertAtCursor('!'))
document.getElementById('btn-ans').addEventListener('click', () => {
  if (lastAns !== null) insertAtCursor(String(lastAns))
})
clearAllBtn.addEventListener('click', () => clearAll())

function evaluate() {
  if (!expr) return
  const out = safeEval(expr)
  renderResult(out)
  pushHistory(expr + ' = ' + out)
  lastAns = out
  expr = ''
  cursor = 0
  renderExpr()
}

// keyboard and arrows
window.addEventListener('keydown', (ev) => {
  const k = ev.key
  if (/^[0-9]$/.test(k)) insertAtCursor(k)
  else if (k === '.') insertAtCursor('.')
  else if (k === '+') insertAtCursor('+')
  else if (k === '-') insertAtCursor('-')
  else if (k === '*') insertAtCursor('*')
  else if (k === '/') insertAtCursor('/')
  else if (k === 'Enter') { ev.preventDefault(); evaluate() }
  else if (k === 'Backspace') deleteLeft()
  else if (k === 'ArrowLeft') {
    cursor = Math.max(0, cursor - 1)
    renderExpr()
  } else if (k === 'ArrowRight') {
    cursor = Math.min(expr.length, cursor + 1)
    renderExpr()
  } else if (k === 'ArrowUp') {
    if (history.length === 0) return
    historyIndex = Math.min(historyIndex + 1, history.length - 1)
    highlightHistory()
  } else if (k === 'ArrowDown') {
    if (history.length === 0) return
    historyIndex = Math.max(historyIndex - 1, -1)
    highlightHistory()
  }
})

function highlightHistory() {
  if (historyIndex === -1) {
    renderHistory()
    return
  }
  const item = history[historyIndex]
  renderHistory()
  const children = Array.from(historyEl.children)
  if (children[historyIndex]) children[historyIndex].classList.add('active')
  if (item) {
    const parts = item.split(' = ')
    renderResult(parts[1] || '')
  }
}

// theme popup logic
themeToggle.addEventListener('click', () => {
  const shown = themePopup.getAttribute('aria-hidden') === 'false'
  themePopup.style.display = shown ? 'none' : 'flex'
  themePopup.setAttribute('aria-hidden', shown)
})
document.querySelectorAll('.tp-swatch').forEach(b => {
  b.addEventListener('click', (e) => {
    const t = e.currentTarget.dataset.theme
    document.body.setAttribute('data-theme', t)
    themePopup.style.display = 'none'
    themePopup.setAttribute('aria-hidden', 'true')
  })
})

// focus screen to capture keyboard
document.getElementById('screen').addEventListener('click', () => {
  document.getElementById('screen').focus()
})

// initial render
renderExpr()
renderResult(0)
renderHistory()