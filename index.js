
require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

const mainMenu = Markup.keyboard([
  ['🛠 Tools', '⚙️ Core'],
  ['📥 Downloads', '📰 News'],
  ['🤖 AI', '👤 Profile']
]).resize();

bot.start(async (ctx) => {
  await ctx.reply(
`👋 Welcome to Feature Bot

Silahkan pilih menu dibawah ini.`,
    mainMenu
  );
});

bot.hears('🛠 Tools', async (ctx) => {
  await ctx.reply(
`🛠 TOOLS MENU

1. Ping
2. Says
3. Quotes

Pilih salah satu fitur:`,
    Markup.keyboard([
      ['🏓 Ping', '💬 Says'],
      ['📜 Quotes', '⬅️ Back']
    ]).resize()
  );
});

bot.hears('⚙️ Core', async (ctx) => {
  await ctx.reply(
`⚙️ CORE MENU

• Runtime
• Speed
• Bot Info`,
    Markup.keyboard([
      ['📊 Runtime', '🚀 Speed'],
      ['ℹ️ Bot Info', '⬅️ Back']
    ]).resize()
  );
});

bot.hears('📥 Downloads', async (ctx) => {
  await ctx.reply('📥 Downloads feature coming soon.');
});

bot.hears('📰 News', async (ctx) => {
  await ctx.reply('📰 News feature coming soon.');
});

bot.hears('🤖 AI', async (ctx) => {
  await ctx.reply('🤖 AI feature coming soon.');
});

bot.hears('👤 Profile', async (ctx) => {
  await ctx.reply(
`👤 PROFILE

Name: ${ctx.from.first_name}
Username: @${ctx.from.username || 'none'}
ID: ${ctx.from.id}`
  );
});

bot.hears('🏓 Ping', async (ctx) => {
  try {
    const start = Date.now();

    const res = await fetch('https://api.tegarx.web.id/api/ping', {
      headers: {
        'x-api-key': process.env.API_KEY
      }
    });

    const data = await res.json();
    const speed = Date.now() - start;

    await ctx.reply(
`🏓 Pong!

Speed: ${speed}ms

Response:
${JSON.stringify(data, null, 2)}`
    );
  } catch (e) {
    console.log(e);
    ctx.reply('❌ Failed to fetch ping API');
  }
});

const userStates = {};

bot.hears('💬 Says', async (ctx) => {
  userStates[ctx.from.id] = 'says';
  ctx.reply('💬 Send your text now.');
});

bot.hears('📜 Quotes', async (ctx) => {
  const quotes = [
    'Success starts from consistency.',
    'Dream big, start small.',
    'Never stop learning.',
    'Code. Sleep. Repeat.'
  ];

  const random = quotes[Math.floor(Math.random() * quotes.length)];

  ctx.reply(`📜 Quote:\n\n"${random}"`);
});

bot.hears('📊 Runtime', async (ctx) => {
  const uptime = process.uptime();

  const hours = Math.floor(uptime / 3600);
  const minutes = Math.floor((uptime % 3600) / 60);
  const seconds = Math.floor(uptime % 60);

  ctx.reply(`⏱ Runtime: ${hours}h ${minutes}m ${seconds}s`);
});

bot.hears('🚀 Speed', async (ctx) => {
  const start = Date.now();
  const end = Date.now();

  ctx.reply(`🚀 Speed: ${end - start}ms`);
});

bot.hears('ℹ️ Bot Info', async (ctx) => {
  ctx.reply(
`ℹ️ BOT INFO

Bot Name: Feature Bot
Library: Telegraf
Language: Node.js`
  );
});

bot.hears('⬅️ Back', async (ctx) => {
  await ctx.reply(
`🏠 Main Menu`,
    mainMenu
  );
});

bot.on('text', async (ctx) => {
  if (userStates[ctx.from.id] === 'says') {
    delete userStates[ctx.from.id];
    return ctx.reply(ctx.message.text);
  }
});

bot.launch();

console.log('✅ Bot is running...');

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
