import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');

app.use('/screens', express.static(path.join(__dirname, 'screens'), { dotfiles: 'deny' }));
app.use('/images', express.static(path.join(__dirname, 'images'), { dotfiles: 'deny' }));

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use((_req, res) => {
  res.redirect('/screens/public-homepage/PublicHomepage.html');
});

app.listen(PORT, HOST, () => {
  console.log(`ASKHolder server running at http://${HOST}:${PORT}`);
});
