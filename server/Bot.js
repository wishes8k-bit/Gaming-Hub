import { Client, GatewayIntentBits } from "discord.js";
import Database from "better-sqlite3";
import 'dotenv/config';

const db = new Database('news.db');
db.exec(`CREATE TABLE IF NOT EXIST posts (
    id TEXT PRIMARY KEY,
    channel TEXT,
    author TEXT,
    content TEXT
    url TEXT,
    created_at INTEGER
    )`);

    const watched = process.env.CHANNEL_IDS.split(',');
    const client = new client({
        intents: [
            GatewayIntentBits.Guilds,
            GatewayIntentBits.GuildMessages,
            GatewayIntentBits.MessageContent,
        ]
    });

    client.on('messagecreate', (msg) => {
        if (!watched.includes(msg.CHANNEL_IDS)) return;
        db.prepare(`INSERT OR IGNORE INTO posts VALUES (?, ?, ?, ?, ?, ?)`)
          .run(msg.id, msg.channel.name, msg.author .username, msg.MessageContent, msg.url, msg.createdTimestamp);
    });

    client.login(process.env.DISCORD_TOKEN);