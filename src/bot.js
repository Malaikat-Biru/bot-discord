import "dotenv/config";

import {
  Client,
  GatewayIntentBits,
  Events,
  EmbedBuilder,
} from "discord.js";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`✅ Malaikat Biru Bot aktif sebagai ${readyClient.user.tag}`);
});

client.on(Events.GuildMemberAdd, async (member) => {
  try {
    const welcomeChannelId = process.env.WELCOME_CHANNEL_ID;

    if (!welcomeChannelId) {
      console.error("❌ WELCOME_CHANNEL_ID belum diisi di file .env");
      return;
    }

    const channel = await member.guild.channels.fetch(welcomeChannelId).catch(() => null);

    if (!channel) {
      console.error("❌ Channel welcome tidak ditemukan. Cek WELCOME_CHANNEL_ID.");
      return;
    }

    const welcomeEmbed = new EmbedBuilder()
      .setColor("#0EA5E9")
      .setTitle("🌙 Pengelana Baru Telah Datang")
      .setDescription(
        [
          `Yo ${member}, welcome ke **Malaikat Biru Community** ✨`,
          "",
          "Akhirnya ada Pengelana baru yang nyampe ke markas.",
          "",
          "Di sini kamu bisa:",
          "⚔️ cari party",
          "🤖 bahas AOI Tools",
          "🛡️ kenalan sama fitur Guilds",
          "🎨 flex drop/fashion",
          "💬 ngobrol santai sama player Toram lain",
          "",
          "Ambil role dulu, baca guide, terus bebas jelajah.",
          "Newbie aman, jadi jangan malu nanya yaa 🌙",
        ].join("\n")
      )
      .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
      .setFooter({
        text: "Malaikat Biru • Markas Para Pengelana",
      })
      .setTimestamp();

    await channel.send({
      content: `Yo ${member}, welcome ke Markas Malaikat Biru 🌙`,
      embeds: [welcomeEmbed],
    });
  } catch (error) {
    console.error("❌ Gagal mengirim welcome message:", error);
  }
});

client.login(process.env.DISCORD_TOKEN);