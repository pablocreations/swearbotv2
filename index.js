require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const Filter = require("leo-profanity");

Filter.loadDictionary();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
  client.user.setActivity("watching your language 😐");
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  if (Filter.check(message.content)) {
    message.delete().catch(() => {});
    message.channel.send(`⚠️ ${message.author}, watch your language.`);
  }
});

client.login(process.env.TOKEN);
