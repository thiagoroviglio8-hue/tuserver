require("dotenv").config();
const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} = require("discord.js");

const required = ["DISCORD_TOKEN", "CLIENT_ID", "OWNER_ID"];
for (const key of required) {
  if (!process.env[key]) {
    console.error(`Falta configurar ${key} en discord-bot/.env`);
    process.exit(1);
  }
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const ownerId = process.env.OWNER_ID;

const commands = [
  new SlashCommandBuilder()
    .setName("caos")
    .setDescription("Inicia una simulación divertida de caos (no modifica el servidor)."),
  new SlashCommandBuilder()
    .setName("emergencia")
    .setDescription("Detiene la simulación y muestra el estado seguro.")
].map(command => command.toJSON());

async function registerCommands() {
  const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);
  const route = process.env.GUILD_ID
    ? Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID)
    : Routes.applicationCommands(process.env.CLIENT_ID);

  await rest.put(route, { body: commands });
  console.log("Comandos slash registrados.");
}

client.once("ready", () => {
  console.log(`Conectado como ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {
  if (interaction.isButton()) {
    if (interaction.user.id !== ownerId) {
      return interaction.reply({
        content: "⛔ Estos botones están reservados al propietario del bot.",
        ephemeral: true
      });
    }

    if (interaction.customId === "chaos_details") {
      return interaction.reply({
        content: [
          "📋 **Detalles de la simulación**",
          "• Mensajes sorpresa: simulados.",
          "• Cambios de roles/canales: solo ficticios.",
          "• Expulsiones y eliminaciones reales: desactivadas.",
          "No se modificó ningún elemento del servidor."
        ].join("\n"),
        ephemeral: true
      });
    }

    if (interaction.customId === "chaos_emergency") {
      return interaction.update({
        embeds: [
          new EmbedBuilder()
            .setColor(0x2ECC71)
            .setTitle("🛑 MODO EMERGENCIA ACTIVADO")
            .setDescription("La simulación se detuvo. No hay cambios reales ni tareas pendientes.")
        ],
        components: []
      });
    }
    return;
  }

  if (!interaction.isChatInputCommand()) return;

  if (interaction.user.id !== ownerId) {
    return interaction.reply({
      content: "⛔ Este comando está reservado al propietario del bot.",
      ephemeral: true
    });
  }

  if (interaction.commandName === "caos") {
    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle("🌪️ CHAOS DESTROYER — SIMULACIÓN")
      .setDescription([
        "¡Se ha activado el modo caos de prueba!",
        "",
        "🎭 Evento ficticio: roles cambiando de nombre…",
        "📢 Evento ficticio: mensajes sorpresa…",
        "🌀 Evento ficticio: canales en modo confusión…",
        "",
        "**Todo es una simulación:** no se expulsó a nadie, no se borró ni modificó ningún canal, rol o ajuste."
      ].join("\n"))
      .setFooter({ text: "Modo seguro · No se realizaron cambios reales" });

    const buttons = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("chaos_details")
        .setLabel("Ver detalles")
        .setEmoji("📋")
        .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
        .setCustomId("chaos_emergency")
        .setLabel("Modo emergencia")
        .setEmoji("🛑")
        .setStyle(ButtonStyle.Danger)
    );

    return interaction.reply({ embeds: [embed], components: [buttons] });
  }

  if (interaction.commandName === "emergencia") {
    const embed = new EmbedBuilder()
      .setColor(0x2ECC71)
      .setTitle("🛑 MODO EMERGENCIA")
      .setDescription("La simulación quedó detenida. No hay tareas destructivas ni cambios pendientes.");
    return interaction.reply({ embeds: [embed], ephemeral: true });
  }
});

(async () => {
  try {
    await registerCommands();
    await client.login(process.env.DISCORD_TOKEN);
  } catch (error) {
    console.error("No se pudo iniciar el bot:", error);
    process.exit(1);
  }
})();
