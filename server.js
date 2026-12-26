const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');

// entrega a página do jogo
const pagina = fs.readFileSync(path.join(__dirname, 'index.html'));
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(pagina);
});

// salas online: o servidor só repassa os dados entre os jogadores
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 16 * 1024 });
const salas = new Map();
let seq = 0;

wss.on('connection', (ws, req) => {
  ws.on('error', () => {});
  const nome = new URL(req.url, 'http://x').searchParams.get('sala') || '';
  if (!/^uc-[a-z0-9]{1,8}$/.test(nome)) return ws.close();
  const sala = salas.get(nome) || new Set();
  if (sala.size >= 12) return ws.close();
  salas.set(nome, sala);

  ws.id = 'p' + (++seq);
  ws.presence = {};
  sala.add(ws);

  const avisa = novo => {
    const peers = [...sala].map(c => ({ id: c.id, presence: c.presence }));
    for (const c of sala) c.send(JSON.stringify(c === novo ? { eu: c.id, peers } : { peers }));
  };
  avisa(ws);

  ws.visto = Date.now();
  ws.on('message', dados => {
    ws.visto = Date.now();
    const texto = String(dados);
    if (texto === '.') return;                    // sinal de "ainda estou aqui"
    if (texto === 'x') return ws.terminate();     // saiu: some na hora
    try { Object.assign(ws.presence, JSON.parse(dados)); avisa(); } catch (e) {}
  });
  ws.on('close', () => {
    sala.delete(ws);
    if (sala.size) avisa(); else salas.delete(nome);
  });
});

// remove em poucos segundos quem caiu sem avisar
setInterval(() => {
  for (const ws of wss.clients) if (Date.now() - ws.visto > 6000) ws.terminate();
}, 1000);

server.listen(process.env.PORT || 3000, () => console.log('Jogo no ar'));
