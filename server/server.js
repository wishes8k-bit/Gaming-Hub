import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';

const db = new Database ('news.db', { readonly: true});
const app = express();
app.use(cors())

app.get('/api/posts', (req, res) => {
    const rows = db.prepare(
        'SELECT * FROM posts ORDER BY created_at DESC LIMIT 50'
    ).all();
    res.json(rows);
});

app.listen(3001);