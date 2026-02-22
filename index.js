require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN;
if (!token) {
  console.error('BOT_TOKEN не задан в .env');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

const greetings = [
  'Привет, мой друг!',
  'Hello, my friend!',
  'How are you?',
];

bot.on('message', (msg) => {
  const reply = greetings[Math.floor(Math.random() * greetings.length)];
  bot.sendMessage(msg.chat.id, reply);
});

console.log('Бот запущен...');
