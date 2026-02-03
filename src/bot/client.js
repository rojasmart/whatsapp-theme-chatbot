const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

function createClient() {
  const client = new Client({
    authStrategy: new LocalAuth(), // salva sessão automaticamente
    puppeteer: {
      headless: true, // true = sem abrir navegador
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    },
  });

  client.on("qr", (qr) => {
    console.log("📱 Escaneia o QR Code abaixo:");
    qrcode.generate(qr, { small: true });
  });

  client.on("ready", () => {
    console.log("✅ WhatsApp conectado e pronto!");
  });

  client.on("auth_failure", () => {
    console.error("❌ Falha na autenticação");
  });

  client.on("disconnected", (reason) => {
    console.log("⚠️ WhatsApp desconectado:", reason);
  });

  return client;
}

module.exports = createClient;
