// Same-origin adapter. Account credentials are handled only by the TanStack parent.
let state = { loggedIn: false, online: false, nickname: '', count: 0 };
let serial = 0;
const pending = new Map(), subscribers = new Set();
function request(action, data) {
  return new Promise((resolve, reject) => {
    const id = ++serial;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error('Conexão demorou. Tente novamente.')); }, 30000);
    pending.set(id, { resolve, reject, timer });
    parent.postMessage({ type: 'jl-net-request', id, action, data }, location.origin);
  });
}
function notify(text, kind = 'sys') {
  window.__JL_CHAT_LINE?.({ text, kind });
}
window.addEventListener('message', e => {
  if (e.origin !== location.origin || e.source !== parent) return;
  const m = e.data || {};
  if (m.type === 'jl-net-response') {
    const p = pending.get(m.id); if (!p) return;
    clearTimeout(p.timer); pending.delete(m.id);
    if (m.error) p.reject(new Error(m.error)); else p.resolve(m.data);
  } else if (m.type === 'jl-net-status') {
    state = m.data;
    if (state.loggedIn) localStorage.setItem('loyola-online-auth', 'parent-session');
    else localStorage.removeItem('loyola-online-auth');
    subscribers.forEach(fn => fn());
    const chat = window.__JL_CHAT;
    if (chat) { chat.onlineCount = state.count; chat.players = state.players || []; }
  } else if (m.type === 'jl-net-line') {
    const actions = (m.data.actions || []).map(a => ({ label: a.label, fn: () => request(a.action, a.data).catch(e => notify(e.message, 'warn')) }));
    window.__JL_CHAT_LINE?.({ text: m.data.text, kind: m.data.kind || 'sys', act: actions });
  } else if (m.type?.startsWith('jl-')) window.__JL_GAME_RECV?.(m);
});
const net = {
  loggedIn: () => state.loggedIn, online: () => state.online,
  nickname: () => state.nickname, count: () => state.count,
  on: fn => { subscribers.add(fn); return () => subscribers.delete(fn); },
  signIn: (login, password) => request('signIn', { login, password }),
  signUp: (login, nickname, password) => request('signUp', { login, nickname, password }),
  signOut: () => request('signOut'), enter: () => request('enter').catch(e => { window.__JL_NET_TRY = false; notify(e.message, 'warn'); }),
  refresh: () => request('refresh'),
  post: (type, data) => request('post', { type, data }).catch(e => notify(e.message, 'warn')),
  sendChat: text => request('sendChat', { text }).catch(e => notify(e.message, 'warn')),
  invite: guestId => request('invite', { guestId }).catch(e => notify(e.message, 'warn')),
};
window.__JL_NET = net;
export async function init() { await request('status'); return net; }
