
const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder
} = require("discord.js");

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;

if (!token || !clientId) {
  throw new Error("Missing DISCORD_TOKEN or CLIENT_ID");
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Kiểm tra bot"),

  new SlashCommandBuilder()
    .setName("status")
    .setDescription("Xem trạng thái bot"),

  new SlashCommandBuilder()
    .setName("help")
    .setDescription("Xem hướng dẫn sử dụng")
].map(command => command.toJSON());

client.once("ready", async () => {
  console.log(`Bot online: ${client.user.tag}`);

  const rest = new REST({ version: "10" }).setToken(token);

  try {
    await rest.put(
      Routes.applicationCommands(clientId),
      { body: commands }
    );
    console.log("Slash commands registered!");
  } catch (error) {
    console.error("Command registration failed:", error);
  }
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply("🏓 Pong! Bot đang hoạt động.");
  }

  if (interaction.commandName === "status") {
    await interaction.reply(
      `🟢 Online\nPing: ${client.ws.ping}ms\nServers: ${client.guilds.cache.size}`
    );
  }

  if (interaction.commandName === "help") {
    await interaction.reply(
      "📋 Lệnh bot:\n/ping — Kiểm tra bot\n/status — Trạng thái\n/help — Trợ giúp"
    );
  }
});

client.login(token);
