const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const targets = await fetch('http://127.0.0.1:9223/json').then((response) => response.json())
const target = targets.find((item) => item.type === 'page')
if (!target) throw new Error('Página de teste não encontrada')

const socket = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true })
  socket.addEventListener('error', reject, { once: true })
})
let id = 0
const pending = new Map()
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data)
  if (!message.id || !pending.has(message.id)) return
  const { resolve, reject } = pending.get(message.id)
  pending.delete(message.id)
  if (message.error) reject(new Error(message.error.message))
  else resolve(message.result)
})
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const requestId = ++id
  pending.set(requestId, { resolve, reject })
  socket.send(JSON.stringify({ id: requestId, method, params }))
})
const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
  return result.result.value
}

await send('Runtime.enable')
await sleep(1200)
const before = await evaluate(`(() => { const el=document.querySelector('.diagram-node'); const r=el.getBoundingClientRect(); return { transform:el.getAttribute('transform'), x:r.x+r.width/2, y:r.y+r.height/2 } })()`)
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: before.x, y: before.y, button: 'left', buttons: 1, clickCount: 1 })
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: before.x + 90, y: before.y + 55, button: 'left', buttons: 1 })
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: before.x + 90, y: before.y + 55, button: 'left', buttons: 0, clickCount: 1 })
await sleep(250)
const after = await evaluate(`document.querySelector('.diagram-node').getAttribute('transform')`)
if (before.transform === after) throw new Error('O bloco não mudou de posição após o arraste')

const outputBefore = await evaluate(`document.querySelectorAll('.edge-output').length`)
await evaluate(`[...document.querySelectorAll('.part-toggles button')].find((button) => button.textContent.trim()==='SAI').click()`)
await sleep(150)
const outputAfter = await evaluate(`document.querySelectorAll('.edge-output').length`)
if (!(outputBefore > 0 && outputAfter === 0)) throw new Error('O controle SAI não ocultou as saídas')

await evaluate(`document.querySelector('button[aria-label="Restaurar layout e visualização"]').click()`)
await sleep(150)
const restored = await evaluate(`document.querySelector('.diagram-node').getAttribute('transform')`)
if (restored !== before.transform) throw new Error('A restauração não recuperou o layout original')

console.log(JSON.stringify({ drag: 'ok', visibility: 'ok', reset: 'ok', before: before.transform, moved: after }, null, 2))
socket.close()
