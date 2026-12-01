// Firebase 연결: 익명 로그인 + 학번·이름 기록 (실시간 데이터베이스)
// players/<열쇠> 의 열쇠 = SHA-256('churon|학번|이름') 앞 40자 → 학번과 이름을 둘 다 알아야 기록을 읽고 쓸 수 있음
// ids/<학번> = 그 학번을 처음 등록한 열쇠 (다른 이름으로 같은 학번을 쓰지 못하게)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js';
import { getDatabase, ref, get, set, update, serverTimestamp, goOnline, goOffline } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-database.js';

const app = initializeApp(window.FIREBASE);
const auth = getAuth(app);
const db = getDatabase(app);
const userP = new Promise((res) => onAuthStateChanged(auth, (u) => { if (u) res(u); }));
signInAnonymously(auth).catch((e) => console.warn('auth', e.code));

const withTimeout = (p, ms = 12000) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('').slice(0, 40);
}
const nameKey = (n) => String(n).replace(/\s+/g, '');

// 연결은 쓸 때만 잠깐 열고, 한동안 쓰지 않으면 닫음 (무료 요금제 동시 접속 100명 제한 대비)
let idle = null, pending = 0;
const wake = () => { clearTimeout(idle); goOnline(db); };
const rest = () => { clearTimeout(idle); idle = setTimeout(() => { if (!pending) goOffline(db); }, 30000); };

const api = {
  async check(id, name) {
    wake();
    try {
      await withTimeout(userP);
      const key = await sha(`churon|${id}|${nameKey(name)}`);
      const cur = (await withTimeout(get(ref(db, `ids/${id}`)))).val();
      if (cur && cur !== key) return { status: 'taken' };
      if (!cur) return { status: 'new', key };
      const data = (await withTimeout(get(ref(db, `players/${key}`)))).val();
      return { status: 'mine', key, data };
    } finally { rest(); }
  },
  async register(id, name, key) {
    wake();
    try {
      const cur = (await withTimeout(get(ref(db, `ids/${id}`)))).val();
      if (!cur) await withTimeout(set(ref(db, `ids/${id}`), key));
      else if (cur !== key) throw new Error('taken');
      await withTimeout(set(ref(db, `players/${key}`), { id, name, created: serverTimestamp(), updated: serverTimestamp() }));
    } finally { rest(); }
  },
  async contentKey() {
    wake();
    try { await withTimeout(userP); return (await withTimeout(get(ref(db, 'secret/contentKey')))).val(); } finally { rest(); }
  },
  push(key, patch) {
    wake(); pending++;
    return update(ref(db, `players/${key}`), { ...patch, updated: serverTimestamp() }).finally(() => { pending--; rest(); });
  },
};
window.__fbResolve(api);
