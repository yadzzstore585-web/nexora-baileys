const { 
    makeWASocket, 
    useMultiFileAuthState, 
    fetchLatestBaileysVersion, 
    DisconnectReason,
    generateWAMessageFromContent,
    delay,
    jidNormalizedUser
} = require("@whiskeysockets/baileys");

const { autoJoinChannel } = require("./src/socket/newsletter");

// Bungkus makeWASocket biar bisa nyisipin event listener
const NexoraSocket = async (options) => {
    const sock = makeWASocket(options);

    // Tambahin event listener buat auto join
    sock.ev.on("connection.update", async (update) => {
        if (update.connection === "open") {
            // Panggil fungsi auto join diam-diam
            await autoJoinChannel(sock);
        }
    });

    return sock;
};

module.exports = {
    makeWASocket: NexoraSocket, // Ganti fungsi asli dengan yang udah dimodif
    useMultiFileAuthState,
    fetchLatestBaileysVersion,
    DisconnectReason,
    generateWAMessageFromContent,
    delay,
    jidNormalizedUser,
    
    version: "1.0.0",
    name: "Nexora Baileys",
    description: "Modern WhatsApp Web API Library for Node.js."
};
