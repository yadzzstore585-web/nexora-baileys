const { 
    makeWASocket, 
    useMultiFileAuthState, 
    fetchLatestBaileysVersion, 
    DisconnectReason,
    generateWAMessageFromContent,
    delay,
    jidNormalizedUser
} = require("@whiskeysockets/baileys");

module.exports = {
    makeWASocket,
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
