import mineflayer from 'mineflayer'

const BOT_COUNT = 49
const SERVER_HOST = 'us-01.cudanodes.xyz'
const SERVER_PORT = 25565
const BOT_VERSION = '1.21.8'
const SPAWN_DELAY = 4500 //Minimum 4500ms to avoid server overload

function randomName(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let name = ''
  for (let i = 0; i < length; i++) {
    name += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `BOT_${name}`
}

function createBot() {
  const username = randomName()
  const bot = mineflayer.createBot({
    host: SERVER_HOST,
    port: SERVER_PORT,
    username,
    version: BOT_VERSION,
    auth: 'offline'
  })

  bot.on('spawn', () => {
    console.log(`✅ ${username} spawned!`)

    setInterval(() => {
      const moveX = Math.random() > 0.5 ? 'forward' : 'back'
      const moveZ = Math.random() > 0.5 ? 'left' : 'right'
      const moveY = Math.random() > 0.5 ? 'jump' : null

      bot.setControlState(moveX, true)
      bot.setControlState(moveZ, true)
      if (moveY) bot.setControlState('jump', true)

      setTimeout(() => {
        bot.setControlState(moveX, false)
        bot.setControlState(moveZ, false)
        if (moveY) bot.setControlState('jump', false)
      }, 1000 + Math.random() * 2000)
    }, 2000 + Math.random() * 3000)
  })

  bot.on('error', err => console.error(`❌ ${username} error:`, err.message))
  bot.on('end', () => console.log(`${username} disconnected`))
}

for (let i = 0; i < BOT_COUNT; i++) {
  setTimeout(() => createBot(), i * SPAWN_DELAY)
}
