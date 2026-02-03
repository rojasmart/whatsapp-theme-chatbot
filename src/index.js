require("dotenv").config();

const createClient = require("./bot/client");

console.log("🚀 Iniciando bot...");

const client = createClient();
client.initialize();

// ===== Teste de mensagens =====
client.on("message", (msg) => {
  console.log("📩 Mensagem recebida:", msg.body);

  // resposta automática simples
  if (msg.body.toLowerCase() === "ping") {
    client.sendMessage(msg.from, "pong");
  }
});
