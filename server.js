const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const QUESTIONS = require('./questions');

const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'thaydat';
const TITLE = process.env.QUIZ_TITLE || 'Đố vui Lớp Toán IMSO thầy Đạt ngày 16/12/2026 – Dấu hiệu chia hết';
// Mỗi bộ câu hỏi có mã riêng, kết quả lưu file riêng (đổi câu hỏi thì bảng kết quả mới)
const QUIZ_ID = crypto.createHash('sha256').update(JSON.stringify(QUESTIONS) + TITLE).digest('hex').slice(0, 8);
const LIMIT_MS = Math.round(Number(process.env.TIME_LIMIT_MIN || 5) * 60 * 1000);
const GRACE_MS = 5000;
const DATA_DIR = process.env.RAILWAY_VOLUME_MOUNT_PATH || process.env.DATA_DIR || path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'results-' + QUIZ_ID + '.json');

let sessions = {};
try { sessions = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch (e) { sessions = {}; }
// Tự xoá kết quả của các ngày trước (tính theo giờ Việt Nam, UTC+7)
const vnDay = (ms) => new Date(ms + 7 * 3600 * 1000).toISOString().slice(0, 10);
function prune() {
  const today = vnDay(Date.now());
  let removed = 0;
  for (const [id, s] of Object.entries(sessions)) if (vnDay(s.startedAt) !== today) { delete sessions[id]; removed++; }
  if (removed) { console.log('Đã tự xoá ' + removed + ' lượt làm của ngày trước'); save(); }
}
setInterval(prune, 10 * 60 * 1000);

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(DATA_FILE, JSON.stringify(sessions)); } catch (e) { console.error('save failed', e.message); }
  }, 300);
}

const page = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8').replace(/__TITLE__/g, TITLE);

function send(res, code, body, type = 'application/json; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve) => {
    let d = '';
    req.on('data', (c) => { d += c; if (d.length > 1e5) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(d || '{}')); } catch (e) { resolve({}); } });
  });
}
const deadline = (s) => s.startedAt + LIMIT_MS;
const expired = (s) => Date.now() > deadline(s) + GRACE_MS;
function finishIfExpired(s) { if (!s.finishedAt && expired(s)) { s.finishedAt = Math.min(Date.now(), deadline(s)); s.timedOut = true; save(); } }
function publicQuestions() { return QUESTIONS.map((x) => ({ q: x.q, options: x.options })); }
function grade(s) {
  const detail = QUESTIONS.map((x, i) => ({
    q: x.q, options: x.options, chosen: s.answers[i] ?? null, answer: x.answer, correct: s.answers[i] === x.answer, explain: x.explain
  }));
  return { score: detail.filter((d) => d.correct).length, total: QUESTIONS.length, detail };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;
  try {
    if (req.method === 'GET' && p === '/') return send(res, 200, page('index.html'), 'text/html; charset=utf-8');
    if (req.method === 'GET' && p === '/admin') return send(res, 200, page('admin.html'), 'text/html; charset=utf-8');
    if (req.method === 'GET' && p === '/api/questions') return send(res, 200, { title: TITLE, questions: publicQuestions(), limitMs: LIMIT_MS, quizId: QUIZ_ID });

    if (req.method === 'POST' && p === '/api/start') {
      const b = await readBody(req);
      const name = String(b.name || '').trim().slice(0, 60);
      if (!name) return send(res, 400, { error: 'Thiếu tên' });
      const norm = (x) => x.normalize('NFC').toLowerCase().replace(/\s+/g, ' ');
      if (Object.values(sessions).some((x) => norm(x.name) === norm(name))) return send(res, 409, { error: 'dup' });
      const id = crypto.randomBytes(8).toString('hex');
      sessions[id] = { id, name, startedAt: Date.now(), current: 0, answers: {}, finishedAt: null };
      save();
      return send(res, 200, { id, deadline: deadline(sessions[id]), now: Date.now() });
    }
    if (req.method === 'GET' && p === '/api/session') {
      const s = sessions[url.searchParams.get('id')];
      if (!s) return send(res, 404, { error: 'not found' });
      finishIfExpired(s);
      return send(res, 200, { deadline: deadline(s), now: Date.now(), name: s.name, current: s.current, answers: s.answers, finished: !!s.finishedAt, result: s.finishedAt ? grade(s) : null });
    }
    if (req.method === 'POST' && p === '/api/answer') {
      const b = await readBody(req);
      const s = sessions[b.id];
      if (!s) return send(res, 404, { error: 'not found' });
      finishIfExpired(s);
      if (s.finishedAt) return send(res, 409, { error: 'Hết giờ hoặc đã nộp bài', finished: true });
      const q = Number(b.q), c = Number(b.choice);
      if (!(q >= 0 && q < QUESTIONS.length) || !(c >= 0 && c < QUESTIONS[q].options.length)) return send(res, 400, { error: 'bad' });
      // Chỉ được trả lời câu đang làm; đã qua câu thì không sửa lại được
      if (q !== s.current) return send(res, 423, { error: 'Câu này đã chốt, không sửa được', current: s.current });
      s.answers[q] = c;
      const nx = Number(b.next ?? q);
      if (nx === q + 1 && q < QUESTIONS.length - 1) s.current = q + 1;
      s.lastAt = Date.now();
      save();
      return send(res, 200, { ok: true });
    }
    if (req.method === 'POST' && p === '/api/position') {
      const b = await readBody(req);
      const s = sessions[b.id];
      return send(res, 200, { ok: true, current: s ? s.current : 0 });
    }
    if (req.method === 'POST' && p === '/api/finish') {
      const b = await readBody(req);
      const s = sessions[b.id];
      if (!s) return send(res, 404, { error: 'not found' });
      finishIfExpired(s);
      if (!s.finishedAt) { if (Date.now() >= deadline(s) - 2000) s.timedOut = true; s.finishedAt = Math.min(Date.now(), deadline(s)); save(); }
      return send(res, 200, Object.assign(grade(s), { timedOut: !!s.timedOut }));
    }

    if (p.startsWith('/api/admin')) {
      if (url.searchParams.get('key') !== ADMIN_KEY) return send(res, 401, { error: 'Sai mật khẩu' });
      if (req.method === 'GET' && p === '/api/admin') {
        prune();
        Object.values(sessions).forEach(finishIfExpired);
        const list = Object.values(sessions).sort((a, b) => a.startedAt - b.startedAt).map((s) => ({
          id: s.id, name: s.name, startedAt: s.startedAt, finishedAt: s.finishedAt, lastAt: s.lastAt || s.startedAt, current: s.current,
          answers: s.finishedAt ? s.answers : {}, score: s.finishedAt ? grade(s).score : null, timedOut: !!s.timedOut, deadline: deadline(s)
        }));
        return send(res, 200, { title: TITLE, questions: QUESTIONS, sessions: list });
      }
      if (req.method === 'POST' && p === '/api/admin/delete') {
        const b = await readBody(req);
        if (b.id === '*') sessions = {}; else delete sessions[b.id];
        save();
        return send(res, 200, { ok: true });
      }
    }
    send(res, 404, { error: 'not found' });
  } catch (e) {
    console.error(e);
    send(res, 500, { error: 'server error' });
  }
});
prune();
server.listen(PORT, () => console.log('Quiz running on port ' + PORT + ', data: ' + DATA_FILE));
