// Ambitious Young — application des membres
// Réglages : modifie seulement ces 4 lignes si besoin.
const SUPABASE_URL = 'https://lkdqcebxpltnubzkpsey.supabase.co';
const SUPABASE_KEY = 'sb_publishable_nMMfPGndIuGELLx4-UryAA_Oc31kkGX'; // clé publique, sans danger ici
const EMAIL_DOMAIN = 'ay.jamonotech.com';  // identifiant "awa.diop" = awa.diop@ay.jamonotech.com
const MAYA_WHATSAPP = '221710463629';      // numéro pour « Écris à Maya »

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
const app = document.getElementById('app');
const POINTS_DEFI = 100;
const POINTS_THEME = 150;
const SECTION_IMG = {
  'Les bases': 'assets/explorer.jpg',
  'Community management': 'assets/structurer.jpg',
  'E-commerce': 'assets/lancer.jpg',
};
const SECTION_WEEKS = { 'Les bases': 'Semaines 1 et 2', 'Community management': 'Semaines 3 et 4', 'E-commerce': 'Semaines 5 et 6' };

const S = { user: null, me: null, profiles: [], defis: [], subs: [], prog: [], bonus: [], messages: [], secrets: [], theme: null, tsubs: [], treus: [], themesAll: [], rankTab: 'semaine', loaded: false };
let msgTimer = null;

// ---------- Petits outils ----------
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const initials = (name) => (String(name || '?').trim().split(/\s+/).map((w) => w[0]).join('').slice(0, 2) || '?').toUpperCase();
const waLink = (msg) => `https://wa.me/${MAYA_WHATSAPP}?text=${encodeURIComponent(msg)}`;
const ICON = {
  check: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D4AF6A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
  lock: (c = '#6E6880', s = 13) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
  arrow: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  spark: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
  photo: '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#A33E58" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M21 16l-5-5-8 8"/></svg>',
  crown: '<svg class="float" role="img" aria-label="Couronne" width="34" height="24" viewBox="0 0 30 22" fill="#D4AF6A" stroke="#141B4D" stroke-width="1.4" stroke-linejoin="round"><path d="M2 6l7 6 6-10 6 10 7-6-3 14H5z"/></svg>',
  medal: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#141B4D" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg>',
  nav: {
    parcours: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
    classement: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
    membres: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a5.5 5.5 0 0 1 3.5 6"/>',
    messages: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/>',
    maya: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
  },
};

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 3200);
}
function weekStart() {
  const d = new Date();
  const day = (d.getUTCDay() + 6) % 7; // lundi = 0 (heure de Dakar = UTC)
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day));
}
function monthStart() {
  const d = new Date();
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1));
}
function monthLabel() {
  return new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
const fmtDay = (iso) => new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
function explHtml(t) {
  return String(t || '').split('\n').filter((l) => l.trim()).map((l) => {
    const i = l.indexOf(' : ');
    return `<p style="font-size: 15px; line-height: 1.6">${i > 0 ? `<b>${esc(l.slice(0, i))}</b> : ${esc(l.slice(i + 3))}` : esc(l)}</p>`;
  }).join('');
}
function defsHtml(defs, title) {
  const keys = Object.keys(defs || {});
  if (!keys.length) return '';
  return `<div style="padding: 16px 18px; border-radius: 18px; background: var(--sable); display: flex; flex-direction: column; gap: 8px"><span class="tag" style="color: var(--rose-texte)">${title}</span>${keys.map((k) => `<p style="font-size: 14px; line-height: 1.5"><b>${esc(k)}</b> : ${esc(defs[k])}</p>`).join('')}</div>`;
}
const themeDone = (uid, tid) => S.treus.some((r) => r.user_id === uid && r.theme_id === tid);
function themeBanner(cls = 'a d1', withBtn = true) {
  const t = S.theme; if (!t) return '';
  return `<div class="${cls}" style="padding: 16px 18px; border-radius: 20px; background: var(--rose-fond); border: 1px solid var(--rose-pale); display: flex; flex-direction: column; gap: 4px">
    <span class="tag" style="color: #7E2C42">Thème de la semaine · jusqu'au ${fmtDay(t.fin)}</span>
    <span style="font-family: var(--titre); font-weight: 700; font-size: 19px; line-height: 1.25">${esc(t.titre)}</span>
    ${t.description ? `<span class="small" style="color: #4A3E52">${esc(t.description)}</span>` : ''}
    <span class="small" style="color: #7E2C42; font-weight: 600">${themeDone(S.user.id, t.id) ? `Thème réussi : +${POINTS_THEME} points gagnés` : `Participe et gagne +${POINTS_THEME} points`}</span>
    ${withBtn && !S.me?.is_admin ? `<a href="#/theme" class="btn btn-small lift" style="margin-top: 8px">${themeDone(S.user.id, t.id) ? 'Voir ma participation' : 'Je participe au thème'} ${ICON.arrow}</a>` : ''}
  </div>`;
}
function weekLabel() {
  const a = weekStart(); const b = new Date(a.getTime() + 6 * 864e5);
  const f = (x) => x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  return `Semaine du ${f(a)} au ${f(b)}`;
}
function ago(iso) {
  if (!iso) return '';
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
  if (days <= 0) return "aujourd'hui";
  if (days === 1) return 'hier';
  if (days < 7) return `il y a ${days} j`;
  return `il y a ${Math.floor(days / 7)} sem.`;
}

// ---------- Calculs ----------
const members = () => S.profiles.filter((p) => !p.is_admin);
const themeById = (id) => S.themesAll.find((t) => t.id === id);
const profileById = (id) => S.profiles.find((p) => p.id === id);
const defiByNum = (n) => S.defis.find((d) => d.num === n);
const validatedSubs = (uid) => S.prog.filter((s) => s.user_id === uid);
const validatedNums = (uid) => new Set(validatedSubs(uid).map((s) => s.defi_num));
function currentNum(uid) {
  const done = validatedNums(uid);
  const next = S.defis.find((d) => !done.has(d.num));
  return next ? next.num : null;
}
function lastOwnSub(num) {
  return S.subs.filter((s) => s.user_id === S.user.id && s.defi_num === num)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
}
function defiState(num) {
  if (validatedNums(S.user.id).has(num)) return 'done';
  if (num !== currentNum(S.user.id)) return 'locked';
  const last = lastOwnSub(num);
  if (last && last.statut === 'en_attente') return 'sent';
  if (last && last.statut === 'a_refaire') return 'redo';
  return 'todo';
}
function points(uid, since) {
  const t = since ? since.getTime() : 0;
  const inWin = validatedSubs(uid).filter((s) => new Date(s.validated_at || s.created_at).getTime() >= t);
  const d = inWin.length * POINTS_DEFI + inWin.filter((s) => s.theme_ok).length * POINTS_THEME;
  const th = S.treus.filter((r) => r.user_id === uid && new Date(r.validated_at).getTime() >= t).length * POINTS_THEME;
  const b = S.bonus.filter((x) => x.user_id === uid && new Date(x.created_at).getTime() >= t).reduce((a, x) => a + x.points, 0);
  return d + th + b;
}
function weeklyDefis(uid) {
  const t = weekStart().getTime();
  return validatedSubs(uid).filter((s) => new Date(s.validated_at || s.created_at).getTime() >= t).length;
}
function ranking(since) {
  return members().map((p) => ({ p, pts: points(p.id, since) })).sort((a, b) => b.pts - a.pts || a.p.prenom.localeCompare(b.p.prenom));
}
function sectionOf(uid) {
  const n = currentNum(uid);
  return n ? defiByNum(n).section : 'Parcours terminé';
}

// ---------- Données ----------
async function loadAll() {
  const [p, d, s, b, g, ...rest] = await Promise.all([
    sb.from('profiles').select('*'),
    sb.from('defis').select('*').order('num'),
    sb.from('soumissions').select('*').order('created_at', { ascending: false }),
    sb.from('bonus').select('*'),
    sb.from('progression').select('*'),
    sb.from('defis_secrets').select('*'),
    sb.from('themes').select('*').order('created_at', { ascending: false }).limit(60),
    sb.from('theme_preuves').select('*').order('created_at', { ascending: false }),
    sb.from('theme_reussites').select('*'),
  ]);
  const [k, th, tp, tr] = rest;
  const err = p.error || d.error || s.error || b.error || g.error || k.error || th.error || tp.error || tr.error;
  if (err) throw err;
  S.profiles = p.data; S.defis = d.data; S.subs = s.data; S.bonus = b.data; S.prog = g.data; S.secrets = k.data; S.tsubs = tp.data; S.treus = tr.data;
  const today = new Date().toISOString().slice(0, 10);
  S.themesAll = th.data;
  S.theme = th.data.find((x) => x.fin >= today) || null;
  S.me = profileById(S.user.id);
  S.loaded = true;
}

// ---------- Mise en page commune ----------
function nav(active) {
  const items = [['parcours', 'Parcours'], ['classement', 'Classement'], ['messages', 'Messages'], ['membres', 'Membres']];
  if (S.me?.is_admin) items.push(['maya', 'Maya']);
  return `<nav class="tabs" style="grid-template-columns: repeat(${items.length}, minmax(0, 1fr))">${items.map(([k, label]) =>
    `<a href="#/${k}" class="${k === active ? 'on' : ''}"${k === active ? ' aria-current="page"' : ''}><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON.nav[k]}</svg>${label}</a>`).join('')}</nav>`;
}
function show(html, active) {
  if (msgTimer && active !== 'messages') { clearInterval(msgTimer); msgTimer = null; }
  app.innerHTML = html + (active ? nav(active) : '');
  window.scrollTo(0, 0);
  loadSignedImages();
}
async function loadSignedImages() {
  for (const img of app.querySelectorAll('img[data-path]')) {
    const { data } = await sb.storage.from('preuves').createSignedUrl(img.dataset.path, 3600);
    if (data?.signedUrl) img.src = data.signedUrl;
  }
}

// ---------- Écran : connexion ----------
function renderLogin(message = '') {
  app.innerHTML = `
  <div class="hero" style="height: 400px">
    <img class="zoom" src="assets/connexion.jpg" alt="Trois amies rient ensemble devant un téléphone sur un toit de Dakar" style="object-position: center 40%">
    <div class="a" style="position: absolute; top: 22px; left: 20px; z-index: 2; display: flex; align-items: center; gap: 10px; padding: 8px 14px 8px 8px; border-radius: 999px; background: rgba(251,246,239,.9)">
      <span class="shine" style="width: 32px; height: 32px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-family: var(--titre); font-weight: 700; font-size: 14px">AY</span>
      <span style="font-family: var(--titre); font-weight: 600; font-size: 15px">Ambitious Young</span>
    </div>
    <div class="hero-text a d1"><span class="small" style="font-weight: 600">● Espace privé des membres</span></div>
  </div>
  <div class="page" style="gap: 24px">
    <div class="a d2" style="display: flex; flex-direction: column; gap: 12px">
      <h1 style="font-size: 34px; line-height: 1.08">Ton parcours d'entrepreneuse <em style="font-weight: 500; color: var(--rose-texte)">commence ici.</em></h1>
      <p class="muted" style="font-size: 15px; line-height: 1.55">Connecte-toi pour voir tes défis, ta progression et le classement de la semaine.</p>
    </div>
    <form id="login" class="a d3" style="display: flex; flex-direction: column; gap: 16px" novalidate>
      ${message ? `<div class="error" role="alert">${esc(message)}</div>` : ''}
      <div class="field"><label for="ident">Identifiant</label><input id="ident" name="ident" autocomplete="username" autocapitalize="none" required placeholder="ex. awa.diop"></div>
      <div class="field"><label for="mdp">Mot de passe</label><input id="mdp" name="mdp" type="password" autocomplete="current-password" required placeholder="••••••••"></div>
      <button class="btn lift" type="submit">Se connecter ${ICON.arrow}</button>
    </form>
    <button type="button" class="btn btn-ghost a d4" data-act="signup">Première fois ? Crée ton compte</button>
    <p class="small muted a d4" style="text-align: center">Mot de passe oublié ? <a href="${waLink('Bonjour Maya, j\'ai oublié mon mot de passe Ambitious Young.')}" target="_blank" rel="noopener" style="font-weight: 600">Écris à Maya</a></p>
  </div>`;
  document.getElementById('login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button'); btn.disabled = true;
    let ident = e.target.ident.value.trim().toLowerCase();
    const email = ident.includes('@') ? ident : `${ident}@${EMAIL_DOMAIN}`;
    const { error } = await sb.auth.signInWithPassword({ email, password: e.target.mdp.value });
    if (error) { renderLogin('Identifiant ou mot de passe incorrect.'); }
  });
}

// ---------- Écran : création de compte ----------
function renderSignup(message = '', values = {}) {
  app.innerHTML = `
  <div class="hero" style="height: 220px">
    <img src="assets/connexion.jpg" alt="" style="object-position: center 40%">
    <button type="button" class="back" data-act="login" aria-label="Retour à la connexion" style="border: 0">${ICON.back}</button>
    <div class="hero-text a"><span class="tag" style="color: var(--rose-pale)">Bienvenue chez Ambitious Young</span><h1 style="font-size: 30px; line-height: 1.08">Crée ton compte</h1></div>
  </div>
  <div class="page" style="gap: 20px">
    <p class="muted a d1" style="font-size: 15px; line-height: 1.55">Tu fais ça une seule fois. Ensuite, tu te connectes avec ton identifiant et ton mot de passe.</p>
    <form id="signup" class="a d2" style="display: flex; flex-direction: column; gap: 16px" novalidate>
      ${message ? `<div class="error" role="alert">${esc(message)}</div>` : ''}
      <div class="field"><label for="prenom">Ton prénom</label><input id="prenom" name="prenom" maxlength="40" required autocomplete="given-name" value="${esc(values.prenom)}" placeholder="ex. Awa"></div>
      <div class="field"><label for="ident">Choisis ton identifiant</label><input id="ident" name="ident" maxlength="30" required autocapitalize="none" autocomplete="username" value="${esc(values.ident)}" placeholder="ex. awa.diop"><span class="small muted">Lettres, chiffres, point ou tiret, sans espace ni accent.</span></div>
      <div class="field"><label for="mdp">Choisis ton mot de passe</label><input id="mdp" name="mdp" type="password" minlength="6" required autocomplete="new-password" placeholder="6 caractères minimum"></div>
      <div class="field"><label for="code">Code d'invitation</label><input id="code" name="code" required autocapitalize="none" autocomplete="off" value="${esc(values.code)}" placeholder="Donné par Maya dans le groupe"></div>
      <button class="btn lift" type="submit">Créer mon compte ${ICON.arrow}</button>
    </form>
    <p class="small muted" style="text-align: center">Tu as déjà un compte ? <a href="#" data-act="login" style="font-weight: 600">Connecte-toi</a></p>
  </div>`;
  document.getElementById('signup').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const v = { prenom: f.prenom.value.trim(), ident: f.ident.value.trim().toLowerCase(), code: f.code.value.trim() };
    if (!v.prenom) return renderSignup('Écris ton prénom.', v);
    if (!/^[a-z0-9][a-z0-9._-]{2,29}$/.test(v.ident)) return renderSignup("Ton identifiant doit faire au moins 3 caractères : lettres, chiffres, point ou tiret, sans espace ni accent.", v);
    if (f.mdp.value.length < 6) return renderSignup('Ton mot de passe doit faire au moins 6 caractères.', v);
    if (!v.code) return renderSignup("Écris le code d'invitation donné par Maya.", v);
    const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Création en cours…';
    const { data, error } = await sb.auth.signUp({ email: `${v.ident}@${EMAIL_DOMAIN}`, password: f.mdp.value, options: { data: { prenom: v.prenom, code: v.code } } });
    if (error) {
      const m = String(error.message || '');
      const msg = /already|registered|exists/i.test(m) ? 'Cet identifiant est déjà pris. Choisis-en un autre.'
        : /database|invitation|saving/i.test(m) ? "Le code d'invitation n'est pas bon. Vérifie-le dans le groupe WhatsApp."
        : /password/i.test(m) ? 'Ce mot de passe est trop faible. Choisis-en un plus long.'
        : "La création n'a pas marché. Vérifie ta connexion et réessaie.";
      return renderSignup(msg, v);
    }
    if (!data.session) renderLogin('Ton compte est créé. Connecte-toi avec ton identifiant et ton mot de passe.');
  });
}

// ---------- Écran : parcours ----------
function renderParcours() {
  const uid = S.user.id; const cur = currentNum(uid); const done = validatedNums(uid).size; const total = S.defis.length;
  const curDefi = cur ? defiByNum(cur) : null; const st = cur ? defiState(cur) : 'fini';
  const stateLine = { todo: 'Cherche, essaie, puis envoie ta preuve.', redo: 'Maya t\'a laissé un retour : à toi de refaire.', sent: 'Preuve envoyée : Maya va la regarder.' }[st] || '';
  const sections = [...new Set(S.defis.map((d) => d.section))];
  show(`
  <div class="page">
    <div class="a" style="display: flex; justify-content: space-between; align-items: center; gap: 12px">
      <div style="display: flex; align-items: center; gap: 12px">
        <div class="avatar">${esc(initials(S.me.prenom))}</div>
        <div><span class="small muted">Bonjour ${esc(S.me.prenom)}</span><h1 style="font-size: 24px">Mon parcours</h1></div>
      </div>
      <span class="pill shine" style="font-size: 13px">${points(uid, weekStart())} pts</span>
    </div>
    <div class="dark a d1" style="padding: 20px; display: flex; flex-direction: column; gap: 12px">
      <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 10px">
        <span style="font-family: var(--titre); font-style: italic; font-size: 19px">${esc(curDefi ? curDefi.section : 'Parcours terminé')}</span>
        <span class="small" style="color: #C9C6DD">${done} défi${done > 1 ? 's' : ''} sur ${total}</span>
      </div>
      <div class="bar"><div class="bar-in" style="width: ${total ? Math.round((done / total) * 100) : 0}%"></div></div>
      <span class="small" style="color: #C9C6DD">La pratique avant la théorie : tu essaies d'abord, les astuces viennent après ta preuve.</span>
      <a href="#/historique" class="btn btn-light btn-small" style="margin-top: 4px">Voir mon historique</a>
    </div>
    ${themeBanner()}
    ${curDefi ? `
    <a class="card lift a d2" href="#/defi/${curDefi.num}" style="display: block; overflow: hidden; text-decoration: none; color: inherit; box-shadow: 0 10px 30px rgba(20,27,77,.08)">
      <div style="position: relative; height: 190px; overflow: hidden"><img src="assets/developper.jpg" alt="" style="width: 100%; height: 100%; object-fit: cover; object-position: center 25%">
        <span class="pill tag" style="position: absolute; top: 14px; left: 14px; background: var(--rose-pale); color: #7E2C42">${st === 'sent' ? 'En attente de Maya' : st === 'redo' ? 'À refaire' : 'Ton défi en cours'}</span></div>
      <div style="padding: 20px; display: flex; flex-direction: column; gap: 10px">
        <span class="small" style="font-weight: 600; color: var(--rose-texte)">Défi ${curDefi.num} · ${esc(curDefi.section)}</span>
        <h2 style="font-size: 24px; line-height: 1.15">${esc(curDefi.titre)}</h2>
        <p class="muted" style="font-size: 14px; line-height: 1.55">${stateLine}</p>
        <span class="btn" style="margin-top: 4px; min-height: 50px">Ouvrir le défi ${ICON.arrow}</span>
      </div>
    </a>` : `
    <div class="card a d2" style="padding: 24px; text-align: center; display: flex; flex-direction: column; gap: 8px; align-items: center">${ICON.crown}<h2 style="font-size: 24px">Bravo, tu as fini tous les défis !</h2><p class="muted small">Maya va te proposer la suite.</p></div>`}
    <h2 class="a d3" style="font-size: 22px; margin: 8px 0 -6px">Tes ${total} défis</h2>
    ${sections.map((sec) => {
      const list = S.defis.filter((d) => d.section === sec);
      const locked = list.every((d) => defiState(d.num) === 'locked');
      return `<div class="card section-card a d4">
        <div class="section-img ${locked ? 'locked' : ''}"><img src="${SECTION_IMG[sec] || 'assets/mission.jpg'}" alt="" style="object-position: center 25%">
          <div class="label"><span class="tag" style="color: var(--rose-pale)">${esc(SECTION_WEEKS[sec] || '')}</span><span style="font-family: var(--titre); font-weight: 700; font-size: 22px">${esc(sec)}</span></div>
          ${locked ? `<div class="lock-badge">${ICON.lock('#141B4D', 17)}</div>` : ''}</div>
        <div style="padding: 4px 0">${list.map(defiRow).join('')}</div>
      </div>`;
    }).join('')}
    <p class="small muted" style="text-align: center">Chaque défi s'ouvre quand le précédent est validé.</p>
  </div>`, 'parcours');
}
function defiRow(d) {
  const st = defiState(d.num);
  const dot = st === 'done' ? `<span class="dot done">${ICON.check}</span>`
    : st === 'locked' ? `<span class="dot locked">${ICON.lock()}</span>`
    : `<span class="dot current pulse">${d.num}</span>`;
  const sub = { done: 'Validé · revoir les astuces', locked: 'Verrouillé', todo: 'En cours · envoie ta preuve', sent: 'Preuve envoyée · en attente', redo: 'À refaire · lis le retour de Maya' }[st];
  const inner = `${dot}<span style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="font-size: 15px; font-weight: 600; color: ${st === 'locked' ? '#4A4560' : 'var(--nuit)'}">${esc(d.titre)}</span><span style="font-size: 12px; color: ${st === 'locked' || st === 'done' ? '#6E6880' : 'var(--rose-texte)'}">${sub}</span></span>`;
  return st === 'locked' ? `<div class="defi-row">${inner}</div>` : `<a class="defi-row" href="#/defi/${d.num}">${inner}</a>`;
}

// ---------- Écran : un défi ----------
function renderDefi(num) {
  const d = defiByNum(num);
  if (!d) return go('#/parcours');
  const st = defiState(num);
  if (st === 'locked') {
    return show(`<div class="page" style="text-align: center; align-items: center; justify-content: center">${ICON.lock('#141B4D', 36)}<h1 style="font-size: 26px">Ce défi n'est pas encore ouvert</h1><p class="muted">Il s'ouvrira quand le défi précédent sera validé.</p><a class="btn" href="#/parcours" style="max-width: 280px">Retour au parcours</a></div>`, 'parcours');
  }
  const last = lastOwnSub(num);
  const notions = d.notions || [];
  const secret = S.secrets.find((x) => x.num === num) || {};
  const okSub = S.subs.filter((x) => x.user_id === S.user.id && x.defi_num === num && x.statut === 'validee')[0];
  const notionsBlock = notions.length && st !== 'done' ? `<div class="card a d2" style="padding: 18px; display: flex; flex-direction: column; gap: 10px">
      <span class="tag" style="color: var(--rose-texte)">Les notions à chercher</span>
      <p class="small" style="color: #3D3550">Avant de faire le défi, cherche ce que veulent dire ces mots (avec l'IA, Google ou YouTube) et écris tes définitions avec tes propres mots. L'explication complète s'ouvre après la validation de Maya.</p>
      <div class="chips">${notions.map((n) => `<span class="chip" style="background: var(--rose-fond); border-color: var(--rose-pale); font-weight: 600">${esc(n)}</span>`).join('')}</div>
    </div>` : '';
  const prevDefs = (last && last.definitions) || {};
  const defsFields = notions.map((n, i) => `<div class="field"><label for="def-${i}">Ta définition : ${esc(n)}</label><textarea id="def-${i}" name="def-${i}" maxlength="800" placeholder="Avec tes propres mots…">${st === 'redo' ? esc(prevDefs[n] || '') : ''}</textarea></div>`).join('');
  let action = '';
  if (st === 'todo' || st === 'redo') {
    action = `
    ${st === 'redo' ? `<div class="a" style="padding: 18px; border-radius: 20px; background: var(--rose-fond); display: flex; flex-direction: column; gap: 6px"><span class="tag" style="color: #7E2C42">Le retour de Maya</span><p style="font-size: 15px; line-height: 1.55">${esc(last.retour || 'Recommence ce défi et renvoie une nouvelle preuve.')}</p></div>` : ''}
    <form id="proof" class="a d3" style="display: flex; flex-direction: column; gap: 12px">
      <span class="tag" style="color: var(--rose-texte)">Ta preuve</span>
      <p class="muted" style="font-size: 14px; line-height: 1.5">${esc(d.preuve)}</p>
      <label for="file" class="card" style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 22px 16px; border: 2px dashed var(--rose); cursor: pointer; text-align: center">
        <img id="preview" alt="Aperçu de ta capture" style="display: none; max-height: 220px; border-radius: 12px">
        <span id="pick-icon">${ICON.photo}</span>
        <span id="pick-label" style="font-size: 15px; font-weight: 600">Ajoute ta capture</span>
        <span class="small muted">Photo ou capture d'écran</span>
      </label>
      <input id="file" name="file" type="file" accept="image/*" style="position: absolute; width: 1px; height: 1px; opacity: 0">
      ${defsFields}
      <div class="field"><label for="comment">Un mot pour Maya (facultatif)</label><textarea id="comment" name="comment" maxlength="600" placeholder="Ce que tu as trouvé facile ou difficile…"></textarea></div>
      <div id="proof-msg"></div>
      <button class="btn lift" type="submit">Envoyer ma preuve</button>
    </form>
    <div style="display: flex; gap: 12px; align-items: center; padding: 14px 16px; border-radius: 18px; background: var(--sable)">${ICON.lock('#141B4D', 20)}<span class="small" style="color: #3D3550">L'explication des notions, les astuces et la question pour réfléchir s'ouvrent après la validation de Maya.</span></div>`;
  } else if (st === 'sent') {
    action = `
    <div class="a d3" style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 24px 18px; border-radius: 24px; background: var(--rose-fond); text-align: center">
      <div class="pulse" style="width: 52px; height: 52px; border-radius: 999px; background: var(--rose); display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#141B4D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div>
      <span style="font-family: var(--titre); font-weight: 700; font-size: 20px">Preuve envoyée</span>
      <span style="font-size: 14px; line-height: 1.5; color: #4A3E52">Maya va la regarder. Dès qu'elle la valide, les astuces s'ouvrent ici.</span>
      <img data-path="${esc(last.fichier)}" alt="Ta capture envoyée" style="max-height: 200px; border-radius: 12px; margin-top: 6px">
    </div>
    ${defsHtml(last.definitions, 'Tes définitions envoyées')}`;
  } else {
    action = `
    <div class="a d3" style="display: flex; flex-direction: column; gap: 14px">
      <div class="dark" style="display: flex; align-items: center; justify-content: space-between; padding: 16px 18px; border-radius: 20px"><span style="font-family: var(--titre); font-weight: 700; font-size: 19px">Défi validé</span><span class="pill shine" style="font-size: 13px">+${POINTS_DEFI + (okSub && okSub.theme_ok ? POINTS_THEME : 0)} pts</span></div>
      ${okSub && okSub.theme_ok ? `<div class="pill" style="align-self: flex-start; background: var(--rose-pale); color: #7E2C42">Thème de la semaine respecté · +${POINTS_THEME}</div>` : ''}
      ${defsHtml(okSub && okSub.definitions, 'Tes définitions')}
      ${secret.explication ? `<div class="card" style="padding: 18px; display: flex; flex-direction: column; gap: 10px"><span class="tag" style="color: var(--rose-texte)">L'explication détaillée</span>${explHtml(secret.explication)}</div>` : ''}
      ${secret.astuce ? `<div class="card" style="padding: 18px; display: flex; flex-direction: column; gap: 8px"><span class="tag" style="color: var(--rose-texte)">Les astuces</span><p style="font-size: 15px; line-height: 1.55">${esc(secret.astuce)}</p></div>` : ''}
      ${secret.question ? `<div style="padding: 18px; border-radius: 20px; background: var(--rose-fond); display: flex; flex-direction: column; gap: 8px"><span class="tag" style="color: #7E2C42">Pour réfléchir</span><p style="font-family: var(--titre); font-style: italic; font-size: 18px; line-height: 1.4">${esc(secret.question)}</p></div>` : ''}
      ${currentNum(S.user.id) ? `<a class="btn lift" href="#/defi/${currentNum(S.user.id)}">Défi suivant ${ICON.arrow}</a>` : `<a class="btn lift" href="#/parcours">Retour au parcours</a>`}
    </div>`;
  }
  show(`
  <div class="hero" style="height: 290px">
    <img class="zoom" src="${SECTION_IMG[d.section] || 'assets/developper.jpg'}" alt="" style="object-position: center 25%">
    <a class="back" href="#/parcours" aria-label="Retour au parcours">${ICON.back}</a>
    <div class="hero-text a"><span class="tag" style="color: var(--rose-pale)">Défi ${d.num} · ${esc(d.section)}</span><h1 style="font-size: 30px; line-height: 1.08">${esc(d.titre)}</h1></div>
  </div>
  <div class="page" style="gap: 20px">
    <div class="a d1" style="display: flex; flex-direction: column; gap: 8px"><span class="tag" style="color: var(--rose-texte)">Le défi</span><p style="font-size: 16px; line-height: 1.55">${esc(d.consigne)}</p></div>
    ${notionsBlock}
    <div class="dark a d2" style="padding: 18px; display: flex; flex-direction: column; gap: 12px">
      <div style="display: flex; align-items: center; gap: 10px"><span class="shine" style="width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center">${ICON.spark}</span><span style="font-family: var(--titre); font-weight: 600; font-size: 18px">Coup de pouce IA</span></div>
      <span class="small" style="color: #C9C6DD">Copie ce message dans ChatGPT, Gemini ou Claude, et complète les crochets :</span>
      <div id="prompt" style="padding: 14px; border-radius: 16px; background: rgba(251,246,239,.08); border: 1px solid rgba(251,246,239,.16); font-size: 14px; line-height: 1.55">${esc(d.prompt)}</div>
      <button type="button" class="btn btn-light btn-small" data-act="copy">Copier le message</button>
    </div>
    ${action}
    <p class="small muted" style="text-align: center">Tu bloques sur une notion ? <a href="${waLink(`Bonjour Maya, j'ai une question sur le défi ${d.num} : ${d.titre}.`)}" target="_blank" rel="noopener" style="font-weight: 600">Écris à Maya</a></p>
  </div>`, 'parcours');

  const form = document.getElementById('proof');
  if (form) {
    form.file.addEventListener('change', () => {
      const f = form.file.files[0]; if (!f) return;
      const prev = document.getElementById('preview');
      prev.src = URL.createObjectURL(f); prev.style.display = 'block';
      document.getElementById('pick-icon').style.display = 'none';
      document.getElementById('pick-label').textContent = 'Changer de capture';
    });
    form.addEventListener('submit', (e) => { e.preventDefault(); sendProof(d.num, form); });
  }
}
// ---------- Écran : participer au thème ----------
function renderTheme() {
  const t = S.theme;
  if (!t) return show(`<div class="page" style="text-align: center; align-items: center; justify-content: center"><h1 style="font-size: 26px">Pas de thème cette semaine</h1><p class="muted">Maya en publiera un bientôt.</p><a class="btn" href="#/parcours" style="max-width: 280px">Retour au parcours</a></div>`, 'parcours');
  const mine = S.tsubs.filter((s) => s.user_id === S.user.id && s.theme_id === t.id);
  const done = themeDone(S.user.id, t.id);
  const lab = { validee: ['Validée', 'var(--nuit)', 'var(--creme)'], a_refaire: ['À refaire', 'var(--rose-pale)', '#7E2C42'], en_attente: ['En attente de Maya', 'var(--sable)', 'var(--nuit)'] };
  show(`
  <div class="page" style="gap: 20px">
    <div class="a"><a href="#/parcours" class="small" style="font-weight: 600; text-decoration: none">← Retour</a><h1 style="font-size: 28px; margin-top: 8px">Le thème de la semaine</h1></div>
    ${themeBanner('a d1', false)}
    ${done ? `<div class="dark a d2" style="display: flex; align-items: center; justify-content: space-between; padding: 16px 18px; border-radius: 20px"><span style="font-family: var(--titre); font-weight: 700; font-size: 18px">Thème réussi</span><span class="pill shine" style="font-size: 13px">+${POINTS_THEME} pts</span></div>` : ''}
    <form id="tproof" class="a d2" style="display: flex; flex-direction: column; gap: 12px">
      <span class="tag" style="color: var(--rose-texte)">${mine.length ? 'Envoyer une autre preuve' : 'Ta participation'}</span>
      <p class="muted" style="font-size: 14px; line-height: 1.5">Montre ce que tu as fait pour ce thème avec une capture. Tu peux envoyer plusieurs preuves : les ${POINTS_THEME} points comptent une fois, dès que Maya en valide une.</p>
      <label for="file" class="card" style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 22px 16px; border: 2px dashed var(--rose); cursor: pointer; text-align: center">
        <img id="preview" alt="Aperçu de ta capture" style="display: none; max-height: 220px; border-radius: 12px">
        <span id="pick-icon">${ICON.photo}</span>
        <span id="pick-label" style="font-size: 15px; font-weight: 600">Ajoute ta capture</span>
        <span class="small muted">Photo ou capture d'écran</span>
      </label>
      <input id="file" name="file" type="file" accept="image/*" style="position: absolute; width: 1px; height: 1px; opacity: 0">
      <div class="field"><label for="comment">Explique ce que tu as fait (facultatif)</label><textarea id="comment" name="comment" maxlength="600" placeholder="Ce que tu as fait pour respecter le thème…"></textarea></div>
      <div id="proof-msg"></div>
      <button class="btn lift" type="submit">Envoyer ma participation</button>
    </form>
    ${mine.length ? `<h2 style="font-size: 20px">Mes envois pour ce thème</h2>` + mine.map((s) => { const [l, bg, fg] = lab[s.statut] || lab.en_attente; return `<div class="card" style="padding: 16px; display: flex; flex-direction: column; gap: 10px">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px"><span class="small muted">${ago(s.created_at)}</span><span class="pill" style="background: ${bg}; color: ${fg}">${l}</span></div>
      <img data-path="${esc(s.fichier)}" alt="Ta capture envoyée pour le thème" style="max-height: 220px; width: 100%; object-fit: contain; background: var(--sable); border-radius: 12px">
      ${s.commentaire ? `<p style="font-size: 14px; line-height: 1.5"><b>Ton mot :</b> ${esc(s.commentaire)}</p>` : ''}
      ${s.retour ? `<p style="font-size: 14px; line-height: 1.5; padding: 12px 14px; border-radius: 14px; background: var(--rose-fond)"><b>Retour de Maya :</b> ${esc(s.retour)}</p>` : ''}
    </div>`; }).join('') : ''}
  </div>`, 'parcours');
  const form = document.getElementById('tproof');
  form.file.addEventListener('change', () => {
    const f = form.file.files[0]; if (!f) return;
    const prev = document.getElementById('preview');
    prev.src = URL.createObjectURL(f); prev.style.display = 'block';
    document.getElementById('pick-icon').style.display = 'none';
    document.getElementById('pick-label').textContent = 'Changer de capture';
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('proof-msg');
    const file = form.file.files[0];
    if (!file) { msg.innerHTML = '<div class="error" role="alert">Ajoute d\'abord ta capture.</div>'; return; }
    const btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Envoi en cours…';
    try {
      let blob;
      try { blob = await compress(file); } catch { throw new Error("Cette image n'a pas pu être lue. Essaie une capture d'écran en JPG ou PNG."); }
      const path = `${S.user.id}/theme-${t.id}-${Date.now()}.jpg`;
      const up = await sb.storage.from('preuves').upload(path, blob, { contentType: 'image/jpeg' });
      if (up.error) throw up.error;
      const ins = await sb.from('theme_preuves').insert({ theme_id: t.id, fichier: path, commentaire: form.comment.value.trim() }).select().single();
      if (ins.error) throw ins.error;
      S.tsubs.unshift(ins.data);
      toast('Participation envoyée à Maya !');
      renderTheme();
    } catch (err) {
      msg.innerHTML = `<div class="error" role="alert">${esc(err.message || "L'envoi n'a pas marché. Vérifie ta connexion et réessaie.")}</div>`;
      btn.disabled = false; btn.textContent = 'Envoyer ma participation';
    }
  });
}
async function compress(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement('canvas');
    c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.82));
  } finally { URL.revokeObjectURL(url); }
}
async function sendProof(num, form) {
  const msg = document.getElementById('proof-msg');
  const file = form.file.files[0];
  if (!file) { msg.innerHTML = '<div class="error" role="alert">Ajoute d\'abord ta capture.</div>'; return; }
  const definitions = {};
  const notions = defiByNum(num)?.notions || [];
  for (let i = 0; i < notions.length; i++) {
    const v = (form[`def-${i}`]?.value || '').trim();
    if (v.length < 3) { msg.innerHTML = `<div class="error" role="alert">Écris ta définition pour « ${esc(notions[i])} ».</div>`; return; }
    definitions[notions[i]] = v;
  }
  const btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Envoi en cours…';
  try {
    let blob;
    try { blob = await compress(file); } catch { throw new Error("Cette image n'a pas pu être lue. Essaie une capture d'écran en JPG ou PNG."); }
    const path = `${S.user.id}/defi-${num}-${Date.now()}.jpg`;
    const up = await sb.storage.from('preuves').upload(path, blob, { contentType: 'image/jpeg' });
    if (up.error) throw up.error;
    const ins = await sb.from('soumissions').insert({ defi_num: num, fichier: path, commentaire: form.comment.value.trim(), definitions }).select().single();
    if (ins.error) throw ins.error;
    S.subs.unshift(ins.data);
    toast('Preuve envoyée à Maya !');
    renderDefi(num);
  } catch (err) {
    msg.innerHTML = `<div class="error" role="alert">${esc(err.message || "L'envoi n'a pas marché. Vérifie ta connexion et réessaie.")}</div>`;
    btn.disabled = false; btn.textContent = 'Envoyer ma preuve';
  }
}

// ---------- Écran : classement ----------
function renderClassement() {
  const week = S.rankTab === 'semaine'; const month = S.rankTab === 'mois';
  const rank = ranking(week ? weekStart() : month ? monthStart() : null);
  const top = rank.filter((r) => r.pts > 0).slice(0, 3);
  const rest = rank.filter((r) => !top.includes(r));
  const best = members().map((p) => ({ p, n: weeklyDefis(p.id) })).sort((a, b) => b.n - a.n)[0];
  const podium = [top[1], top[0], top[2]];
  const heights = [92, 128, 72]; const places = [2, 1, 3];
  show(`
  <div class="page">
    <div class="a"><h1 style="font-size: 30px">Classement</h1><span class="small muted">${week ? `${weekLabel()} · remise à zéro chaque lundi` : month ? `Total du mois de ${monthLabel()} · remis à zéro le 1er du mois` : 'Tous les points depuis le début'}</span></div>
    <div class="a d1" role="tablist" style="display: grid; grid-template-columns: 1fr 1fr 1fr; padding: 5px; border-radius: 16px; background: var(--sable)">
      ${[['semaine', 'Semaine'], ['mois', 'Mois'], ['total', 'Depuis le début']].map(([k, l]) => `<button type="button" role="tab" aria-selected="${S.rankTab === k}" data-act="tab" data-tab="${k}" style="min-height: 44px; border: 0; border-radius: 12px; font-size: 14px; font-weight: 600; background: ${S.rankTab === k ? 'var(--nuit)' : 'transparent'}; color: ${S.rankTab === k ? 'var(--creme)' : 'var(--gris)'}">${l}</button>`).join('')}
    </div>
    ${themeBanner('a d2')}
    <div class="a d2" style="position: relative; height: 280px; border-radius: 28px; overflow: hidden">
      <img class="zoom" src="assets/celebration.jpg" alt="Une jeune femme célèbre sa victoire sous des confettis dorés" style="width: 100%; height: 100%; object-fit: cover; object-position: center 20%">
      <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(20,27,77,.9), rgba(20,27,77,0) 60%)"></div>
      <div style="position: absolute; left: 20px; right: 20px; bottom: 18px; color: var(--creme); display: flex; flex-direction: column; gap: 4px">
        ${top[0] ? `<span class="tag" style="color: var(--or)">${week ? 'Reine de la semaine' : month ? 'Reine du mois' : 'En tête depuis le début'}</span><span style="font-family: var(--titre); font-weight: 700; font-size: 26px; line-height: 1.1">${esc(top[0].p.prenom)}, <em style="font-weight: 500">${top[0].pts} points</em></span>`
          : `<span class="tag" style="color: var(--or)">La semaine commence</span><span style="font-family: var(--titre); font-weight: 700; font-size: 24px; line-height: 1.15">Le premier défi validé prend la couronne.</span>`}
      </div>
    </div>
    ${top.length ? `<div class="podium a d3">${podium.map((r, i) => r ? `
      <div>${places[i] === 1 ? ICON.crown : ''}
        <a href="#/membre/${r.p.id}" class="avatar" style="text-decoration: none; ${places[i] === 1 ? 'width: 68px; height: 68px; font-size: 22px; background: var(--nuit); color: var(--or)' : `width: 56px; height: 56px; border-color: ${places[i] === 2 ? '#C9CCD8' : '#D9A77E'}`}">${esc(initials(r.p.prenom))}</a>
        <span style="font-size: 13px; font-weight: 600">${esc(r.p.prenom)}${r.p.id === S.user.id ? ' · toi' : ''}</span>
        <div class="step ${places[i] === 1 ? 'shine' : ''}" style="height: ${heights[i]}px; ${places[i] === 1 ? '' : `background: ${places[i] === 2 ? '#E7E3EE' : '#F3E0D2'}`}"><b>${places[i]}</b><span style="font-size: 12px">${r.pts} pts</span></div>
      </div>` : '<div></div>').join('')}</div>` : ''}
    ${week && best && best.n > 0 ? `
    <a href="#/membre/${best.p.id}" class="card lift a d4" style="display: flex; gap: 14px; align-items: center; padding: 10px; text-decoration: none; color: inherit">
      <img src="assets/surprise.jpg" alt="" style="width: 88px; height: 88px; flex-shrink: 0; border-radius: 18px; object-fit: cover; object-position: center 20%">
      <div style="display: flex; flex-direction: column; gap: 4px"><span class="tag" style="color: var(--rose-texte)">Plus grande progression</span><span style="font-family: var(--titre); font-weight: 700; font-size: 18px">${esc(best.p.prenom)}</span><span class="small muted">${best.n} défi${best.n > 1 ? 's' : ''} validé${best.n > 1 ? 's' : ''} cette semaine</span></div>
    </a>` : ''}
    ${rest.length ? `<div style="display: flex; flex-direction: column; gap: 12px"><h2 style="font-size: 20px">Elles avancent aussi</h2>
      <div class="chips">${rest.map((r) => `<a class="chip" href="#/membre/${r.p.id}">${esc(r.p.prenom)}</a>`).join('')}</div>
      <span class="small muted">Seul le top 3 est classé. Chaque action compte pour la suite.</span></div>` : ''}
    <div class="dark" style="padding: 20px; display: flex; flex-direction: column; gap: 12px"><h2 style="font-size: 20px">Comment gagner des points</h2>
      ${[['Défi validé', '+100'], ['Thème de la semaine réussi', '+150'], ['Action partagée dans le groupe', '+30'], ['Présence au rendez-vous', '+20']].map(([l, p]) => `<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 14px"><span style="color: #E4E1F0">${l}</span><span class="pill" style="background: var(--or); color: var(--nuit)">${p}</span></div>`).join('')}
    </div>
  </div>`, 'classement');
}

// ---------- Écrans : membres ----------
function renderMembres() {
  const list = members().sort((a, b) => a.prenom.localeCompare(b.prenom));
  const total = S.defis.length;
  show(`
  <div class="page">
    <div class="a"><h1 style="font-size: 30px">Les membres</h1><span class="small muted">Regarde où en sont les autres pour t'inspirer.</span></div>
    ${list.length ? list.map((p, i) => {
      const n = validatedNums(p.id).size;
      return `<a href="#/membre/${p.id}" class="card lift a d${Math.min(i + 1, 4)}" style="display: flex; gap: 14px; align-items: center; padding: 14px 16px; text-decoration: none; color: inherit">
        <div class="avatar">${esc(initials(p.prenom))}</div>
        <div style="display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 0">
          <span style="font-weight: 600">${esc(p.prenom)}${p.id === S.user.id ? ' · toi' : ''}</span>
          <span class="small muted" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${esc(p.activite || sectionOf(p.id))}</span>
          <div class="bar light"><div style="width: ${total ? Math.round((n / total) * 100) : 0}%; background: var(--nuit)"></div></div>
        </div>
        <span class="small muted">${n}/${total}</span>
      </a>`;
    }).join('') : '<p class="muted">Aucun membre pour l\'instant.</p>'}
  </div>`, 'membres');
}
function renderMembre(id) {
  const p = profileById(id);
  if (!p) return go('#/membres');
  const isMe = p.id === S.user.id; const total = S.defis.length; const n = validatedNums(p.id).size;
  const weekRank = ranking(weekStart()).filter((r) => r.pts > 0).findIndex((r) => r.p.id === p.id);
  const badges = [
    [n >= 1, 'Premier défi validé', 'var(--or)'], [n >= 4, 'Les bases terminées', 'var(--rose-pale)'],
    [n >= 8, 'Community manager', '#E7E3EE'], [n >= 12, 'Première vente', 'var(--or)'],
    [weekRank > -1 && weekRank < 3, 'Top 3 de la semaine', 'var(--rose-pale)'],
  ].filter((b) => b[0]);
  const lastDone = validatedSubs(p.id).sort((a, b) => new Date(b.validated_at || b.created_at) - new Date(a.validated_at || a.created_at)).slice(0, 3);
  show(`
  <div class="page">
    <div class="dark a" style="padding: 26px 22px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center">
      <div class="avatar" style="width: 84px; height: 84px; font-size: 28px">${esc(initials(p.prenom))}</div>
      <h1 style="font-size: 30px">${esc(p.prenom)}</h1>
      ${p.activite ? `<span style="font-size: 15px; color: #E4E1F0">${esc(p.activite)}</span>` : ''}
      <div style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: center">
        <span class="pill" style="background: var(--rose-pale); color: var(--nuit)">${esc(sectionOf(p.id))}</span>
        ${weekRank > -1 && weekRank < 3 ? `<span class="pill shine">${weekRank === 0 ? '1re' : `${weekRank + 1}e`} cette semaine</span>` : ''}
      </div>
    </div>
    <div class="card a d1" style="padding: 20px; display: flex; flex-direction: column; gap: 12px">
      <div style="display: flex; justify-content: space-between; font-size: 14px"><span style="font-weight: 600">Progression</span><span class="muted">${n} défi${n > 1 ? 's' : ''} sur ${total}</span></div>
      <div class="bar light"><div class="bar-in" style="width: ${total ? Math.round((n / total) * 100) : 0}%; background: var(--nuit)"></div></div>
    </div>
    ${badges.length ? `<div class="a d2" style="display: flex; flex-direction: column; gap: 12px"><h2 style="font-size: 20px">Badges</h2>
      <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">${badges.map((b) => `<div class="card" style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px 8px; border-radius: 20px; text-align: center"><span style="width: 46px; height: 46px; border-radius: 999px; background: ${b[2]}; display: flex; align-items: center; justify-content: center">${ICON.medal}</span><span style="font-size: 12px; font-weight: 600; line-height: 1.3">${b[1]}</span></div>`).join('')}</div></div>` : ''}
    ${lastDone.length ? `<div class="a d3" style="display: flex; flex-direction: column; gap: 10px"><h2 style="font-size: 20px">${isMe ? 'Mes' : 'Ses'} derniers défis</h2>
      ${lastDone.map((s) => `<div class="card" style="display: flex; gap: 12px; align-items: center; padding: 14px 16px; border-radius: 18px"><span class="dot done">${ICON.check}</span><span style="font-size: 14px; font-weight: 600; flex: 1">${esc(defiByNum(s.defi_num)?.titre || '')}</span><span class="small muted">${ago(s.validated_at || s.created_at)}</span></div>`).join('')}</div>` : ''}
    ${isMe ? `
    <form id="me" class="card a d4" style="padding: 20px; display: flex; flex-direction: column; gap: 14px">
      <h2 style="font-size: 20px">Mon profil</h2>
      <div class="field"><label for="prenom">Prénom</label><input id="prenom" name="prenom" maxlength="40" value="${esc(p.prenom)}" required></div>
      <div class="field"><label for="activite">Mon activité, en une phrase</label><input id="activite" name="activite" maxlength="90" value="${esc(p.activite)}" placeholder="ex. Bijoux faits main, vendus sur WhatsApp"></div>
      <button class="btn" type="submit">Enregistrer</button>
      <a class="btn btn-ghost" href="#/historique">Voir mon historique</a>
      <button class="btn btn-ghost" type="button" data-act="logout">Se déconnecter</button>
    </form>` : `${S.me.is_admin ? `<a class="btn" href="#/historique/${p.id}">Voir son historique (visible par toi seule)</a>` : ''}
    <div style="display: flex; gap: 12px; align-items: center; padding: 14px 16px; border-radius: 18px; background: var(--rose-fond)"><span class="small" style="color: #4A3E52">Tu peux voir le parcours de ${esc(p.prenom)} pour t'inspirer. Seule elle peut le modifier.</span></div>`}
  </div>`, 'membres');
  const f = document.getElementById('me');
  if (f) f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const prenom = f.prenom.value.trim(); if (!prenom) return;
    const { error } = await sb.from('profiles').update({ prenom, activite: f.activite.value.trim() }).eq('id', S.user.id);
    if (error) return toast("L'enregistrement n'a pas marché.");
    Object.assign(S.me, { prenom, activite: f.activite.value.trim() });
    toast('Profil enregistré'); renderMembre(S.user.id);
  });
}

// ---------- Écran : espace Maya ----------
function renderMaya() {
  if (!S.me.is_admin) return go('#/parcours');
  const pending = S.subs.filter((s) => s.statut === 'en_attente').sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  const tpending = S.tsubs.filter((s) => s.statut === 'en_attente').sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  show(`
  <div class="page">
    <div class="a"><h1 style="font-size: 30px">Espace Maya</h1><span class="small muted">Valide les preuves et donne les points bonus.</span></div>
    <div class="card" style="padding: 18px; display: flex; flex-direction: column; gap: 12px">
      <h2 style="font-size: 20px">Thème de la semaine</h2>
      ${S.theme ? `${themeBanner('', false)}<button type="button" class="btn btn-ghost" data-act="deltheme" data-id="${S.theme.id}">Retirer ce thème</button>` : '<p class="small muted">Aucun thème en cours. Quand tu en publies un, chaque fille peut y participer avec une capture. Tu valides ici, et elle gagne +150 points (une fois par thème).</p>'}
      <form id="themeform" style="display: flex; flex-direction: column; gap: 12px">
        <div class="field"><label for="th-titre">${S.theme ? 'Nouveau thème (remplace l\'actuel)' : 'Le thème'}</label><input id="th-titre" name="titre" maxlength="120" required placeholder="ex. Des photos soignées, à la lumière du jour"></div>
        <div class="field"><label for="th-desc">Précisions (facultatif)</label><textarea id="th-desc" name="description" maxlength="600" placeholder="Ce que tu attends exactement…"></textarea></div>
        <div class="field"><label for="th-fin">Jusqu'au</label><input id="th-fin" name="fin" type="date" required value="${(() => { const x = new Date(); x.setUTCDate(x.getUTCDate() + ((7 - x.getUTCDay()) % 7)); return x.toISOString().slice(0, 10); })()}"></div>
        <button class="btn" type="submit">Publier le thème</button>
      </form>
    </div>
    <h2 style="font-size: 22px">Participations au thème${tpending.length ? ` (${tpending.length})` : ''}</h2>
    ${tpending.length ? tpending.map((s) => {
      const p = profileById(s.user_id); const t = themeById(s.theme_id); const already = themeDone(s.user_id, s.theme_id);
      return `<div class="card a" style="padding: 18px; display: flex; flex-direction: column; gap: 12px">
        <div style="display: flex; gap: 12px; align-items: center"><div class="avatar">${esc(initials(p?.prenom))}</div>
          <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 600">${esc(p?.prenom || 'Membre')}</span><span class="small muted">Thème « ${esc(t?.titre || '')} » · ${ago(s.created_at)}</span></div></div>
        <img class="proof-img" data-path="${esc(s.fichier)}" alt="Participation au thème envoyée par ${esc(p?.prenom || 'une membre')}">
        ${s.commentaire ? `<p style="font-size: 14px; line-height: 1.5; padding: 12px 14px; border-radius: 14px; background: var(--sable)">« ${esc(s.commentaire)} »</p>` : ''}
        ${already ? `<p class="small" style="color: #7E2C42; font-weight: 600">Elle a déjà gagné les ${POINTS_THEME} points pour ce thème : cette preuve n'en rapporte pas d'autres.</p>` : ''}
        <div class="field"><label for="tr-${s.id}">Ton retour (obligatoire si c'est à refaire)</label><textarea id="tr-${s.id}" maxlength="600" placeholder="Ce qui est bien, ce qu'elle peut améliorer…"></textarea></div>
        <div class="row"><button class="btn btn-small" data-act="tvalider" data-id="${s.id}">Valider${already ? '' : ` · +${POINTS_THEME}`}</button><button class="btn btn-small btn-rose" data-act="trefaire" data-id="${s.id}">À refaire</button></div>
      </div>`;
    }).join('') : '<div class="ok">Aucune participation au thème en attente.</div>'}
    <h2 style="font-size: 22px">Preuves des défis à vérifier${pending.length ? ` (${pending.length})` : ''}</h2>
    ${pending.length ? pending.map((s) => {
      const p = profileById(s.user_id); const d = defiByNum(s.defi_num);
      return `<div class="card a" style="padding: 18px; display: flex; flex-direction: column; gap: 12px" data-sub="${s.id}">
        <div style="display: flex; gap: 12px; align-items: center"><div class="avatar">${esc(initials(p?.prenom))}</div>
          <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 600">${esc(p?.prenom || 'Membre')}</span><span class="small muted">Défi ${s.defi_num} · ${esc(d?.titre || '')} · ${ago(s.created_at)}</span></div></div>
        <p class="small muted">Attendu : ${esc(d?.preuve || '')}</p>
        ${defsHtml(s.definitions, 'Ses définitions')}
        <img class="proof-img" data-path="${esc(s.fichier)}" alt="Preuve envoyée par ${esc(p?.prenom || 'une membre')}">
        ${s.commentaire ? `<p style="font-size: 14px; line-height: 1.5; padding: 12px 14px; border-radius: 14px; background: var(--sable)">« ${esc(s.commentaire)} »</p>` : ''}
        <div class="field"><label for="r-${s.id}">Ton retour (obligatoire si c'est à refaire)</label><textarea id="r-${s.id}" maxlength="600" placeholder="Ce qui est bien, ce qu'elle peut améliorer…"></textarea></div>
        <div class="row"><button class="btn btn-small" data-act="valider" data-id="${s.id}">Valider · +100</button><button class="btn btn-small btn-rose" data-act="refaire" data-id="${s.id}">À refaire</button></div>
      </div>`;
    }).join('') : '<div class="ok">Aucune preuve en attente. Tout est à jour.</div>'}
    <h2 style="font-size: 22px; margin-top: 8px">Points bonus</h2>
    ${members().sort((a, b) => a.prenom.localeCompare(b.prenom)).map((p) => `
      <div class="card" style="padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">
        <div style="display: flex; justify-content: space-between; align-items: center"><span style="font-weight: 600">${esc(p.prenom)}</span><span class="small muted">${points(p.id, weekStart())} pts cette semaine</span></div>
        <div class="row"><button class="btn btn-ghost" data-act="bonus" data-id="${p.id}" data-pts="30" data-raison="Action partagée dans le groupe">+30 Partage</button><button class="btn btn-ghost" data-act="bonus" data-id="${p.id}" data-pts="20" data-raison="Présence au rendez-vous">+20 Présence</button></div>
      </div>`).join('') || '<p class="muted">Ajoute d\'abord des membres.</p>'}
    <div class="card" style="padding: 18px; display: flex; flex-direction: column; gap: 8px">
      <h2 style="font-size: 20px">Ajouter une fille</h2>
      <p class="small muted">Envoie-lui l'adresse du site et le code d'invitation dans le groupe WhatsApp. Elle clique sur « Première fois ? Crée ton compte » et apparaît ici toute seule.</p>
    </div>
  </div>`, 'maya');
  const tf = document.getElementById('themeform');
  tf.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titre = tf.titre.value.trim(); if (!titre) return;
    const btn = tf.querySelector('button[type=submit]'); btn.disabled = true;
    const { data, error } = await sb.from('themes').insert({ titre, description: tf.description.value.trim(), fin: tf.fin.value }).select().single();
    if (error) { btn.disabled = false; return toast("Le thème n'a pas été publié : " + error.message); }
    S.theme = data; S.themesAll.unshift(data); toast('Thème publié !'); renderMaya();
  });
}
async function decide(id, ok) {
  const retour = (document.getElementById(`r-${id}`)?.value || '').trim();
  if (!ok && !retour) return toast('Écris ton retour pour qu\'elle sache quoi refaire.');
  const themeOk = false;
  const patch = ok ? { statut: 'validee', validated_at: new Date().toISOString(), retour, theme_ok: themeOk } : { statut: 'a_refaire', retour };
  const { error } = await sb.from('soumissions').update(patch).eq('id', id);
  if (error) return toast("Ça n'a pas marché : " + error.message);
  const sub = S.subs.find((s) => s.id === id);
  Object.assign(sub, patch);
  if (ok) S.prog.push({ user_id: sub.user_id, defi_num: sub.defi_num, validated_at: patch.validated_at, theme_ok: themeOk });
  toast(ok ? `Défi validé, +${POINTS_DEFI + (themeOk ? POINTS_THEME : 0)} points !` : 'Renvoyé avec ton retour.');
  renderMaya();
}
async function decideTheme(id, ok) {
  const retour = (document.getElementById(`tr-${id}`)?.value || '').trim();
  if (!ok && !retour) return toast('Écris ton retour pour qu\'elle sache quoi refaire.');
  const sub = S.tsubs.find((s) => s.id === id);
  const first = ok && !themeDone(sub.user_id, sub.theme_id);
  const patch = ok ? { statut: 'validee', validated_at: new Date().toISOString(), retour } : { statut: 'a_refaire', retour };
  const { error } = await sb.from('theme_preuves').update(patch).eq('id', id);
  if (error) return toast("Ça n'a pas marché : " + error.message);
  Object.assign(sub, patch);
  if (first) S.treus.push({ user_id: sub.user_id, theme_id: sub.theme_id, validated_at: patch.validated_at });
  toast(ok ? (first ? `Thème validé, +${POINTS_THEME} points !` : 'Validé (points déjà gagnés pour ce thème).') : 'Renvoyé avec ton retour.');
  renderMaya();
}
async function giveBonus(uid, pts, raison) {
  const { data, error } = await sb.from('bonus').insert({ user_id: uid, points: pts, raison }).select().single();
  if (error) return toast("Ça n'a pas marché : " + error.message);
  S.bonus.push(data); toast(`+${pts} points donnés`); renderMaya();
}

// ---------- Écran : historique (privé : la fille et Maya) ----------
function themeHistory(uid, isMe, fmt, badge) {
  const list = S.tsubs.filter((s) => s.user_id === uid).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  if (!list.length) return '';
  return `<h2 style="font-size: 20px; margin-top: 6px">Participations aux thèmes</h2>` + list.map((s) => {
    const t = themeById(s.theme_id); const [label, bg, fg] = badge[s.statut] || badge.en_attente;
    return `<div class="card" style="padding: 18px; display: flex; flex-direction: column; gap: 10px">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px">
        <div style="display: flex; flex-direction: column; gap: 2px"><span class="small" style="font-weight: 600; color: var(--rose-texte)">Thème de la semaine</span><span style="font-family: var(--titre); font-weight: 700; font-size: 18px">${esc(t?.titre || 'Thème')}</span><span class="small muted">Envoyé le ${fmt(s.created_at)}</span></div>
        <span class="pill" style="background: ${bg}; color: ${fg}; flex-shrink: 0">${label}</span>
      </div>
      <img data-path="${esc(s.fichier)}" alt="Capture envoyée pour le thème" style="max-height: 260px; width: 100%; object-fit: contain; background: var(--sable); border-radius: 14px">
      ${s.commentaire ? `<p style="font-size: 14px; line-height: 1.5; padding: 12px 14px; border-radius: 14px; background: var(--sable)"><b>${isMe ? 'Ton mot' : 'Son mot'} :</b> ${esc(s.commentaire)}</p>` : ''}
      ${s.retour ? `<p style="font-size: 14px; line-height: 1.5; padding: 12px 14px; border-radius: 14px; background: var(--rose-fond)"><b>Retour de Maya :</b> ${esc(s.retour)}</p>` : ''}
    </div>`;
  }).join('');
}
function renderHistorique(uid) {
  if (uid !== S.user.id && !S.me.is_admin) return go('#/historique');
  const p = profileById(uid);
  if (!p) return go('#/parcours');
  const isMe = uid === S.user.id;
  const list = S.subs.filter((s) => s.user_id === uid).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  const nOk = list.filter((s) => s.statut === 'validee').length;
  const nRedo = list.filter((s) => s.statut === 'a_refaire').length;
  const fmt = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const badge = { validee: ['Validé', 'var(--nuit)', 'var(--creme)'], a_refaire: ['À refaire', 'var(--rose-pale)', '#7E2C42'], en_attente: ['En attente', 'var(--sable)', 'var(--nuit)'] };
  show(`
  <div class="page">
    <div class="a"><a href="${isMe ? '#/parcours' : `#/membre/${uid}`}" class="small" style="font-weight: 600; text-decoration: none">← Retour</a>
      <h1 style="font-size: 30px; margin-top: 8px">${isMe ? 'Mon historique' : `Historique de ${esc(p.prenom)}`}</h1>
      <span class="small muted">${isMe ? 'Visible seulement par toi et Maya.' : `Visible seulement par ${esc(p.prenom)} et toi.`}</span></div>
    <div class="dark a d1" style="padding: 18px 20px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; text-align: center">
      <div><b style="font-family: var(--titre); font-size: 26px">${list.length}</b><div class="small" style="color: #C9C6DD">preuve${list.length > 1 ? 's' : ''} envoyée${list.length > 1 ? 's' : ''}</div></div>
      <div><b style="font-family: var(--titre); font-size: 26px; color: var(--or)">${nOk}</b><div class="small" style="color: #C9C6DD">validée${nOk > 1 ? 's' : ''}</div></div>
      <div><b style="font-family: var(--titre); font-size: 26px; color: var(--rose)">${nRedo}</b><div class="small" style="color: #C9C6DD">à refaire</div></div>
    </div>
    ${list.length ? `<p class="small muted">${isMe ? 'Ton' : 'Son'} premier pas : le ${fmt(list[0].created_at)}. Chaque erreur fait partie du chemin.</p>` : ''}
    ${list.length ? list.map((s, i) => {
      const d = defiByNum(s.defi_num); const [label, bg, fg] = badge[s.statut] || badge.en_attente;
      return `<div class="card a d${Math.min(i + 1, 4)}" style="padding: 18px; display: flex; flex-direction: column; gap: 10px">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px">
          <div style="display: flex; flex-direction: column; gap: 2px"><span class="small" style="font-weight: 600; color: var(--rose-texte)">Défi ${s.defi_num} · ${esc(d?.section || '')}</span><span style="font-family: var(--titre); font-weight: 700; font-size: 18px">${esc(d?.titre || '')}</span><span class="small muted">Envoyé le ${fmt(s.created_at)}</span></div>
          <span class="pill" style="background: ${bg}; color: ${fg}; flex-shrink: 0">${label}</span>
        </div>
        <img data-path="${esc(s.fichier)}" alt="Capture envoyée pour le défi ${s.defi_num}" style="max-height: 260px; width: 100%; object-fit: contain; background: var(--sable); border-radius: 14px">
        ${s.commentaire ? `<p style="font-size: 14px; line-height: 1.5; padding: 12px 14px; border-radius: 14px; background: var(--sable)"><b>${isMe ? 'Ton mot' : 'Son mot'} :</b> ${esc(s.commentaire)}</p>` : ''}
        ${defsHtml(s.definitions, isMe ? 'Tes définitions' : 'Ses définitions')}
        ${s.theme_ok ? `<span class="pill" style="align-self: flex-start; background: var(--rose-pale); color: #7E2C42">Thème de la semaine respecté · +${POINTS_THEME}</span>` : ''}
        ${s.retour ? `<p style="font-size: 14px; line-height: 1.5; padding: 12px 14px; border-radius: 14px; background: var(--rose-fond)"><b>Retour de Maya :</b> ${esc(s.retour)}</p>` : ''}
      </div>`;
    }).join('') + themeHistory(uid, isMe, fmt, badge) : `${themeHistory(uid, isMe, fmt, badge)}<div class="card" style="padding: 22px; text-align: center"><p class="muted">Pas encore de preuve envoyée. ${isMe ? 'Ton premier défi t\'attend !' : ''}</p>${isMe ? '<a class="btn" href="#/parcours" style="margin-top: 14px">Aller à mon parcours</a>' : ''}</div>`}
  </div>`, isMe ? 'parcours' : 'membres');
}

// ---------- Écran : messages du groupe ----------
async function loadMessages() {
  const { data, error } = await sb.from('messages').select('*').order('created_at', { ascending: false }).limit(200);
  if (error) throw error;
  S.messages = data.reverse();
}
function messageList() {
  if (!S.messages.length) return '<p class="muted" style="text-align: center; padding: 30px 0">Aucun message pour l\'instant. Lance la discussion !</p>';
  return S.messages.map((m) => {
    const p = profileById(m.user_id); const mine = m.user_id === S.user.id; const isMaya = p?.is_admin;
    const when = new Date(m.created_at).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
    return `<div style="display: flex; gap: 10px; align-items: flex-end; ${mine ? 'flex-direction: row-reverse' : ''}">
      <div class="avatar" style="width: 34px; height: 34px; font-size: 13px; ${isMaya ? 'background: var(--nuit); color: var(--or)' : ''}">${esc(initials(p?.prenom))}</div>
      <div style="max-width: 78%; display: flex; flex-direction: column; gap: 4px; ${mine ? 'align-items: flex-end' : ''}">
        <span class="small muted">${esc(p?.prenom || 'Membre')}${isMaya ? ' · <b style="color: var(--rose-texte)">Mentor</b>' : ''} · ${when}</span>
        <div style="padding: 12px 14px; border-radius: 18px; ${mine ? 'border-bottom-right-radius: 6px; background: var(--nuit); color: var(--creme)' : `border-bottom-left-radius: 6px; background: ${isMaya ? 'var(--rose-fond)' : '#fff'}; border: 1px solid var(--bord)`}; font-size: 15px; line-height: 1.5; white-space: pre-wrap; word-break: break-word">${esc(m.contenu)}</div>
        ${mine || S.me.is_admin ? `<button type="button" data-act="delmsg" data-id="${m.id}" style="border: 0; background: none; color: var(--gris); font-size: 12px; min-height: 28px; padding: 0 4px">Supprimer</button>` : ''}
      </div>
    </div>`;
  }).join('');
}
function scrollMessages() { const box = document.getElementById('msgs'); if (box) box.scrollIntoView({ block: 'end' }); }
async function renderMessages() {
  show(`
  <div class="page" style="gap: 16px">
    <div class="a"><h1 style="font-size: 30px">Messages</h1><span class="small muted">Pose tes questions, partage tes victoires. Tout le groupe peut lire.</span></div>
    <div id="msgs" style="display: flex; flex-direction: column; gap: 14px"><div class="spinner" style="margin: 30px auto"></div></div>
    <form id="msgform" class="card" style="position: sticky; bottom: 96px; padding: 10px; display: flex; gap: 8px; align-items: flex-end; box-shadow: 0 8px 24px rgba(20,27,77,.1)">
      <label for="msg" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Ton message</label>
      <textarea id="msg" name="msg" maxlength="1000" rows="1" placeholder="Écris ton message…" style="flex: 1; min-height: 48px; max-height: 140px; resize: none; border: 0; padding: 12px; line-height: 1.4; background: transparent"></textarea>
      <button class="btn" type="submit" style="width: auto; min-height: 48px; padding: 0 16px" aria-label="Envoyer">${ICON.arrow}</button>
    </form>
  </div>`, 'messages');
  const form = document.getElementById('msgform');
  form.msg.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && window.innerWidth > 700) { e.preventDefault(); form.requestSubmit(); } });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const contenu = form.msg.value.trim(); if (!contenu) return;
    const btn = form.querySelector('button'); btn.disabled = true;
    const { data, error } = await sb.from('messages').insert({ contenu }).select().single();
    btn.disabled = false;
    if (error) return toast("Le message n'est pas parti. Réessaie.");
    form.msg.value = ''; S.messages.push(data);
    document.getElementById('msgs').innerHTML = messageList(); scrollMessages();
  });
  try { await loadMessages(); } catch { document.getElementById('msgs').innerHTML = '<div class="error">Impossible de charger les messages.</div>'; return; }
  const box = document.getElementById('msgs'); if (!box) return;
  box.innerHTML = messageList(); scrollMessages();
  if (msgTimer) clearInterval(msgTimer);
  msgTimer = setInterval(async () => {
    if (!document.getElementById('msgs')) { clearInterval(msgTimer); msgTimer = null; return; }
    const before = S.messages.length ? S.messages[S.messages.length - 1].id : null;
    try { await loadMessages(); } catch { return; }
    const after = S.messages.length ? S.messages[S.messages.length - 1].id : null;
    if (before !== after) { document.getElementById('msgs').innerHTML = messageList(); scrollMessages(); }
  }, 15000);
}
async function deleteMessage(id) {
  const { error } = await sb.from('messages').delete().eq('id', id);
  if (error) return toast("Impossible de supprimer ce message.");
  S.messages = S.messages.filter((m) => m.id !== id);
  document.getElementById('msgs').innerHTML = messageList();
}

// ---------- Navigation ----------
function go(hash) { if (location.hash !== hash) location.hash = hash; else route(); }
function route() {
  if (!S.user) return renderLogin();
  if (!S.loaded) return;
  if (!S.me) return show('<div class="page"><div class="error">Ton profil est introuvable. Écris à Maya.</div><button class="btn btn-ghost" data-act="logout">Se déconnecter</button></div>');
  const [, page, arg] = (location.hash || '#/parcours').split('/');
  if (page === 'defi') return renderDefi(Number(arg));
  if (page === 'classement') return renderClassement();
  if (page === 'theme') return renderTheme();
  if (page === 'membres') return renderMembres();
  if (page === 'membre') return renderMembre(arg);
  if (page === 'moi') return renderMembre(S.user.id);
  if (page === 'maya') return renderMaya();
  if (page === 'messages') return renderMessages();
  if (page === 'historique') return renderHistorique(arg || S.user.id);
  return renderParcours();
}
app.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act;
  if (act === 'copy') {
    const text = document.getElementById('prompt').textContent;
    try { await navigator.clipboard.writeText(text); el.textContent = 'Copié'; } catch { el.textContent = 'Sélectionne le texte pour le copier'; }
  } else if (act === 'tab') { S.rankTab = el.dataset.tab; renderClassement(); }
  else if (act === 'logout') { await sb.auth.signOut(); }
  else if (act === 'signup') { renderSignup(); }
  else if (act === 'deltheme') {
    el.disabled = true;
    const { error } = await sb.from('themes').delete().eq('id', el.dataset.id);
    if (error) { el.disabled = false; return toast('Impossible de retirer le thème.'); }
    S.theme = null; toast('Thème retiré'); renderMaya();
  }
  else if (act === 'delmsg') { el.disabled = true; await deleteMessage(el.dataset.id); }
  else if (act === 'login') { e.preventDefault(); renderLogin(); }
  else if (act === 'tvalider' || act === 'trefaire') { el.disabled = true; await decideTheme(el.dataset.id, act === 'tvalider'); }
  else if (act === 'valider' || act === 'refaire') { el.disabled = true; await decide(el.dataset.id, act === 'valider'); }
  else if (act === 'bonus') { el.disabled = true; await giveBonus(el.dataset.id, Number(el.dataset.pts), el.dataset.raison); }
});
window.addEventListener('hashchange', route);

async function start(session) {
  S.user = session?.user || null; S.loaded = false;
  if (!S.user) return renderLogin();
  app.innerHTML = '<div class="spinner" role="status" aria-label="Chargement"></div>';
  try { await loadAll(); route(); }
  catch (err) { show(`<div class="page"><div class="error" role="alert">Impossible de charger les données : ${esc(err.message)}</div><button class="btn" onclick="location.reload()">Réessayer</button></div>`); }
}
let lastUserId;
sb.auth.onAuthStateChange((event, session) => {
  const id = session?.user?.id || null;
  if (id === lastUserId && event !== 'SIGNED_OUT') return; // rafraîchissement du jeton : rien à refaire
  lastUserId = id;
  setTimeout(() => start(session), 0);
});
