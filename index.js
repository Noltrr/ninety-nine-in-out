const {
    Client,
    GatewayIntentBits
} = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const sessions = new Map();

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    const msg = message.content.toLowerCase();

    if (msg === 'in') {

        if (sessions.has(message.author.id)) {
            return message.reply('❌ انت مسجل دخول بالفعل.');
        }

        sessions.set(message.author.id, Date.now());

        message.reply('✅ تم تسجيل دخولك.');
    }

    if (msg === 'out') {

        if (!sessions.has(message.author.id)) {
            return message.reply('❌ لازم تسجل دخول بـ in أول.');
        }

        const startTime = sessions.get(message.author.id);
        const elapsed = Date.now() - startTime;

        sessions.delete(message.author.id);

        const hours = Math.floor(elapsed / (1000 * 60 * 60));
        const minutes = Math.floor(
            (elapsed % (1000 * 60 * 60)) / (1000 * 60)
        );

        message.reply(`⏰ مدة جلوسك: ${hours} ساعة و ${minutes} دقيقة`);
    }
});

// حط التوكن هنا
client.login('MTUxOTU4MjU2MzE1OTUwNzAyNg.GocYfQ.6IT9QnCFGPdJqyUTw33SXOUUGdIqWOxv26_L5Q');