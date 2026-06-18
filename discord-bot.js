require("dotenv").config({ path: ".env.local" });

const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("clientReady", () => {
  console.log(`Bot conectado: ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  console.log("Mensaje:", message.content);

  try {
  const response = await fetch("http://localhost:3000/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messages: [
        {
          role: "user",
          content: message.content,
        },
      ],
    }),
  });

  const data = await response.json();

  await message.reply(data.content || "No pude generar una respuesta.");
} catch (error) {
  console.error(error);
  await message.reply("Error conectando con GovWatch AI.");
}
});

client.login(process.env.DISCORD_TOKEN);