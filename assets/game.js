const VER = '2612091330';
// 등장인물 그림 (SVG, 직접 그림). mood: n 보통 · h 기쁨 · s 놀람 · a 화남 · x 쓰러짐
const INK = '#2b2b33', SK = '#ffdcbf', SKD = '#f3bf98';
const svg = (inner) => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

function eyes(x1, x2, y, mood, r = 1) {
  if (mood === 'h') return `<path d="M${x1 - 7 * r} ${y + 2} q${7 * r} -10 ${14 * r} 0 M${x2 - 7 * r} ${y + 2} q${7 * r} -10 ${14 * r} 0" stroke="${INK}" stroke-width="${3.6 * r}" fill="none" stroke-linecap="round"/>`;
  if (mood === 'x') return `<path d="M${x1 - 6} ${y - 6} l12 12 m0 -12 l-12 12 M${x2 - 6} ${y - 6} l12 12 m0 -12 l-12 12" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`;
  if (mood === 's') return `<circle cx="${x1}" cy="${y}" r="${6.5 * r}" fill="#fff" stroke="${INK}" stroke-width="2.6"/><circle cx="${x2}" cy="${y}" r="${6.5 * r}" fill="#fff" stroke="${INK}" stroke-width="2.6"/><circle cx="${x1}" cy="${y}" r="${2.4 * r}" fill="${INK}"/><circle cx="${x2}" cy="${y}" r="${2.4 * r}" fill="${INK}"/>`;
  const brow = mood === 'a' ? `<path d="M${x1 - 9} ${y - 13} l14 6 M${x2 + 9} ${y - 13} l-14 6" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>` : '';
  return `${brow}<ellipse cx="${x1}" cy="${y}" rx="${4.4 * r}" ry="${5.8 * r}" fill="${INK}"/><ellipse cx="${x2}" cy="${y}" rx="${4.4 * r}" ry="${5.8 * r}" fill="${INK}"/><circle cx="${x1 + 1.6}" cy="${y - 2.2}" r="1.7" fill="#fff"/><circle cx="${x2 + 1.6}" cy="${y - 2.2}" r="1.7" fill="#fff"/>`;
}
function mouth(cx, cy, mood) {
  if (mood === 'h') return `<path d="M${cx - 11} ${cy - 3} q11 15 22 0 z" fill="#c2255c"/>`;
  if (mood === 's' || mood === 'x') return `<ellipse cx="${cx}" cy="${cy + 2}" rx="5" ry="6.5" fill="#c2255c"/>`;
  if (mood === 'a') return `<path d="M${cx - 9} ${cy + 5} q9 -8 18 0" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  return `<path d="M${cx - 8} ${cy} q8 8 16 0" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
}
const blush = `<ellipse cx="72" cy="124" rx="8" ry="4.5" fill="#ff8fa3" opacity=".45"/><ellipse cx="128" cy="124" rx="8" ry="4.5" fill="#ff8fa3" opacity=".45"/>`;

// ── 교복 입은 학생 (교과서 인물)
function student(o) {
  return (mood = 'n') => {
    const hair = o.hair;
    let back = '', front = '';
    if (o.style === 'long') {
      back = `<path d="M50 98 q-10 72 18 96 h64 q28 -24 18 -96 z" fill="${hair}"/>`;
      front = `<path d="M54 100 q-2 -60 46 -62 q48 2 46 62 q-10 -20 -24 -30 q-26 12 -58 2 q-8 12 -10 28z" fill="${hair}"/>`;
    } else if (o.style === 'bob') {
      back = `<path d="M50 100 q-6 46 14 60 h72 q20 -14 14 -60 z" fill="${hair}"/>`;
      front = `<path d="M52 104 q-2 -64 48 -66 q50 2 48 66 q-8 -6 -14 -26 q-22 6 -48 -6 q-12 16 -34 32z" fill="${hair}"/>`;
    } else if (o.style === 'pony') {
      back = `<path d="M140 72 q30 10 26 60 q-10 -20 -24 -26z" fill="${hair}"/>`;
      front = `<path d="M54 100 q-2 -62 46 -64 q48 2 46 64 q-8 -24 -20 -32 q-30 10 -60 0 q-8 10 -12 32z" fill="${hair}"/>`;
    } else if (o.style === 'spiky') {
      front = `<path d="M54 96 l-4 -32 l16 10 l4 -24 l16 16 l12 -24 l12 22 l16 -16 l4 24 l16 -8 l-6 32 q-18 -18 -46 -18 q-28 0 -46 18z" fill="${hair}"/>`;
    } else {
      front = `<path d="M54 98 q-2 -60 46 -62 q48 2 46 62 q-6 -20 -18 -26 q-30 10 -60 -2 q-10 8 -14 28z" fill="${hair}"/>`;
    }
    const glasses = o.glasses ? `<g fill="none" stroke="${INK}" stroke-width="3"><circle cx="84" cy="108" r="12"/><circle cx="116" cy="108" r="12"/><path d="M96 107 h8"/></g>` : '';
    const pin = o.pin ? `<rect x="118" y="66" width="18" height="7" rx="3.5" fill="${o.pin}" transform="rotate(-18 127 70)"/>` : '';
    const body = `<path d="M36 200 q4 -40 48 -46 h32 q44 6 48 46z" fill="#fff"/>
      <path d="M40 200 q4 -36 42 -42 l18 32 l18 -32 q38 6 42 42z" fill="${o.vest || '#868c99'}"/>
      <path d="M95 158 h10 l3 9 l-8 32 l-8 -32z" fill="${o.tie || '#38406a'}"/>
      <path d="M84 152 l16 14 l16 -14 l-4 -4 l-12 10 l-12 -10z" fill="#fff" stroke="#dee2e6" stroke-width="1.5"/>`;
    return svg(`${back}${body}<rect x="89" y="136" width="22" height="20" rx="6" fill="${SKD}"/>
      <ellipse cx="55" cy="110" rx="8" ry="11" fill="${SKD}"/><ellipse cx="145" cy="110" rx="8" ry="11" fill="${SKD}"/>
      <ellipse cx="100" cy="106" rx="45" ry="47" fill="${SK}"/>${front}${pin}${blush}
      ${eyes(84, 116, 108, mood)}${glasses}${mouth(100, 130, mood)}`);
  };
}

// ── 주인공 탐정 (나)
function me(mood = 'n') {
  return svg(`<path d="M30 200 q6 -44 54 -50 l16 30 l16 -30 q48 6 54 50z" fill="#d9b98a"/>
    <path d="M84 150 l16 30 l-14 4 l-16 -26z M116 150 l-16 30 l14 4 l16 -26z" fill="#b8955f"/>
    <circle cx="70" cy="178" r="4" fill="#7a5a2f"/><circle cx="130" cy="178" r="4" fill="#7a5a2f"/>
    <rect x="89" y="134" width="22" height="20" rx="6" fill="${SKD}"/>
    <ellipse cx="55" cy="108" rx="8" ry="11" fill="${SKD}"/><ellipse cx="145" cy="108" rx="8" ry="11" fill="${SKD}"/>
    <ellipse cx="100" cy="104" rx="45" ry="46" fill="${SK}"/>
    <path d="M56 92 q10 -10 22 -6 q-2 10 -12 16 q14 -4 22 -14 q4 12 -2 20 q16 -8 22 -22 q6 12 30 14 q-2 -10 -8 -16" fill="#4a3426"/>
    <path d="M50 80 q50 -66 100 0 z" fill="#8d6e63"/><path d="M50 80 q50 -14 100 0 v8 q-50 -12 -100 0z" fill="#5d4037"/>
    <path d="M44 86 q56 -16 112 0 q2 8 -6 10 q-50 -14 -100 0 q-8 -2 -6 -10z" fill="#6d4c41"/>
    ${blush}${eyes(84, 116, 108, mood)}${mouth(100, 128, mood)}
    <g transform="rotate(-30 166 168)"><rect x="162" y="168" width="9" height="30" rx="4" fill="#5d4037"/><circle cx="166" cy="158" r="15" fill="#d0ebff" fill-opacity=".85" stroke="#5d4037" stroke-width="6"/></g>`);
}

// ── 부엉 반장 (안내자)
function owl(mood = 'n') {
  let eye;
  if (mood === 'h') eye = `<path d="M66 90 q12 -14 24 0 M110 90 q12 -14 24 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  else if (mood === 's') eye = `<circle cx="78" cy="86" r="7" fill="${INK}"/><circle cx="122" cy="86" r="7" fill="${INK}"/><circle cx="80" cy="83" r="2.4" fill="#fff"/><circle cx="124" cy="83" r="2.4" fill="#fff"/>`;
  else eye = `<circle cx="78" cy="86" r="11" fill="${INK}"/><circle cx="122" cy="86" r="11" fill="${INK}"/><circle cx="82" cy="81" r="3.8" fill="#fff"/><circle cx="126" cy="81" r="3.8" fill="#fff"/>`;
  const beak = mood === 's' ? `<path d="M90 106 h20 l-10 8z" fill="#f59f00"/><path d="M92 116 h16 l-8 7z" fill="#e67700"/>` : `<path d="M90 106 h20 l-10 15z" fill="#f59f00"/>`;
  return svg(`<path d="M54 58 l8 -30 l22 26z M146 58 l-8 -30 l-22 26z" fill="#6d4c41"/>
    <ellipse cx="100" cy="116" rx="66" ry="76" fill="#8d6e63"/>
    <path d="M36 112 q-16 44 20 70 q-8 -36 2 -66z M164 112 q16 44 -20 70 q8 -36 -2 -66z" fill="#6d4c41"/>
    <ellipse cx="100" cy="146" rx="42" ry="42" fill="#f1e3d3"/>
    <path d="M72 140 q7 7 14 0 q7 7 14 0 q7 7 14 0 q7 7 14 0 M78 156 q7 7 14 0 q7 7 14 0 q7 7 14 0 M86 172 q7 7 14 0 q7 7 14 0" stroke="#cdb89f" stroke-width="2.4" fill="none"/>
    <ellipse cx="78" cy="88" rx="28" ry="27" fill="#f7eee4"/><ellipse cx="122" cy="88" rx="28" ry="27" fill="#f7eee4"/>
    ${eye}
    <g fill="none" stroke="#3e2723" stroke-width="4"><circle cx="78" cy="88" r="21"/><circle cx="122" cy="88" r="21"/><path d="M99 86 h2"/></g>
    ${beak}
    <path d="M84 126 l16 8 l16 -8 v18 l-16 -8 l-16 8z" fill="#c92a2a"/><circle cx="100" cy="134" r="4.5" fill="#a61e1e"/>
    <path d="M56 44 q44 -40 88 0 z" fill="#a1887f"/><path d="M48 48 q52 -14 104 0 q-52 10 -104 0z" fill="#795548"/><path d="M58 40 q42 -10 84 0" stroke="#6d4c41" stroke-width="4" fill="none"/>
    <path d="M82 190 l-6 8 M88 190 v9 M94 190 l6 8 M106 190 l-6 8 M112 190 v9 M118 190 l6 8" stroke="#f59f00" stroke-width="4" stroke-linecap="round"/>`);
}

// ── 보스 1: 꼼수 광고판 애드몽
function admon(mood = 'n') {
  let face;
  if (mood === 'x') face = `${eyes(78, 122, 84, 'x')}<path d="M76 112 q8 -8 16 0 q8 8 16 0 q8 -8 16 0" stroke="${INK}" stroke-width="3.6" fill="none"/>
    <path d="M40 46 l30 34 l-8 18 l22 24 M150 44 l-20 26 l10 14" stroke="#495057" stroke-width="3" fill="none"/>`;
  else if (mood === 'a') face = `<path d="M62 70 l26 10 M138 70 l-26 10" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="78" cy="88" r="7" fill="${INK}"/><circle cx="122" cy="88" r="7" fill="${INK}"/>
    <path d="M70 108 h60 q-4 22 -30 22 q-26 0 -30 -22z" fill="#c2255c"/><path d="M72 108 h56 v6 h-56z" fill="#fff"/>`;
  else if (mood === 'h') face = `<path d="M64 88 q14 -14 28 0 M108 88 q14 -14 28 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M66 102 h68 q-4 30 -34 30 q-30 0 -34 -30z" fill="#c2255c"/><path d="M68 102 h64 v7 h-64z" fill="#fff"/><ellipse cx="100" cy="122" rx="12" ry="6" fill="#ff8fab"/>`;
  else face = `<path d="M64 80 q14 -6 28 0 M108 80 q14 -6 28 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M66 88 q12 6 24 0 M110 88 q12 6 24 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="78" cy="90" r="4.6" fill="${INK}"/><circle cx="122" cy="90" r="4.6" fill="${INK}"/>
    <path d="M64 106 q36 30 72 -2 q-36 12 -72 2z" fill="#c2255c"/><path d="M70 108 q30 10 60 -1" stroke="#fff" stroke-width="4" fill="none"/>`;
  const lights = Array.from({ length: 9 }, (_, i) => `<circle cx="${32 + i * 17}" cy="27" r="4.5" fill="${i % 2 ? '#ffe066' : '#fff3bf'}"/>`).join('');
  return svg(`<rect x="60" y="150" width="12" height="44" fill="#868e96"/><rect x="128" y="150" width="12" height="44" fill="#868e96"/>
    <path d="M50 194 h34 M116 194 h34" stroke="#495057" stroke-width="6" stroke-linecap="round"/>
    <path d="M14 70 l-12 -14 v40z M186 70 l12 -14 v40z" fill="#9775fa"/>
    <rect x="16" y="20" width="168" height="134" rx="14" fill="#f06595" stroke="#c2255c" stroke-width="5"/>
    ${lights}
    <rect x="30" y="40" width="140" height="100" rx="8" fill="#fff0f6"/>
    ${face}
    <path d="M154 20 v-6" stroke="#495057" stroke-width="4"/><circle cx="154" cy="9" r="8" fill="#ffd43b"/><path d="M154 9 m-5 0 a5 5 0 1 1 5 5 a3 3 0 1 1 -3 -3" stroke="#f76707" stroke-width="2.2" fill="none"/>
    <rect x="70" y="142" width="60" height="18" rx="9" fill="#ffd43b" stroke="#c2255c" stroke-width="3"/><text x="100" y="156" font-size="13" text-anchor="middle" fill="#c2255c" font-family="Jua, sans-serif">지금 사!</text>`);
}

// ── 보스 2: 에너지 캔 괴물 카페몬
function cafe(mood = 'n') {
  let face;
  if (mood === 'x') face = `<path d="M70 92 m-9 0 a9 9 0 1 1 9 9 a5 5 0 1 1 -5 -5 M130 92 m-9 0 a9 9 0 1 1 9 9 a5 5 0 1 1 -5 -5" stroke="${INK}" stroke-width="3" fill="none"/>
    <path d="M84 122 q16 -10 32 0" stroke="${INK}" stroke-width="4" fill="none"/><path d="M106 124 q4 12 10 8" fill="#ff8fab" stroke="${INK}" stroke-width="2"/>`;
  else if (mood === 'a') face = `<path d="M56 76 l26 10 M144 76 l-26 10" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="70" cy="94" r="12" fill="#fff"/><circle cx="130" cy="94" r="12" fill="#fff"/><circle cx="72" cy="95" r="5" fill="${INK}"/><circle cx="128" cy="95" r="5" fill="${INK}"/>
    <path d="M74 114 h52 q-2 22 -26 22 q-24 0 -26 -22z" fill="#a61e4d"/><path d="M78 114 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l4 -8" fill="#fff"/>`;
  else if (mood === 'h') face = `<path d="M58 94 q12 -14 24 0 M118 94 q12 -14 24 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M70 110 h60 q-4 28 -30 28 q-26 0 -30 -28z" fill="#a61e4d"/><path d="M72 110 h56 v6 h-56z" fill="#fff"/>`;
  else face = `<circle cx="70" cy="92" r="14" fill="#fff"/><circle cx="130" cy="92" r="14" fill="#fff"/>
    <path d="M58 88 l6 2 M60 98 l6 -2 M142 88 l-6 2 M140 98 l-6 -2" stroke="#ff6b6b" stroke-width="1.6"/>
    <circle cx="74" cy="90" r="4.5" fill="${INK}"/><circle cx="126" cy="94" r="4.5" fill="${INK}"/>
    <path d="M72 116 q28 22 56 0 q-28 8 -56 0z" fill="#a61e4d"/><path d="M80 118 v6 M90 120 v7 M110 120 v7 M120 118 v6" stroke="#fff" stroke-width="4"/>`;
  return svg(`<path d="M22 60 l12 8 l-8 6 l14 10 M178 60 l-12 8 l8 6 l-14 10 M16 132 l14 2 l-6 8 l14 4 M184 132 l-14 2 l6 8 l-14 4" stroke="#fcc419" stroke-width="4" fill="none" stroke-linejoin="round"/>
    <path d="M52 130 q-26 6 -30 28 M148 130 q26 6 30 28" stroke="#2b8a3e" stroke-width="9" stroke-linecap="round" fill="none"/>
    <circle cx="22" cy="160" r="9" fill="#2b8a3e"/><circle cx="178" cy="160" r="9" fill="#2b8a3e"/>
    <path d="M78 186 v10 M122 186 v10" stroke="#2b8a3e" stroke-width="10" stroke-linecap="round"/>
    <rect x="46" y="38" width="108" height="152" rx="22" fill="#40c057" stroke="#2b8a3e" stroke-width="5"/>
    <rect x="46" y="140" width="108" height="26" fill="#2b8a3e"/>
    <path d="M104 142 l-14 12 h10 l-8 12 l18 -15 h-10 l8 -9z" fill="#fcc419"/>
    <ellipse cx="100" cy="40" rx="54" ry="11" fill="#ced4da" stroke="#868e96" stroke-width="4"/>
    <g transform="rotate(-14 100 30)"><rect x="88" y="16" width="34" height="14" rx="7" fill="#adb5bd" stroke="#868e96" stroke-width="3"/><circle cx="114" cy="23" r="3.6" fill="#fff"/></g>
    ${face}`);
}

const CHAR = {
  owl: { name: '부엉 반장', color: '#8d6e63', svg: owl },
  me: { name: '나', color: '#5c7cfa', svg: me },
  admon: { name: '꼼수 광고판 애드몽', color: '#e64980', svg: admon },
  cafe: { name: '에너지 캔 괴물 카페몬', color: '#2f9e44', svg: cafe },
  jy: { name: '정윤', color: '#f08c00', svg: student({ hair: '#3b2a20', style: 'bob', pin: '#ffd43b' }) },
  se: { name: '서은', color: '#d6336c', svg: student({ hair: '#2b1d16', style: 'long', glasses: true }) },
  jw: { name: '재우', color: '#1c7ed6', svg: student({ hair: '#22201f', style: 'spiky' }) },
  mg: { name: '민규', color: '#7048e8', svg: student({ hair: '#4a3426', style: 'short', glasses: true }) },
  ra: { name: '라온', color: '#1098ad', svg: student({ hair: '#3d2b1f', style: 'short', vest: '#e8590c', tie: '#7c2d12' }) },
  dg: { name: '다감', color: '#e8590c', svg: student({ hair: '#2b1d16', style: 'pony', vest: '#e8590c', tie: '#7c2d12', pin: '#ff8787' }) },
  hs: { name: '해솔', color: '#37b24d', svg: student({ hair: '#5c3d2e', style: 'bob', vest: '#e8590c', tie: '#7c2d12' }) },
};

;
'use strict';
/* global CHAR, VER */
// 내용(CASES 등)은 로그인 뒤 불러옴: 웹은 암호화된 content.bin, 파일 하나 버전은 window.__CONTENT
let CASES = [], CARDS = {}, PROLOGUE = [], FINALE = [], TB_PAGES = [], ALL_STAGES = [];
function setContent(c) { ({ CASES, CARDS, PROLOGUE, FINALE } = c); TB_PAGES = c.TB_PAGES || []; ALL_STAGES = CASES.flatMap((K) => K.stages); }
const ONLINE = !!window.FIREBASE && /^https?:/.test(location.protocol);
const TOUCH = window.matchMedia && matchMedia('(pointer: coarse)').matches;
document.documentElement.classList.toggle('touch', !!TOUCH);
const vib = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* 진동 없음 */ } };

// ───────────────────────── 도구
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const never = () => new Promise(() => {});
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\{name\}/g, esc(S.name || '신입')).replace(/\n/g, '<br>');
const centerOf = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const norm = (s) => String(s).replace(/[\s.,'"‘’“”·?!()~]/g, '');

// ───────────────────────── 저장 (기기에 바로 + 온라인이면 Firebase에 실시간)
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 저장 불가 */ } },
};
const fresh = () => ({ id: '', name: '', stars: {}, xp: 0, cards: [], wrong: [], sound: true, seen: {}, finale: false, unlockAll: false, last: null, stats: { right: 0, wrong: 0, plays: 0, clears: 0 }, t: 0 });
const toArr = (v) => (Array.isArray(v) ? v.filter((x) => x != null) : v && typeof v === 'object' ? Object.keys(v).sort((a, b) => a - b).map((k) => v[k]) : []);
function normalize(s) {
  s = Object.assign(fresh(), s || {});
  s.cards = toArr(s.cards); s.wrong = toArr(s.wrong); s.stars = s.stars || {}; s.seen = s.seen || {};
  s.stats = Object.assign({ right: 0, wrong: 0, plays: 0, clears: 0 }, s.stats || {});
  return s;
}
let S = fresh();
let ME = null; // { id, name, key }
const keyName = (n) => String(n).replace(/\s+/g, '');
const saveKey = () => (ME ? `chuton_save_${ME.id}_${keyName(ME.name)}` : 'chuton_tmp');
const save = () => { S.t = Date.now(); LS.set(saveKey(), S); netQueue(); };

// 실시간 저장 상태
const NET = { api: null, key: null, timer: null, busy: 0, state: ONLINE ? 'ok' : 'local' };
const NET_TXT = { ok: '☁ 저장됨', saving: '☁ 저장 중…', off: '⚠ 오프라인 · 연결되면 저장돼요', local: '이 기기에 저장' };
function netState(s) { NET.state = s; $$('.net').forEach(netPaint); }
function netPaint(el) { el.textContent = NET_TXT[NET.state]; el.className = 'net ' + NET.state; }
function netQueue() { if (!NET.api || !NET.key) return; if (NET.state !== 'off') netState('saving'); clearTimeout(NET.timer); NET.timer = setTimeout(netFlush, 700); }
function netFlush() {
  NET.timer = null; if (!NET.api || !NET.key) return;
  const snap = JSON.parse(JSON.stringify(S));
  NET.busy++;
  const slow = setTimeout(() => { if (NET.busy && !navigator.onLine) netState('off'); }, 3000);
  NET.api.push(NET.key, { save: snap, stats: snap.stats })
    .then(() => { NET.busy--; clearTimeout(slow); if (!NET.busy) netState('ok'); })
    .catch((e) => { NET.busy--; clearTimeout(slow); console.warn('저장 실패', e && e.code); netState('off'); });
}
window.addEventListener('online', () => { if (NET.key) netQueue(); });
window.addEventListener('offline', () => { if (NET.key) netState('off'); });
document.addEventListener('visibilitychange', () => { if (document.hidden && NET.timer) { clearTimeout(NET.timer); netFlush(); } });

const RANKS = [[0, '견습 탐정'], [500, '초보 탐정'], [1300, '수사관'], [2400, '베테랑 탐정'], [3600, '명탐정']];
const rankOf = (xp) => RANKS.reduce((r, x, i) => (xp >= x[0] ? i : r), 0);
const totalStars = () => ALL_STAGES.reduce((s, st) => s + (S.stars[st.id] || 0), 0);

// ───────────────────────── 소리 (Web Audio로 직접 합성)
let AC = null, NOISE = null;
function ac() { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; }
function tone(f, d, type = 'triangle', v = 0.14, at = 0, f2) {
  const a = ac(), t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.05);
}
function noise(d, v = 0.2, at = 0, lp = 1200) {
  const a = ac(); if (!NOISE) { NOISE = a.createBuffer(1, a.sampleRate, a.sampleRate); const ch = NOISE.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; }
  const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter(), t = a.currentTime + at;
  s.buffer = NOISE; f.type = 'lowpass'; f.frequency.value = lp; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(f); f.connect(g); g.connect(a.destination); s.start(t); s.stop(t + d + 0.05);
}
const SFX = {
  tap: () => tone(700, 0.05, 'triangle', 0.06),
  blip: () => tone(520 + Math.random() * 80, 0.03, 'square', 0.02),
  ok: (c = 1) => { const b = 620 * Math.pow(1.06, Math.min(c, 12)); tone(b, 0.1, 'triangle', 0.14); tone(b * 1.5, 0.16, 'triangle', 0.13, 0.08); },
  bad: () => { tone(220, 0.28, 'sawtooth', 0.09, 0, 110); noise(0.15, 0.08, 0, 600); },
  soft: () => tone(300, 0.12, 'triangle', 0.08, 0, 220),
  stamp: () => { noise(0.18, 0.35, 0, 500); tone(110, 0.16, 'sine', 0.2); },
  open: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', 0.12, i * 0.08)),
  hit: () => { noise(0.25, 0.3, 0, 2000); tone(160, 0.25, 'square', 0.1, 0, 60); },
  boom: () => { noise(0.9, 0.4, 0, 900); tone(90, 0.8, 'sine', 0.25, 0, 40); },
  star: (i = 0) => tone(880 * Math.pow(1.26, i), 0.22, 'triangle', 0.14),
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.2, 'triangle', 0.13, i * 0.11)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'triangle', 0.12, i * 0.16)),
  card: () => { tone(1320, 0.08, 'sine', 0.08); tone(1760, 0.12, 'sine', 0.08, 0.06); },
};
const sfx = (n, ...a) => { if (!S.sound) return; try { SFX[n](...a); } catch (e) { /* 소리 없음 */ } };

// ───────────────────────── 효과
const fxLayer = () => $('#fx');
function floatText(text, x, y, cls = '') { const e = h('div', 'float ' + cls, text); e.style.left = x + 'px'; e.style.top = y + 'px'; fxLayer().append(e); setTimeout(() => e.remove(), 1200); }
function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
function flash(kind) { const e = h('div', 'flash ' + kind); fxLayer().append(e); setTimeout(() => e.remove(), 500); }
function confetti(n = 90) {
  const cols = ['#ffd43b', '#ff6b6b', '#4dabf7', '#51cf66', '#cc5de8', '#ff922b'];
  for (let i = 0; i < n; i++) {
    const e = h('div', 'conf'); e.style.left = Math.random() * 100 + 'vw'; e.style.background = cols[i % cols.length];
    e.style.animationDuration = 1.6 + Math.random() * 1.6 + 's'; e.style.animationDelay = Math.random() * 0.4 + 's'; e.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); e.style.setProperty('--x', (Math.random() * 30 - 15) + 'vw');
    fxLayer().append(e); setTimeout(() => e.remove(), 3800);
  }
}
function toast(msg, kind = '') { const e = h('div', 'toast ' + kind, md(msg)); $('#toast').append(e); setTimeout(() => e.remove(), 2000); }
async function banner(big, small = '') { const e = h('div', 'banner', `<b>${esc(big)}</b>${small ? `<span>${esc(small)}</span>` : ''}`); fxLayer().append(e); sfx('tap'); await sleep(1300); e.remove(); }
async function countdown() { for (const t of ['3', '2', '1', '시작!']) { const e = h('div', 'count', t); fxLayer().append(e); sfx(t === '시작!' ? 'ok' : 'tap'); await sleep(t === '시작!' ? 500 : 520); e.remove(); } }

const HEART = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.1 1.8-1.9 3.3-3.1 5.4-3.1 3.6 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z" fill="#ff5c7a" stroke="#fff" stroke-width="1.6"/></svg>';
const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.7.7-5 4.6 1.4 6.6L12 17.3 6 20.6l1.4-6.6-5-4.6 6.7-.7z" fill="#ffd43b" stroke="#e67700" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const VAULT = `<svg viewBox="0 0 200 200"><rect x="6" y="6" width="188" height="188" rx="18" fill="#343a40"/><rect x="20" y="20" width="160" height="160" rx="10" fill="#ffe066"/>
  <g fill="#f59f00" stroke="#e67700" stroke-width="2"><ellipse cx="70" cy="140" rx="20" ry="8"/><ellipse cx="70" cy="132" rx="20" ry="8"/><ellipse cx="70" cy="124" rx="20" ry="8"/><ellipse cx="128" cy="140" rx="20" ry="8"/><ellipse cx="128" cy="132" rx="20" ry="8"/></g>
  <path d="M100 52 l10 22 l24 3 l-18 16 l5 24 l-21 -12 l-21 12 l5 -24 l-18 -16 l24 -3z" fill="#fff3bf" stroke="#f59f00" stroke-width="3"/>
  <g class="door"><rect x="20" y="20" width="160" height="160" rx="10" fill="#adb5bd" stroke="#495057" stroke-width="5"/><rect x="34" y="34" width="132" height="132" rx="8" fill="none" stroke="#868e96" stroke-width="3"/>
  <g class="dial"><circle cx="100" cy="100" r="40" fill="#e9ecef" stroke="#495057" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => `<path d="M100 64 v8" stroke="#495057" stroke-width="3" transform="rotate(${i * 30} 100 100)"/>`).join('')}<circle cx="100" cy="100" r="12" fill="#495057"/><path d="M100 100 v-30" stroke="#e03131" stroke-width="5" stroke-linecap="round"/></g>
  <rect x="152" y="80" width="12" height="40" rx="5" fill="#495057"/></g></svg>`;

// ───────────────────────── 키 입력 (화면 위 겹침 순서대로)
let gameKey = null, dlgKey = null, modalKey = null;
document.addEventListener('keydown', (e) => {
  if (!$('#tbv').hidden) { if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); tbClose(); } else if (e.key === 'ArrowLeft') tbStep(-1); else if (e.key === 'ArrowRight') tbStep(1); return; }
  if (modalKey) { modalKey(e); return; }
  if (dlgKey) { dlgKey(e); return; }
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (gameKey) gameKey(e);
});

// ───────────────────────── 화면
function screen(cls) { gameKey = null; const el = h('div', 'screen ' + cls); $('#app').replaceChildren(el); window.scrollTo(0, 0); return el; }

// ───────────────────────── 대화 장면
function typeHTML(html) { return html.replace(/(<[^>]+>)|(&[a-z]+;|[\s\S])/g, (m, tag, ch) => (tag || `<span class="ch">${ch}</span>`)); }
function talk(lines) {
  if (!lines || !lines.length) return Promise.resolve();
  return new Promise((resolve) => {
    const L = $('#dlg'); L.hidden = false;
    const por = $('.dlg-por', L), nm = $('.dlg-name', L), tx = $('.dlg-text', L);
    let i = 0, timer = null, chars = [], k = 0;
    const finish = () => { clearInterval(timer); timer = null; chars.forEach((c) => c.classList.add('on')); L.classList.add('ready'); };
    const done = () => { clearInterval(timer); L.hidden = true; dlgKey = null; L.onclick = null; resolve(); };
    const step = () => {
      if (timer) { finish(); return; }
      if (i >= lines.length) { done(); return; }
      const [who, mood, text] = lines[i++], C = CHAR[who];
      L.classList.toggle('right', who === 'me'); L.classList.remove('ready');
      por.innerHTML = C.svg(mood || 'n'); por.classList.remove('pop'); void por.offsetWidth; por.classList.add('pop');
      nm.textContent = who === 'me' ? (S.name || '나') : C.name; nm.style.background = C.color;
      tx.innerHTML = typeHTML(md(text)); chars = $$('.ch', tx); k = 0;
      $('.dlg-count', L).textContent = `${i} / ${lines.length}`;
      timer = setInterval(() => { if (k >= chars.length) { finish(); return; } chars[k++].classList.add('on'); if (k % 4 === 0) sfx('blip'); }, 26);
    };
    L.onclick = (e) => { if (e.target.closest('.dlg-skip')) { done(); return; } step(); };
    dlgKey = (e) => { if ([' ', 'Enter', 'ArrowRight'].includes(e.key)) { e.preventDefault(); step(); } else if (e.key === 'Escape') { e.preventDefault(); done(); } };
    step();
  });
}

// ───────────────────────── 교과서 보기
let CK = null; // 내용 암호를 푸는 열쇠
const decrypt = (buf) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, CK, buf.slice(12));
let TBD = null; const TBC = {};
const tbLocal = () => { if (!TBD) { const el = $('#tbdata'); TBD = el ? JSON.parse(el.textContent) : {}; } return TBD; };
const tbPages = () => (TB_PAGES.length ? TB_PAGES : Object.keys(tbLocal()).map(Number)).slice().sort((a, b) => a - b);
async function tbSrc(p) {
  const loc = tbLocal(); if (loc[p]) return loc[p];
  if (TBC[p]) return TBC[p];
  const buf = await (await fetch(`assets/tb/p${p}.bin?v=${VER}`)).arrayBuffer();
  return (TBC[p] = URL.createObjectURL(new Blob([await decrypt(buf)], { type: 'image/jpeg' })));
}
let tbCur = 0;
function tbOpen(p) {
  const pages = tbPages(); p = parseInt(p, 10);
  if (!pages.includes(p)) p = pages.reduce((b, x) => (Math.abs(x - p) < Math.abs(b - p) ? x : b), pages[0]);
  tbCur = p; const V = $('#tbv'); V.hidden = false; $('.tbv-img', V).classList.remove('zoom'); tbShow();
}
async function tbShow() {
  const V = $('#tbv'), img = $('.tbv-img img', V), want = tbCur;
  $('.tbv-p', V).textContent = `교과서 ${tbCur}쪽 · 불러오는 중…`; img.removeAttribute('src');
  try { const src = await tbSrc(want); if (want !== tbCur) return; img.src = src; $('.tbv-p', V).textContent = `교과서 ${tbCur}쪽`; } catch (e) { $('.tbv-p', V).textContent = `교과서 ${tbCur}쪽 · 인터넷 연결을 확인해 주세요`; }
  $('.tbv-img', V).scrollTo(0, 0);
}
function tbStep(d) { const pages = tbPages(), i = pages.indexOf(tbCur) + d; if (i >= 0 && i < pages.length) { tbCur = pages[i]; tbShow(); } }
function tbClose() { $('#tbv').hidden = true; }

// ───────────────────────── 공통 상자
function modal(html, cls = '') {
  const M = $('#modal'); M.hidden = false; M.innerHTML = `<div class="mbox ${cls}"><button class="mclose" aria-label="닫기">✕</button>${html}</div>`;
  const close = () => { M.hidden = true; M.innerHTML = ''; modalKey = null; };
  $('.mclose', M).onclick = close; M.onclick = (e) => { if (e.target === M) close(); };
  modalKey = (e) => { if (e.key === 'Escape') close(); };
  return { box: $('.mbox', M), close };
}
function confirmBox(msg, yes = '네', no = '아니요') {
  return new Promise((res) => {
    const { box, close } = modal(`<div class="cf">${CHAR.owl.svg('s')}<p>${md(msg)}</p><div class="cf-b"><button class="btn ghost dark no">${no}</button><button class="btn go yes">${yes}</button></div></div>`, 'small');
    $('.yes', box).onclick = () => { close(); res(true); }; $('.no', box).onclick = () => { close(); res(false); };
    $('.mclose', box).onclick = () => { close(); res(false); };
  });
}

// ───────────────────────── 오답 노트
function addWrong(n) {
  if (!n) return;
  const id = norm(n.q).slice(0, 80);
  S.wrong = S.wrong.filter((w) => w.id !== id);
  S.wrong.unshift({ id, q: n.q, a: n.a, why: n.why || '', p: n.p || '', where: n.where || '', t: Date.now() });
  S.wrong = S.wrong.slice(0, 120); save();
}
function showWrong() {
  const list = S.wrong;
  const { box } = modal(`<h2>📝 오답 노트 <small>${list.length}개</small></h2>
    ${list.length ? `<p class="mhint">틀린 문제가 모여 있어요. 교과서 쪽을 다시 보고, 외웠으면 ‘외웠어요’를 눌러 지우세요.</p>` : `<div class="empty">${CHAR.owl.svg('h')}<p>아직 틀린 문제가 없어요. 완벽한 수사 중!</p></div>`}
    <div class="wlist">${list.map((w, i) => `<div class="wn" data-i="${i}"><div class="wn-w">${esc(w.where)}</div><div class="wn-q">${md(w.q)}</div><div class="wn-a"><span>정답</span>${md(w.a)}</div>${w.why ? `<div class="wn-why">${md(w.why)}</div>` : ''}<div class="wn-b">${w.p ? `<button class="btn small ghost dark tb" data-p="${w.p}">📖 교과서 ${w.p}쪽</button>` : ''}<button class="btn small go del">외웠어요 ✓</button></div></div>`).join('')}</div>`, 'wide');
  $$('.tb', box).forEach((b) => (b.onclick = () => tbOpen(b.dataset.p)));
  $$('.del', box).forEach((b) => (b.onclick = () => { const i = +b.closest('.wn').dataset.i; S.wrong.splice(i, 1); save(); sfx('card'); showWrong(); }));
}

// ───────────────────────── 단서 도감
function cardHTML(id, big) {
  const c = CARDS[id];
  return `<div class="ccard c${c.c}${big ? ' big' : ''}" data-id="${id}"><div class="cc-h"><span>사건 ${c.c}</span><b>${esc(c.t)}</b></div><div class="cc-b">${md(c.b)}</div><div class="cc-p">교과서 ${c.p}쪽</div></div>`;
}
function showCards() {
  const ids = Object.keys(CARDS);
  const where = {}; ALL_STAGES.forEach((st) => (st.cards || []).forEach((c) => (where[c] = st.name)));
  const { box } = modal(`<h2>📒 단서 도감 <small>${S.cards.length} / ${ids.length}</small></h2><p class="mhint">스테이지를 깰 때마다 개념 카드를 얻어요. 모으면 그대로 기말고사 요약 노트!</p>
    ${[1, 2].map((c) => `<h3>사건 ${c} · ${esc(CASES[c - 1].name)}</h3><div class="cgrid">${ids.filter((id) => CARDS[id].c === c).map((id) => (S.cards.includes(id) ? cardHTML(id) : `<div class="ccard lock"><div class="cc-h"><b>？</b></div><div class="cc-b">‘${esc(where[id] || '')}’에서 얻을 수 있어요.</div></div>`)).join('')}</div>`).join('')}`, 'wide');
  $$('.ccard[data-id]', box).forEach((el) => (el.onclick = () => { const id = el.dataset.id; const m = modal(`${cardHTML(id, true)}<div class="cf-b"><button class="btn small ghost dark tb">📖 교과서 ${CARDS[id].p}쪽</button><button class="btn small go back">도감으로</button></div>`, 'small'); $('.tb', m.box).onclick = () => tbOpen(CARDS[id].p); $('.back', m.box).onclick = showCards; }));
}
function showTB() {
  const { box } = modal(`<h2>📖 교과서 보기</h2><p class="mhint">쪽을 누르면 크게 볼 수 있어요. (← → 로 넘기기)</p>
    <div class="tbpick">${tbPages().map((p) => `<button class="btn small ${p < 180 ? 'c1' : 'c2'}" data-p="${p}">${p}쪽</button>`).join('')}</div>`);
  $$('[data-p]', box).forEach((b) => (b.onclick = () => tbOpen(b.dataset.p)));
}

// ───────────────────────── 시작 화면
function showTitle() {
  const el = screen('title');
  el.innerHTML = `<div class="logo"><div class="brand big">우겸T</div><div class="logo-sub">중1 국어 4단원 · 기말고사 대비 수사 게임</div><h1>추론 탐정단</h1>
      <div class="logo-cases"><span class="c1">사건 1 「달콤한 광고의 꼼수」</span><span class="c2">사건 2 「카페인 사건」</span></div></div>
    <div class="cast">${[['admon', 'h'], ['owl', 'h'], ['me', 'n'], ['cafe', 'n']].map(([k, m]) => `<div class="cast-c ${k}">${CHAR[k].svg(m)}<span>${k === 'me' ? '탐정 (나)' : CHAR[k].name}</span></div>`).join('')}</div>
    <div class="start"></div>
    <div class="foot">교과서 162~169쪽 · 184~193쪽 &nbsp;|&nbsp; 소리가 나요 🔊</div>`;
  const box = $('.start', el);
  const last = ME || LS.get('chuton_login');
  const form = () => {
    box.innerHTML = `<form class="loginf" novalidate>
        <label><span>학번</span><input class="idin" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="예: 1101" autocomplete="off" enterkeyhint="next"></label>
        <label><span>이름</span><input class="namein" maxlength="10" placeholder="이름" autocomplete="off" enterkeyhint="go"></label>
        <button class="btn go big">수사 시작 ▶</button></form><div class="lmsg"></div>
      <div class="lnote">${ONLINE ? '학번과 이름으로 수사 기록이 저장돼요. 다음에도 <b>똑같이</b> 입력하면 이어서 할 수 있어요.' : '이 기기에만 기록이 저장돼요.'}</div>`;
    const idin = $('.idin', box), nin = $('.namein', box);
    if (last) { idin.value = last.id || ''; }
    setTimeout(() => (idin.value ? nin : idin).focus(), 120);
    idin.addEventListener('input', () => { idin.value = idin.value.replace(/\D/g, '').slice(0, 4); if (idin.value.length === 4) nin.focus(); });
    $('.loginf', box).onsubmit = (e) => {
      e.preventDefault();
      const id = idin.value.trim(), name = nin.value.replace(/\s+/g, ' ').trim();
      if (!/^\d{4}$/.test(id)) { lmsg('학번은 1101처럼 <b>숫자 4개</b>로 써 주세요.'); idin.focus(); return; }
      if (!/^[가-힣a-zA-Z ]{1,10}$/.test(name)) { lmsg('이름을 한글(또는 영어)로 써 주세요.'); nin.focus(); return; }
      login(id, name);
    };
  };
  const lmsg = (m) => { const x = $('.lmsg', box); if (x) { x.innerHTML = m; shake(x); } };
  if (last && last.id && last.name) {
    box.innerHTML = `<div class="hello">${esc(last.id)} ${esc(last.name)} 탐정, 다시 왔구나!</div><button class="btn go big cont">이어서 수사하기 ▶</button><button class="btn ghost small other">다른 학번으로 들어가기</button><div class="lmsg"></div>`;
    $('.cont', box).onclick = () => login(last.id, last.name);
    $('.other', box).onclick = form;
  } else form();
}

// 예전 기록 정리: 지금 게임에 없는 카드(시험 범위 밖으로 뺀 것)·교과서 쪽 오답은 지우고, 이미 깬 스테이지의 새 카드는 채워 줌
function tidy() {
  const pages = tbPages();
  S.cards = S.cards.filter((c) => CARDS[c]);
  S.wrong = S.wrong.filter((w) => !w.p || pages.includes(+w.p));
  ALL_STAGES.forEach((st) => { if (S.stars[st.id]) (st.cards || []).forEach((c) => { if (!S.cards.includes(c)) S.cards.push(c); }); });
}

// 로그인: 학번+이름 → 기록 불러오기 → 이어하기
async function login(id, name) {
  const box = $('.start'); const msg = (m) => { const x = $('.lmsg', box); if (x) x.innerHTML = m; };
  if (box) box.classList.add('busy');
  msg('🔍 수사 기록을 찾는 중…');
  sfx('tap');
  const prevME = ME;
  ME = { id, name };
  const local = LS.get(saveKey());
  try {
    let remote = null, isNew = !local;
    if (ONLINE) {
      const api = await Promise.race([window.FBP, sleep(12000).then(() => { throw new Error('timeout'); })]);
      const r = await api.check(id, name);
      if (r.status === 'taken') {
        ME = prevME; if (box) box.classList.remove('busy');
        msg(`<b>${esc(id)}번</b>은 다른 이름으로 이미 등록되어 있어요.<br>이름을 정확히 썼는지 확인하고, 계속 안 되면 선생님께 말해 주세요.`); sfx('soft'); return;
      }
      if (r.status === 'new' || !r.data) {
        if (r.status === 'new' && !(await confirmBox(`**${id} ${name}** 맞나요?\n이 학번과 이름으로 수사 기록이 저장돼요.`, '맞아요', '다시 쓸게요'))) { ME = prevME; if (box) box.classList.remove('busy'); msg(''); return; }
        await api.register(id, name, r.key);
      }
      remote = r.data && r.data.save ? normalize(r.data.save) : null;
      isNew = !remote && !local;
      ME.key = r.key; NET.api = api; NET.key = r.key;
      await loadContent(api);
    } else await loadContent(null);
    S = remote && (!local || (remote.t || 0) >= (local.t || 0)) ? remote : normalize(local);
    S.id = id; S.name = name; tidy();
    LS.set('chuton_login', { id, name });
    save(); msg('');
    if (isNew) { sfx('ok'); await talk(PROLOGUE); showMap(); } else { sfx('ok'); showMap(); toast(`${name} 탐정, 이어서 수사하자!`); }
  } catch (e) {
    console.warn('login', e);
    const ck = LS.get('chuton_ck');
    if (ONLINE && local && ck) { // 인터넷이 끊겨도 이 기기 기록으로 계속
      try { await loadContent(null); S = normalize(local); S.id = id; S.name = name; tidy(); netState('off'); showMap(); toast('오프라인이에요. 연결되면 저장돼요.'); return; } catch (e2) { /* 아래로 */ }
    }
    ME = prevME; if (box) box.classList.remove('busy');
    msg('연결이 잘 안 돼요. 인터넷을 확인하고 다시 눌러 주세요.'); sfx('soft');
  }
}

// 내용 불러오기 (웹: 열쇠로 암호 풀기)
async function loadContent(api) {
  if (CASES.length) return;
  if (window.__CONTENT) { setContent(window.__CONTENT); return; }
  let k = api ? await api.contentKey() : null;
  if (k) LS.set('chuton_ck', k); else k = LS.get('chuton_ck');
  if (!k) throw new Error('no key');
  CK = await crypto.subtle.importKey('raw', Uint8Array.from(atob(k), (c) => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
  const buf = await (await fetch(`assets/content.bin?v=${VER}`)).arrayBuffer();
  setContent(new Function(new TextDecoder().decode(await decrypt(buf)))());
}

// 이어하기: 하던 스테이지 → 없으면 아직 안 깬 첫 스테이지
function resumeTarget() {
  const L = S.last;
  if (L && CASES[L.c] && CASES[L.c].stages[L.s] && !S.stars[CASES[L.c].stages[L.s].id] && unlocked(CASES[L.c], L.s)) return [L.c, L.s];
  for (let ci = 0; ci < CASES.length; ci++) for (let si = 0; si < CASES[ci].stages.length; si++) if (!S.stars[CASES[ci].stages[si].id] && unlocked(CASES[ci], si)) return [ci, si];
  return null;
}

// ───────────────────────── 사건 지도
function unlocked(C, si) { return S.unlockAll || si === 0 || (S.stars[C.stages[si - 1].id] || 0) > 0; }
function showMap() {
  const el = screen('map');
  const r = rankOf(S.xp), next = RANKS[r + 1];
  const pct = next ? ((S.xp - RANKS[r][0]) / (next[0] - RANKS[r][0])) * 100 : 100;
  const rt = resumeTarget();
  el.innerHTML = `<header class="mhead"><div class="mh-por">${CHAR.me.svg('n')}</div><div class="mh-info"><div class="mh-name">${S.id ? `<small>${esc(S.id)}</small> ` : ''}${esc(S.name)} <span class="rank">${RANKS[r][1]}</span></div>
      <div class="xpbar"><i style="width:${pct}%"></i></div><div class="mh-sub">경험치 ${S.xp}${next ? ` · 다음 칭호 ‘${next[1]}’까지 ${next[0] - S.xp}` : ' · 최고 칭호!'} <span class="net"></span></div></div>
      <div class="mh-stars">${STAR}<b>${totalStars()}</b><small>/ ${ALL_STAGES.length * 3}</small></div></header>
    ${rt ? `<div class="resume"><button class="btn go big res">▶ 이어하기 · 사건 ${CASES[rt[0]].no} ${esc(CASES[rt[0]].stages[rt[1]].name)}</button></div>` : ''}
    <div class="cases">${CASES.map((C, ci) => {
      const bossDone = (S.stars[C.stages[C.stages.length - 1].id] || 0) > 0;
      return `<section class="case ${C.id}${bossDone ? ' solved' : ''}"><div class="case-h"><div class="case-no">사건 ${C.no}${bossDone ? ' · 해결!' : ''}</div><h2>${esc(C.name)}</h2><div class="case-sub">${esc(C.sub)}</div></div>
        <div class="case-boss">${CHAR[C.boss].svg(bossDone ? 'x' : 'n')}</div>
        <ol class="path">${C.stages.map((st, si) => {
          const ok = unlocked(C, si), stars = S.stars[st.id] || 0, cur = ok && !stars;
          return `<li class="node${ok ? '' : ' lock'}${stars ? ' clear' : ''}${cur ? ' cur' : ''}${st.boss ? ' boss' : ''}"><button data-c="${ci}" data-s="${si}"><span class="ni">${ok ? st.icon : '🔒'}</span><span class="nt"><b>${esc(st.name)}</b><small>${esc(st.desc)}</small></span><span class="ns">${[0, 1, 2].map((j) => `<i class="${j < stars ? 'on' : ''}">★</i>`).join('')}</span></button></li>`;
        }).join('')}</ol></section>`;
    }).join('')}</div>
    <footer class="mfoot"><button class="btn cards">📒 단서 도감 <b>${S.cards.length}/${Object.keys(CARDS).length}</b></button><button class="btn wrong">📝 오답 노트 <b>${S.wrong.length}</b></button><button class="btn tbk">📖 교과서</button>
      <button class="btn ghost snd">${S.sound ? '🔊 소리 켜짐' : '🔇 소리 꺼짐'}</button><button class="btn ghost home">🏠 처음 화면</button></footer>
    <div class="byline"><span class="brand">우겸T</span> 추론 탐정단 · 중1 국어 4단원</div>`;
  $$('.node button', el).forEach((b) => (b.onclick = () => {
    const ci = +b.dataset.c, si = +b.dataset.s;
    if (!unlocked(CASES[ci], si)) { sfx('soft'); toast('앞 스테이지를 먼저 해결해야 열려요!', 'bad'); shake(b); return; }
    sfx('ok'); playStage(ci, si);
  }));
  if (rt) $('.res', el).onclick = () => { sfx('ok'); playStage(rt[0], rt[1]); };
  $$('.net', el).forEach(netPaint);
  $('.cards', el).onclick = showCards; $('.wrong', el).onclick = showWrong; $('.tbk', el).onclick = showTB;
  $('.snd', el).onclick = () => { S.sound = !S.sound; save(); showMap(); };
  $('.home', el).onclick = showTitle;
  // 선생님용: 지도에서 Shift+U → 모든 스테이지 열기/닫기
  gameKey = (e) => { if (e.shiftKey && (e.key === 'U' || e.key === 'u')) { S.unlockAll = !S.unlockAll; save(); showMap(); toast(S.unlockAll ? '선생님 모드: 모든 스테이지 열림' : '선생님 모드 해제'); } };
}

// ───────────────────────── 스테이지 진행
const ROUNDS = {};
function rqHTML(prompt, extra = '') { return `<div class="rq"><div class="rq-por">${CHAR.owl.svg('n')}</div><div class="rq-b">${md(prompt)}</div><div class="rq-x">${extra}</div></div>`; }

function newGame(ci, si) {
  const C = CASES[ci], st = C.stages[si];
  const G = { ci, si, C, st, hearts: 3, score: 0, combo: 0, maxCombo: 0, right: 0, miss: 0, alive: true, round: 0 };
  G.where = `사건 ${C.no} · ${st.name}`;
  G.hud = () => {
    const el = $('.hud'); if (!el) return;
    $('.hearts', el).innerHTML = [0, 1, 2].map((i) => `<span class="${i < G.hearts ? '' : 'lost'}">${HEART}</span>`).join('');
    const cb = $('.combo', el); cb.textContent = G.combo >= 2 ? `${G.combo} 콤보!` : ''; cb.classList.toggle('hot', G.combo >= 3);
    $('.score', el).textContent = `${G.score}점`;
  };
  G.prog = (f) => { const b = $('.prog i'); if (b) b.style.width = ((G.round + Math.min(1, f)) / st.rounds.length) * 100 + '%'; };
  G.good = (el, pts = 10) => {
    G.combo++; G.right++; G.maxCombo = Math.max(G.maxCombo, G.combo);
    const bonus = G.combo >= 3 ? Math.min(G.combo, 10) * 2 : 0; G.score += pts + bonus; G.hud(); sfx('ok', G.combo); vib(15);
    if (el) { const [x, y] = centerOf(el); floatText(`+${pts + bonus}${G.combo >= 3 ? ` · ${G.combo}콤보` : ''}`, x, y, 'good'); }
    S.stats.right++; save();
  };
  G.hurt = (note) => {
    G.combo = 0; G.miss++; G.hearts = Math.max(0, G.hearts - 1); G.hud(); sfx('bad'); vib([40, 60, 40]); flash('red'); shake($('.stage'));
    S.stats.wrong++;
    if (note) addWrong({ ...note, where: G.where }); else save();
    if (G.hearts <= 0) G.alive = false;
  };
  G.wrong = async (note) => { G.hurt(note); await feedback(note); if (!G.alive) { failScreen(G); await never(); } };
  G.slip = async (note, msg) => { G.hurt(note); toast(msg, 'bad'); if (!G.alive) { await sleep(1100); failScreen(G); await never(); } };
  G.ok = async (el) => { G.good(el); await sleep(700); };
  return G;
}

function feedback(n) {
  return new Promise((resolve) => {
    const F = h('div', 'fb');
    F.innerHTML = `<div class="fb-in"><div class="fb-h">${CHAR.owl.svg('s')}<b>앗, 아니야!</b></div>
      ${n.mine ? `<div class="fb-mine">내 답: ${md(n.mine)}</div>` : ''}<div class="fb-a"><span>정답</span>${md(n.a)}</div>
      ${n.why ? `<div class="fb-why">${md(n.why)}</div>` : ''}
      <div class="fb-b">${n.p ? `<button class="btn ghost dark tb">📖 교과서 ${n.p}쪽 보기</button>` : ''}<button class="btn go next">계속 ▶</button></div></div>`;
    document.body.append(F);
    const t0 = Date.now();
    const close = () => { if (Date.now() - t0 < 300) return; F.remove(); modalKey = null; resolve(); };
    $('.next', F).onclick = close; if (n.p) $('.tb', F).onclick = () => tbOpen(n.p);
    modalKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); close(); } };
  });
}

async function playStage(ci, si, o = {}) {
  const C = CASES[ci], st = C.stages[si];
  if (!S.seen[C.id]) { await talk(C.intro); S.seen[C.id] = 1; save(); }
  const G = newGame(ci, si);
  S.last = { c: ci, s: si }; S.stats.plays++; save();
  const el = screen('play ' + C.id + (st.boss ? ' bossst' : ''));
  el.innerHTML = `<div class="hud"><button class="btn small ghost back">◀ 지도</button><div class="ht"><small>사건 ${C.no}</small>${st.icon} ${esc(st.name)}</div><div class="combo"></div><div class="hearts"></div><div class="score"></div></div>
    <div class="prog"><i></i></div><div class="stage-wrap"><div class="stage"></div></div><span class="net hudnet"></span>`;
  $$('.net', el).forEach(netPaint);
  $('.back', el).onclick = async () => { if (await confirmBox('수사를 멈추고 지도로 돌아갈까요?\n(이번 판 기록은 사라져요)', '지도로', '계속 수사')) { G.alive = false; showMap(); } };
  G.hud();
  if (!o.again && st.intro) await talk(st.intro);
  for (G.round = 0; G.round < st.rounds.length; G.round++) {
    const R = st.rounds[G.round];
    if (!G.alive) return;
    $('.stage').innerHTML = ''; G.prog(0);
    if (st.rounds.length > 1 && R.title) await banner(`라운드 ${G.round + 1}`, R.title);
    await ROUNDS[R.type](R, G);
    if (!G.alive) return;
  }
  G.prog(1);
  await finishStage(G);
}

// 객관식 (문제 하나)
function choose(btns, map = {}) {
  return new Promise((res) => {
    let done = false;
    const pick = (k) => { if (done) return; done = true; gameKey = null; btns.forEach((b) => b.classList.add('locked')); res(k); };
    btns.forEach((b, k) => (b.onclick = () => pick(k)));
    gameKey = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= btns.length) { e.preventDefault(); pick(n - 1); } else if (map[e.key] != null) { e.preventDefault(); pick(map[e.key]); } };
  });
}
async function ask(box, q, G, o = {}) {
  let wrongs = q.o.slice(1); if (q.pickN) wrongs = shuffle(wrongs).slice(0, q.pickN - 1);
  const opts = shuffle([{ t: q.o[0], ok: true }, ...wrongs.map((t) => ({ t, ok: false }))]);
  box.innerHTML = `<div class="ask${o.cls ? ' ' + o.cls : ''}"><div class="ask-q">${md(q.q)}</div><div class="ask-o"></div></div>`;
  const wrap = $('.ask-o', box);
  const btns = opts.map((op, k) => {
    const w = o.wit && CHAR[o.wit[k % o.wit.length]];
    const b = h('button', 'opt' + (w ? ' wit' : ''), w
      ? `<span class="wpor">${w.svg('n')}</span><span class="wb"><span class="wname">${w.name}</span><span class="tx">${md(op.t)}</span></span><span class="num">${k + 1}</span>`
      : `<span class="num">${k + 1}</span><span class="tx">${md(op.t)}</span>`);
    b._ok = op.ok; wrap.append(b); return b;
  });
  const k = await choose(btns);
  const right = opts[k].ok;
  btns.forEach((b, j) => {
    b.classList.add(opts[j].ok ? 'is-ok' : j === k ? 'is-bad' : 'dim');
    if (o.wit) $('.wpor', b).innerHTML = CHAR[o.wit[j % o.wit.length]].svg(opts[j].ok ? 'h' : j === k ? 's' : 'n');
  });
  if (right) await G.ok(btns[k]);
  else { if (o.onWrong) o.onWrong(); await G.wrong({ q: q.q, a: q.o[0], mine: opts[k].t, why: q.why, p: q.p }); }
  return right;
}
async function askModal(q, G, o) {
  const M = h('div', 'qmodal'), box = h('div', 'qm-in'); M.append(box); $('.stage-wrap').append(M);
  const r = await ask(box, q, G, o); M.remove(); return r;
}

// ① 증언 판별 / 객관식
ROUNDS.pick = async (R, G) => {
  const st = $('.stage'); const qs = R.shuffle ? shuffle(R.qs) : R.qs;
  st.innerHTML = rqHTML(R.prompt, '<span class="cnt"></span>') + '<div class="qbox"></div>';
  for (let i = 0; i < qs.length; i++) {
    G.prog(i / qs.length); $('.cnt', st).textContent = `${i + 1} / ${qs.length}`;
    await ask($('.qbox', st), qs[i], G, { wit: R.wit });
  }
};

// ② 순서 맞히기
ROUNDS.order = async (R, G) => {
  const st = $('.stage'), n = R.items.length;
  let idx = 0;
  const groups = R.groups || [['', n]];
  const slots = groups.map(([lab, cnt]) => `<div class="og">${lab ? `<div class="og-l">${esc(lab)}</div>` : ''}<div class="og-s">${Array.from({ length: cnt }, () => `<div class="slot" data-k="${idx}"><span class="sn">${++idx}</span></div>`).join('')}</div></div>`).join('');
  st.innerHTML = rqHTML(R.prompt, `<button class="btn small ghost tb">📖 ${R.p}쪽</button>`) + `<div class="order"><div class="slots">${slots}</div><div class="tray"></div></div>`;
  $('.tb', st).onclick = () => tbOpen(R.p);
  const tray = $('.tray', st);
  const cards = shuffle(R.items.map((it, k) => ({ ...it, k }))).map((it) => { const b = h('button', 'ocard', `<b>${md(it.t)}</b>${it.s ? `<small>${md(it.s)}</small>` : ''}`); b.dataset.k = it.k; tray.append(b); return b; });
  let next = 0, noted = false, busy = false;
  await new Promise((res) => {
    cards.forEach((b) => (b.onclick = async () => {
      if (!G.alive || busy || b.classList.contains('used')) return;
      const k = +b.dataset.k;
      if (k === next) {
        const slot = $(`.slot[data-k="${k}"]`, st);
        slot.classList.add('filled'); slot.insertAdjacentHTML('beforeend', `<span class="st">${md(R.items[k].t)}</span>`);
        b.classList.add('used'); G.good(slot); next++; G.prog(next / n);
        if (next === n) { busy = true; await sleep(800); res(); }
      } else {
        shake(b); busy = true;
        const note = noted ? null : { q: R.prompt, a: R.items.map((it, j) => `${j + 1}. ${it.t}`).join('\n'), p: R.p };
        noted = true;
        await G.slip(note, `${next + 1}번 칸에 들어갈 카드가 아니야!`);
        busy = false;
      }
    }));
  });
};

// ③ 떨어지는 카드 분류
ROUNDS.sort = async (R, G) => {
  const st = $('.stage'), nb = R.bins.length;
  const keyLab = TOUCH ? (nb === 2 ? ['◀ 밀기', '밀기 ▶'] : ['◀ 밀기', '▼ 밀기', '밀기 ▶']) : nb === 2 ? ['← 또는 1', '→ 또는 2'] : ['← 또는 1', '↓ 또는 2', '→ 또는 3'];
  const keyMap = nb === 2 ? { ArrowLeft: 0, ArrowRight: 1 } : { ArrowLeft: 0, ArrowDown: 1, ArrowRight: 2 };
  st.innerHTML = rqHTML(R.prompt, '<span class="cnt"></span>') + `<div class="sortf"><div class="field"><div class="fhint">${TOUCH ? '카드를 바구니 쪽으로 <b>밀거나</b>, 바구니를 <b>눌러</b>!' : '바구니를 누르거나 방향키를 눌러!'}</div></div><div class="bins b${nb}">${R.bins.map((b, k) => `<button class="bin"><b>${esc(b)}</b><span class="key">${keyLab[k]}</span></button>`).join('')}</div></div>`;
  const field = $('.field', st), bins = $$('.bin', st);
  const items = shuffle(R.items);
  await countdown();
  for (let i = 0; i < items.length; i++) {
    if (!G.alive) return;
    G.prog(i / items.length); $('.cnt', st).textContent = `${i + 1} / ${items.length}`;
    const it = items[i];
    const dur = Math.max(R.min || 6.5, (R.start || 11) - i * 0.6) * 1000;
    const card = h('div', 'fall', md(it.t)); card._b = it.b; field.append(card);
    const H = Math.max(40, field.clientHeight - card.offsetHeight - 6);
    const anim = card.animate([{ transform: 'translate(-50%, 0)' }, { transform: `translate(-50%, ${H}px)` }], { duration: dur, easing: 'linear', fill: 'forwards' });
    const k = await new Promise((res) => {
      let done = false, sx = null, sy = 0;
      const fin = (x) => { if (done) return; done = true; gameKey = null; bins.forEach((b) => (b.onclick = null)); field.onpointerdown = field.onpointermove = field.onpointerup = field.onpointercancel = null; card.style.left = ''; res(x); };
      anim.onfinish = () => fin(-1);
      bins.forEach((b, j) => (b.onclick = () => fin(j)));
      gameKey = (e) => { const n = parseInt(e.key, 10); const j = n >= 1 && n <= nb ? n - 1 : keyMap[e.key]; if (j != null) { e.preventDefault(); fin(j); } };
      // 손가락으로 밀기: 2칸 = 왼쪽/오른쪽, 3칸 = 왼쪽/아래/오른쪽
      field.onpointerdown = (e) => { sx = e.clientX; sy = e.clientY; try { field.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ } };
      field.onpointermove = (e) => { if (sx == null) return; card.style.left = `calc(50% + ${Math.max(-140, Math.min(140, e.clientX - sx))}px)`; };
      field.onpointerup = field.onpointercancel = (e) => {
        if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; card.style.left = '';
        const ax = Math.abs(dx), ay = Math.abs(dy); if (Math.max(ax, ay) < 30) return;
        if (nb === 2) { if (ax >= 25) fin(dx < 0 ? 0 : 1); return; }
        if (ax >= ay) fin(dx < 0 ? 0 : 2); else if (dy > 0) fin(1);
      };
    });
    anim.pause();
    const m = new DOMMatrix(getComputedStyle(card).transform); anim.cancel(); card.style.transform = `translate(${m.m41}px, ${m.m42}px)`;
    if (k === it.b) {
      card.classList.add('ok'); G.good(bins[k]); bins[k].classList.add('got'); setTimeout(() => bins[k].classList.remove('got'), 400);
      const [bx, by] = centerOf(bins[k]), [cx, cy] = centerOf(card);
      card.animate([{ transform: `translate(${m.m41}px, ${m.m42}px)`, opacity: 1 }, { transform: `translate(${m.m41 + bx - cx}px, ${m.m42 + by - cy}px) scale(.2)`, opacity: 0.2 }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
      await sleep(420); card.remove();
    } else {
      card.classList.add('bad');
      await G.wrong({ q: `[${R.prompt}] ${it.t}`, a: R.bins[it.b], mine: k < 0 ? '시간 초과' : R.bins[k], why: it.why, p: it.p || R.p });
      card.remove();
    }
  }
};

// ④ 본문에서 단서 찾기 / 고쳐 쓸 곳 찾기
ROUNDS.spot = async (R, G) => {
  const st = $('.stage');
  const units = [];
  const doc = h('div', 'doc');
  if (R.docTitle) doc.append(h('div', 'doc-cap', esc(R.docTitle)));
  if (R.title) { const t = h('div', 'doc-title'); const u = h('span', 'u', esc(R.title)); t.append(u); units.push(u); doc.append(t); }
  R.paras.forEach((p, pi) => {
    const P = h('p', 'doc-p');
    if (R.nums) P.append(h('span', 'pn', String(R.nums[pi])));
    const parts = R.unit === 'word' ? p.replace(/\|/g, ' ').split(/(\s+)/) : p.split('|');
    parts.forEach((t) => {
      if (!t) return;
      if (/^\s+$/.test(t)) { P.append(document.createTextNode(' ')); return; }
      const u = h('span', 'u', esc(t)); P.append(u); units.push(u);
      if (R.unit !== 'word') P.append(document.createTextNode(' '));
    });
    doc.append(P);
  });
  const T = R.targets.map((t, ti) => { const u = units.find((x) => x.dataset.t == null && x.textContent.includes(t.m)); if (!u) throw new Error('단서 없음: ' + t.m); u.dataset.t = ti; return { ...t, u, found: false }; });
  const many = T.length > 1;
  st.innerHTML = rqHTML(R.prompt, `${many ? `<span class="cnt">0 / ${T.length}</span>` : ''}<button class="btn small ghost hint">🔍 돋보기 힌트</button><button class="btn small ghost tb">📖 ${R.p}쪽</button>`);
  const dw = h('div', 'docwrap'); dw.append(doc); st.append(dw);
  $('.tb', st).onclick = () => tbOpen(R.p);
  let found = 0, busy = false, noted = false, hinted = false;
  $('.hint', st).onclick = () => {
    if (hinted) { toast('힌트는 한 라운드에 한 번만!'); return; }
    const t = T.find((x) => !x.found); if (!t) return;
    hinted = true; $('.hint', st).classList.add('used');
    const P = t.u.closest('.doc-p') || t.u.closest('.doc-title');
    P.classList.remove('hintp'); void P.offsetWidth; P.classList.add('hintp'); P.scrollIntoView({ behavior: 'smooth', block: 'center' }); sfx('card');
    toast(many ? '반짝이는 문단 안에 함정이 있어!' : '반짝이는 부분을 잘 살펴봐!');
  };
  await new Promise((res) => {
    units.forEach((u) => (u.onclick = async () => {
      if (!G.alive || busy) return;
      if (u.dataset.t != null) {
        const t = T[+u.dataset.t]; if (t.found) return;
        busy = true; t.found = true; found++; u.classList.add('found');
        if (t.fix) u.insertAdjacentHTML('afterend', `<span class="fix">${esc(t.fix)}</span>`);
        G.good(u); G.prog(found / T.length); if (many) $('.cnt', st).textContent = `${found} / ${T.length}`;
        await sleep(500);
        for (const q of t.fu || []) { if (!G.alive) return; await askModal(q, G); }
        busy = false;
        if (found === T.length) { await sleep(600); res(); }
      } else if (!u.classList.contains('nope')) {
        u.classList.add('nope'); setTimeout(() => u.classList.remove('nope'), 1000);
        busy = true;
        const note = noted ? null : { q: R.prompt, a: T.map((x) => `‘${x.m}’${x.fix ? ' ' + x.fix : ''}`).join('\n'), p: R.p };
        noted = true;
        await G.slip(note, R.unit === 'word' ? '그 낱말은 단서가 아니야!' : '여기는 문제가 없어!');
        busy = false;
      }
    }));
  });
};

// ⑤ 증거 감정 (채택 / 기각)
ROUNDS.judge = async (R, G) => {
  const st = $('.stage');
  for (let i = 0; i < R.items.length; i++) {
    G.prog(i / R.items.length);
    const it = R.items[i];
    st.innerHTML = rqHTML(R.prompt, `<span class="cnt">${i + 1} / ${R.items.length}</span><button class="btn small ghost tb">📖 ${it.p}쪽</button>`) +
      `<div class="judge"><div class="ev"><div class="ev-clip"></div><div class="ev-tag">${esc(it.name)} · ${esc(it.kind)}</div>
        <div class="ev-why"><span class="ev-por">${CHAR.jy.svg('n')}</span><span>${esc(it.why)}</span></div>
        <div class="ev-body">${md(it.body)}</div><div class="ev-src">출처: ${esc(it.src)}</div><div class="stamp"></div></div>
        <div class="jbtns"><button class="btn jy">✔ 채택 <small>← / 1</small></button><button class="btn jn">✘ 기각 <small>→ / 2</small></button></div><div class="jfu"></div></div>`;
    $('.tb', st).onclick = () => tbOpen(it.p); $('.ev', st)._ok = it.ok;
    const k = await choose([$('.jy', st), $('.jn', st)], { ArrowLeft: 0, ArrowRight: 1 });
    const yes = k === 0, stamp = $('.stamp', st);
    stamp.textContent = yes ? '채택' : '기각'; stamp.className = 'stamp on ' + (yes ? 'y' : 'n'); sfx('stamp'); shake($('.ev', st));
    await sleep(500);
    $('.jbtns', st).remove();
    if (yes === it.ok) {
      G.good(stamp); await sleep(500);
      const fu = it.ok ? { q: `${it.name}은(는) 글의 어디에 쓸까?`, o: [R.uses[it.use], ...R.uses.filter((_, j) => j !== it.use)], pickN: 3, why: it.note, p: it.p } : it.rej;
      await ask($('.jfu', st), fu, G);
    } else {
      await G.wrong({ q: `${it.name}(${it.kind})을/를 근거로 쓸 수 있을까?`, a: it.ok ? `채택 — ${R.uses[it.use]}` : '기각', mine: yes ? '채택' : '기각', why: it.note, p: it.p });
    }
  }
  for (const q of R.after || []) { st.innerHTML = rqHTML('마지막 점검! 감정 기준을 정리하자.') + '<div class="qbox"></div>'; await ask($('.qbox', st), q, G); }
};

// ⑥ 암호 금고 (초성 보고 입력)
ROUNDS.vault = async (R, G) => {
  const st = $('.stage');
  const items = R.n ? shuffle(R.items).slice(0, R.n) : shuffle(R.items);
  for (let i = 0; i < items.length; i++) {
    if (!G.alive) return;
    G.prog(i / items.length);
    const it = items[i];
    st.innerHTML = rqHTML(R.prompt, `<span class="cnt">금고 ${i + 1} / ${items.length}</span>`) +
      `<div class="vault"><div class="vdoor">${VAULT}</div><div class="vbox"><div class="vq">${md(it.q).replace(/\(\s*\)/g, '<span class="vblank">?</span>')}</div>
        <div class="vh">${[...it.h].map((c) => `<span>${esc(c)}</span>`).join('')}</div>
        <div class="vf"><input class="vin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="암호 입력" lang="ko" enterkeyhint="done"><button class="btn go open">열기</button></div>
        <div class="vmsg"></div><button class="btn small ghost dark give">모르겠어요</button></div></div>`;
    const inp = $('.vin', st); inp._a = it.a[0]; if (!TOUCH) setTimeout(() => inp.focus(), 60);
    inp.addEventListener('focus', () => setTimeout(() => $('.vbox', st) && $('.vbox', st).scrollIntoView({ block: 'center', behavior: 'smooth' }), 350));
    let tries = 0;
    const ok = await new Promise((resolve) => {
      let done = false;
      const submit = () => {
        if (done) return; const v = norm(inp.value); if (!v) { inp.focus(); return; }
        if (it.a.some((a) => norm(a) === v)) { done = true; resolve(true); return; }
        tries++; sfx('soft'); shake($('.vbox', st)); inp.select();
        if (tries >= 2) { done = true; resolve(false); } else $('.vmsg', st).innerHTML = `땡! 한 번 더. 첫 글자는 ‘<b>${esc(it.a[0][0])}</b>’`;
      };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (e.isComposing || e.keyCode === 229) setTimeout(submit, 40); else submit(); } });
      $('.open', st).onclick = submit;
      $('.give', st).onclick = () => { if (!done) { done = true; resolve(false); } };
    });
    if (ok) { $('.vdoor', st).classList.add('open'); sfx('open'); G.good($('.vdoor', st), tries ? 6 : 10); await sleep(1000); }
    else await G.wrong({ q: `[암호] ${it.q}`, a: it.a[0], mine: inp.value || '(모르겠어요)', why: `초성: ${it.h}`, p: it.p });
  }
};

// ⑦ 보스전
ROUNDS.boss = async (R, G) => {
  const st = $('.stage'), B = CHAR[R.boss];
  const total = R.turns.reduce((s, t) => s + (t.w ? 2 : 1), 0); let hp = total;
  st.innerHTML = `<div class="arena"><div class="bside"><div class="bname">${B.name}</div><div class="bhp"><i></i><span></span></div><div class="bpor">${B.svg('h')}</div><div class="bsay"><span></span></div></div><div class="pside"></div></div>`;
  const por = $('.bpor', st), say = $('.bsay span', st), bar = $('.bhp i', st), hpt = $('.bhp span', st), pane = $('.pside', st);
  const setHP = () => { bar.style.width = (hp / total) * 100 + '%'; hpt.textContent = `HP ${Math.max(0, Math.round((hp / total) * 100))}%`; };
  const mood = (m) => (por.innerHTML = B.svg(m));
  const speak = async (text, m = 'h') => { mood(m); say.innerHTML = typeHTML(md(text)); const cs = $$('.ch', say); for (let i = 0; i < cs.length; i++) { cs[i].classList.add('on'); if (i % 3 === 0) await sleep(18); } };
  const hit = async (d) => {
    hp = Math.max(0, hp - d); mood('x'); por.classList.remove('hit'); void por.offsetWidth; por.classList.add('hit'); sfx('hit'); flash('white');
    const [x, y] = centerOf(por); floatText(`-${Math.round((d / total) * 100)}`, x, y - 30, 'dmg'); setHP(); await sleep(700); mood('a');
  };
  const attack = () => { mood('h'); por.classList.remove('atk'); void por.offsetWidth; por.classList.add('atk'); };
  setHP();
  const queue = R.turns.map((t) => ({ ...t }));
  let done = 0;
  while (queue.length) {
    if (!G.alive) return;
    const t = queue.shift(); G.prog(done / R.turns.length);
    pane.innerHTML = '';
    await speak(t.line, t.w ? 'a' : 'h');
    if (t.w) {
      pane.innerHTML = `<div class="wq"><div class="wq-tag">⚡ 결정타! 서술형</div><div class="wq-q">${md(t.w)}</div><textarea class="win" rows="3" placeholder="여기에 써 보자 (핵심어가 들어가면 큰 피해!)"></textarea><div class="wq-b"><span class="wq-msg"></span><button class="btn go big fire">반격!</button></div></div>`;
      const ta = $('.win', pane); ta._a = t.a; if (!TOUCH) setTimeout(() => ta.focus(), 60);
      await new Promise((res) => { $('.fire', pane).onclick = () => { if (!ta.value.trim()) { $('.wq-msg', pane).textContent = '답을 먼저 써 보자!'; ta.focus(); return; } res(); }; });
      const mine = ta.value.trim(), v = norm(mine);
      const hits = t.k.map((g) => g.some((w) => v.includes(norm(w))));
      const nh = hits.filter(Boolean).length, ratio = nh / hits.length;
      pane.innerHTML = `<div class="wres"><div class="wres-h">핵심어 확인 <b>${nh} / ${hits.length}</b></div><ul>${t.kl.map((l, j) => `<li class="${hits[j] ? 'y' : 'n'}">${hits[j] ? '✔' : '✘'} ${esc(l)}</li>`).join('')}</ul>
        <div class="wres-mine"><span>내 답</span>${esc(mine)}</div><div class="wres-a"><span>예시 답 · 교과서 ${t.p}쪽</span>${md(t.a)}</div><div class="wq-b"><button class="btn small ghost dark tb">📖 ${t.p}쪽</button><button class="btn go next">계속 ▶</button></div></div>`;
      $('.tb', pane).onclick = () => tbOpen(t.p);
      if (ratio > 0) { G.score += Math.round(30 * ratio); G.hud(); await hit(2 * ratio); }
      if (ratio === 1) { G.good($('.wres-h', pane), 20); confetti(40); }
      else if (ratio === 0) { attack(); G.hurt({ q: t.w, a: t.a, p: t.p }); }
      else addWrong({ q: t.w, a: t.a, p: t.p, where: G.where });
      await new Promise((res) => { $('.next', pane).onclick = res; });
      if (!G.alive) { failScreen(G); await never(); }
      if (ratio < 1) {
        await speak('흥, 그 정도로는 어림없지!', 'a');
        pane.innerHTML = '<div class="qbox"></div>';
        let ok = false;
        while (!ok) { ok = await ask($('.qbox', pane), { ...t.fq, why: `예시 답: ${t.a}`, p: t.p }, G, { cls: 'counter', onWrong: attack }); }
        await hit(2 * (1 - ratio));
      }
    } else {
      pane.innerHTML = '<div class="qbox"></div>';
      const ok = await ask($('.qbox', pane), { q: t.q, o: t.o, why: t.why, p: t.p }, G, { cls: 'counter', onWrong: attack });
      if (!ok) { queue.push(t); continue; }
      await hit(1);
    }
    done++;
  }
  pane.innerHTML = ''; mood('x'); say.textContent = '으아아악……!'; por.classList.add('down'); sfx('boom'); confetti(); await sleep(1600);
};

// ───────────────────────── 결과 / 실패 / 엔딩
async function finishStage(G) {
  const { C, st, ci, si } = G;
  if (st.outro) await talk(st.outro);
  const stars = Math.max(1, G.hearts), prev = S.stars[st.id] || 0;
  S.stars[st.id] = Math.max(prev, stars);
  const gain = G.score + stars * 30, r0 = rankOf(S.xp); S.xp += gain; const r1 = rankOf(S.xp);
  const newCards = (st.cards || []).filter((c) => !S.cards.includes(c)); S.cards.push(...newCards); S.stats.clears++; save();
  const caseSolved = st.boss && !prev;
  const last = si === C.stages.length - 1;
  const el = screen('result ' + C.id);
  el.innerHTML = `<div class="res-por">${st.boss ? CHAR[C.boss].svg('x') : CHAR.owl.svg('h')}</div>
    <h1 class="res-h">${st.boss ? `사건 ${C.no} 해결!` : '스테이지 클리어!'}</h1><div class="res-sub">${esc(st.icon + ' ' + st.name)}</div>
    <div class="res-stars">${[0, 1, 2].map(() => `<span>${STAR}</span>`).join('')}</div>
    <div class="res-stats"><div class="rs"><b>${G.score}</b>점수</div><div class="rs"><b>${G.right}</b>맞힌 수</div><div class="rs"><b>${G.maxCombo}</b>최고 콤보</div><div class="rs"><b>+${gain}</b>경험치</div></div>
    ${r1 > r0 ? `<div class="rankup">🎖️ 새 칭호 획득! <b>${RANKS[r1][1]}</b></div>` : ''}
    ${newCards.length ? `<div class="res-cards"><div class="rc-h">새 단서 카드 ${newCards.length}장 획득! <small>(단서 도감에 저장됨)</small></div><div class="newcards">${newCards.map((c) => cardHTML(c)).join('')}</div></div>` : ''}
    <div class="res-b"><button class="btn ghost again">↻ 다시 하기</button><button class="btn ghost map">🗺️ 지도</button>${last ? '' : `<button class="btn go big next">다음: ${esc(C.stages[si + 1].name)} ▶</button>`}</div>
    <div class="byline"><span class="brand">우겸T</span> 추론 탐정단</div>`;
  $$('.res-stars span', el).forEach((s, j) => setTimeout(() => { s.classList.add(j < stars ? 'on' : 'off'); if (j < stars) sfx('star', j); }, 350 + j * 380));
  setTimeout(() => { if (stars === 3) confetti(60); if (r1 > r0 || caseSolved) sfx('win'); }, 1500);
  $$('.newcards .ccard', el).forEach((c, j) => { c.style.animationDelay = 1.4 + j * 0.25 + 's'; setTimeout(() => sfx('card'), 1400 + j * 250); c.onclick = () => modal(cardHTML(c.dataset.id, true), 'small'); });
  $('.again', el).onclick = () => playStage(ci, si, { again: true });
  $('.map', el).onclick = showMap;
  if (!last) $('.next', el).onclick = () => playStage(ci, si + 1);
  const bothSolved = CASES.every((K) => (S.stars[K.stages[K.stages.length - 1].id] || 0) > 0);
  if (bothSolved && !S.finale) { S.finale = true; save(); await sleep(2600); await talk(FINALE); showCert(); }
}

function failScreen(G) {
  const { ci, si, st } = G;
  const el = screen('fail');
  sfx('lose');
  el.innerHTML = `<div class="res-por">${CHAR.owl.svg('s')}</div><h1 class="res-h bad">수사 실패…</h1><div class="res-sub">하트를 모두 잃었어. 하지만 탐정은 포기하지 않지!</div>
    <div class="tipbox">틀린 문제는 <b>오답 노트</b>에 모아 뒀어. 교과서를 다시 보고 도전해 보자.</div>
    <div class="res-b"><button class="btn ghost map">🗺️ 지도</button><button class="btn ghost wrong">📝 오답 노트</button><button class="btn go big again">↻ 다시 도전</button></div>
    <div class="byline"><span class="brand">우겸T</span> 추론 탐정단</div>`;
  $('.map', el).onclick = showMap; $('.wrong', el).onclick = showWrong;
  $('.again', el).onclick = () => playStage(ci, si, { again: true });
  void st;
}

function showCert() {
  const el = screen('cert');
  const d = new Date();
  el.innerHTML = `<div class="certbox"><div class="brand cert-brand">우겸T</div><div class="cert-h">임 명 장</div><div class="cert-por">${CHAR.me.svg('h')}</div>
    <div class="cert-n">${S.id ? esc(S.id) + ' ' : ''}${esc(S.name)} 탐정</div><p>위 탐정은 「달콤한 광고의 꼼수」 사건과 「카페인 사건」을 추론과 타당한 근거로 모두 해결하였기에 <b>추론 탐정단 명탐정</b>으로 임명합니다.</p>
    <div class="cert-s"><span>${STAR} ${totalStars()} / ${ALL_STAGES.length * 3}</span><span>📒 ${S.cards.length}장</span><span>🎖️ ${RANKS[rankOf(S.xp)][1]}</span></div>
    <div class="cert-d">${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}. &nbsp; 우겸T 추론 탐정단 반장 부엉</div><div class="cert-owl">${CHAR.owl.svg('h')}</div></div>
    <div class="res-b"><button class="btn go big map">🗺️ 지도로</button></div>
    <div class="byline"><span class="brand">우겸T</span> 추론 탐정단</div>`;
  confetti(120); sfx('win');
  $('.map', el).onclick = showMap;
}

// ───────────────────────── 시작
document.addEventListener('click', () => { try { if (S.sound) ac(); } catch (e) { /* 무시 */ } }, { once: true });
$('#tbv .tbv-x').onclick = tbClose;
$('#tbv .tbv-prev').onclick = () => tbStep(-1);
$('#tbv .tbv-next').onclick = () => tbStep(1);
$('#tbv .tbv-img').onclick = (e) => { if (e.target.tagName === 'IMG') e.currentTarget.classList.toggle('zoom'); };
window.__game = { S: () => S, get CASES() { return CASES; }, ME: () => ME, playStage, showMap, showTitle, talk, finishStage, login };
if (window.__CONTENT) setContent(window.__CONTENT);
showTitle();
if (ONLINE && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch((e) => console.warn('sw', e));
