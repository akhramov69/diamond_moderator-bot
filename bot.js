const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.8019391844:AAEoFJmdRVtHmvFQ5kCQIQqiFZH5kpZlcd0);

const linkRegex = /(https?:\/\/|t\.me\/)/;

// START
bot.start(ctx => {
  ctx.reply(
`👋 Salom bu bot @Javohir_Writes ga tegishli!
Men guruhni nazorat qiluvchi botman 🤖

🔗 Reklama o‘chiriladi
🔇 /mute 10m | /mute 1h (reply bilan)
🔊 /unmute (reply bilan)
🚫 /ban (reply bilan)

Botni guruhga admin qiling.`
  );
});

// ANTI ADS
bot.on('text', async ctx => {
  if (['group', 'supergroup'].includes(ctx.chat.type)) {
    if (linkRegex.test(ctx.message.text)) {
      try {
        await ctx.deleteMessage();
        await ctx.reply(`${ctx.from.first_name}, reklama taqiqlangan ❗`);
      } catch {}
    }
  }
});

// MUTE
bot.command('mute', async ctx => {
  if (!ctx.message.reply_to_message) return ctx.reply("Reply qilib yoz: /mute 10m");

  const time = ctx.message.text.split(' ')[1];
  if (!time) return;

  let seconds = 0;
  if (time.endsWith('m')) seconds = parseInt(time) * 60;
  if (time.endsWith('h')) seconds = parseInt(time) * 3600;

  await ctx.telegram.restrictChatMember(
    ctx.chat.id,
    ctx.message.reply_to_message.from.id,
    {
      permissions: { can_send_messages: false },
      until_date: Math.floor(Date.now() / 1000) + seconds
    }
  );

  ctx.reply("🔇 User mute qilindi");
});

// UNMUTE
bot.command('unmute', async ctx => {
  if (!ctx.message.reply_to_message) return;

  await ctx.telegram.restrictChatMember(
    ctx.chat.id,
    ctx.message.reply_to_message.from.id,
    {
      can_send_messages: true,
      can_send_media_messages: true,
      can_send_other_messages: true,
      can_add_web_page_previews: true
    }
  );

  ctx.reply("🔊 User unmute qilindi");
});

// BAN
bot.command('ban', async ctx => {
  if (!ctx.message.reply_to_message) return;

  await ctx.telegram.banChatMember(
    ctx.chat.id,
    ctx.message.reply_to_message.from.id
  );

  ctx.reply("🚫 User ban qilindi");
});

bot.launch();
console.log("✅ Bot ishga tushdi");
