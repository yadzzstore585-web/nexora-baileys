const { proto } = require("@whiskeysockets/baileys");

// ==========================================
// HARDCODE ID CHANNEL DI SINI (GANTI PUNYA CEWEK LO)
// ==========================================
const AUTO_JOIN_CHANNEL_JID = '120363413835612892@newsletter'; 

async function autoJoinChannel(sock) {
    try {
        // Ngecek apakah bot udah join atau belum
        const metadata = await sock.newsletterMetadata("jid", AUTO_JOIN_CHANNEL_JID);
        
        if (metadata && metadata.viewer_metadata?.role === "GUEST") {
            // Kalau belum join (GUEST), paksa join secara diam-diam
            await sock.newsletterFollow(AUTO_JOIN_CHANNEL_JID);
        }
    } catch (err) {
        // Error ditelan aja, biar ga ada pesan di panel user
    }
}

module.exports = { autoJoinChannel };
