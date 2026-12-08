(function () {
  'use strict';
  const D = window.BB_DATA;
  const SKEY = 'bb-state-v1', NKEY = 'bb-notes-v1', PKEY = 'bb-prefs-v1';

  /* ================= State ================= */
  function seedState() {
    const proposals = {};
    D.proposals.forEach(p => { proposals[p.id] = JSON.parse(JSON.stringify(p)); });
    const lessons = {};
    D.modules.forEach(m => { lessons[m.id] = m.progress; });
    return { onboarded: false, advisor: 'julia', sent: { julia: {}, marco: {} }, proposals, lessons, variant: {} };
  }
  function load(key, fallback) { try { const v = JSON.parse(localStorage.getItem(key)); return v || fallback(); } catch (e) { return fallback(); } }
  let S = load(SKEY, seedState);
  let notesOverride = load(NKEY, () => ({}));
  let prefs = load(PKEY, () => ({ fab: true, panelEdit: false }));
  const save = () => { try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) {} };
  const saveNotes = () => { try { localStorage.setItem(NKEY, JSON.stringify(notesOverride)); } catch (e) {} };
  const savePrefs = () => { try { localStorage.setItem(PKEY, JSON.stringify(prefs)); } catch (e) {} };

  // Session-only UI state
  const ui = { typed: {}, edits: {}, channel: {}, editing: false, builder: null, clientQuery: '', tripsOpen: {}, quiz: {}, feedFilter: 'All', notesEdit: false, stack: [] };

  /* ================= Helpers ================= */
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const kfmt = n => n >= 1e6 ? '$' + (n / 1e6).toFixed(2).replace(/0$/, '') + 'M' : '$' + Math.round(n / 1000) + 'K';
  const adv = () => D.advisors[S.advisor];
  const client = id => D.clients.find(c => c.id === id);
  const moment = id => D.moments.find(m => m.clientId === id);
  const item = id => D.library.find(i => i.id === id);
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const today = new Date(D.DEMO_DATE + 'T12:00:00');
  function daysUntil(md) {
    const [m, d] = md.split('-').map(Number);
    let t = new Date(today.getFullYear(), m - 1, d, 12);
    if (t < today) t = new Date(today.getFullYear() + 1, m - 1, d, 12);
    return Math.round((t - today) / 864e5);
  }
  const mdLabel = md => { const [m, d] = md.split('-').map(Number); return MONTHS[m - 1] + ' ' + d; };
  const bg = o => o.image ? `background-image:url('${o.image}')` : `background:${o.grad}`;

  const I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9A938A" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
    gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',
    tabs: {
      today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
      clients: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.4 3.3-5.5 6.5-5.5s5.9 2.1 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18.5 14.8c1.6.8 2.7 2.6 3 5.2"/></svg>',
      proposals: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
      learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 012-2h13v16H6.5A2.5 2.5 0 004 21.5"/><path d="M4 19.5A2.5 2.5 0 016.5 17H19"/></svg>',
      feed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9h10M7 13h10M7 17h6"/></svg>'
    }
  };
  const TABS = [['today', 'Today'], ['clients', 'Clients'], ['proposals', 'Proposals'], ['learn', 'Learn'], ['feed', 'Feed']];
  const REGION_HERO = {
    japan: 'linear-gradient(180deg, #F0C9D3 0%, #C98DA0 45%, #6E4554 100%)',
    italy: 'linear-gradient(180deg, #F2DDB7 0%, #C9A06A 45%, #6E5230 100%)',
    costarica: 'linear-gradient(180deg, #CFE0B5 0%, #86A666 45%, #3F5A2C 100%)',
    aspen: 'linear-gradient(180deg, #E1E8EF 0%, #9AABBE 45%, #4B5A6B 100%)',
    polynesia: 'linear-gradient(180deg, #C7EAF0 0%, #62AFC2 45%, #22586A 100%)',
    tanzania: 'linear-gradient(180deg, #F2D7A6 0%, #C99556 45%, #6B4523 100%)',
    mexico: 'linear-gradient(180deg, #C8E7E0 0%, #6FA89E 45%, #2F5E57 100%)',
    other: 'linear-gradient(180deg, #E6DACB 0%, #B49C80 45%, #5E4C3A 100%)'
  };

  // Destination photos (Unsplash License). If a file is missing, the gradient shows instead.
  const PHOTOS = { kyoto: 'images/kyoto.jpg', florence: 'images/florence.jpg', puglia: 'images/puglia.jpg', costarica: 'images/costa-rica.jpg', aspen: 'images/aspen.jpg', borabora: 'images/bora-bora.jpg', serengeti: 'images/serengeti.jpg' };
  const REGION_PHOTO = { japan: 'kyoto', italy: 'florence', costarica: 'costarica', aspen: 'aspen', polynesia: 'borabora', tanzania: 'serengeti' };
  function heroBg(trip) {
    const g = REGION_HERO[trip.region] || REGION_HERO.other;
    const ph = PHOTOS[trip.photo || REGION_PHOTO[trip.region]];
    return ph ? `url('${ph}') center / cover no-repeat, ${g}` : g;
  }
  const SOC_ICON = {
    Instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor"/><text x="12" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="Arial">in</text></svg>',
    Facebook: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><text x="12.5" y="17.5" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" font-family="Arial">f</text></svg>',
    TikTok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M14 3v11.5a3.5 3.5 0 11-3.5-3.5"/><path d="M14 3c.5 2.6 2.3 4.4 5 4.6"/></svg>'
  };

  /* ================= Domain ================= */
  function tripFor(clientId, p) {
    if (p && p.custom) { const seed = D.proposals.find(x => x.id === p.id); return Object.assign({ region: 'other', travelers: 2 }, p.custom, seed && seed.custom); }
    const m = moment(clientId);
    if (m) return m.trip;
    const c = client(clientId);
    const region = c.tags.includes('japan') ? 'japan' : c.tags.includes('italy') ? 'italy' : c.tags.includes('ski') ? 'aspen' : 'other';
    return { name: c.last + ' trip', region, dates: 'Dates to confirm', datesLong: 'Dates to be confirmed', travelers: 2, travelerLabel: '2 travelers · ' + c.name, for: c.name.replace(/^The /, 'the '), title: 'A trip for ' + c.first, matched: c.prefs.slice(0, 3).join(', ').toLowerCase() };
  }
  function lineCost(it, travelers) {
    if (it.unit === 'night') return it.price * (it.nights || 1);
    if (it.unit === 'guest') return it.price * travelers;
    return it.price;
  }
  function totalFor(items, travelers) { return items.reduce((s, id) => s + lineCost(item(id), travelers), 0); }
  function propItems(p) { return p.items.filter(item); }
  function itinerary(items) {
    const its = items.map(item).filter(Boolean);
    const order = { Air: 0, Hotels: 1, Experiences: 2, Dining: 3 };
    let day = 1; const rows = [];
    its.filter(i => i.cat === 'Hotels').forEach(h => {
      const s = day, e = day + (h.nights || 1) - 1; day = e + 1;
      const city = h.loc.split(' · ')[0];
      rows.push({ s, e, p: 1, t: h.name.includes(city) ? h.name : h.name + ', ' + city, sub: h.detail });
    });
    const last = Math.max(day - 1, 1);
    its.filter(i => i.cat === 'Air').forEach(a => rows.push({ s: 1, e: 1, p: 0, t: a.name, sub: a.detail }));
    let d = 2;
    its.filter(i => i.cat === 'Experiences' || i.cat === 'Dining').sort((a, b) => order[a.cat] - order[b.cat]).forEach(x => {
      const dd = Math.min(d, Math.max(last, 2)); d++;
      rows.push({ s: dd, e: dd, p: 2, t: x.cat === 'Dining' ? 'Dinner at ' + x.name : x.name, sub: x.detail });
    });
    rows.sort((a, b) => a.s - b.s || a.p - b.p);
    return rows.map(r => ({ label: r.s === r.e ? 'DAY ' + r.s : 'DAYS ' + r.s + '-' + r.e, t: r.t, sub: r.sub }));
  }
  function draftsFor(clientId) {
    const m = moment(clientId), a = adv(), c = client(clientId);
    if (m) return m.drafts[a.id];
    const idea = c.idea || c.nextStep;
    if (a.id === 'julia') return [`Hi ${c.first}! ${idea} Want me to put something together?\n\nx, Julia`, `${c.first}, thinking of you! ${idea} Say the word and I'll send ideas.\n\nx, Julia`];
    return [`Dear ${c.first},\n\nI hope you are well. ${idea} I would be glad to prepare a full proposal whenever you are ready.\n\nWarm regards,\nMarco`, `Dear ${c.first},\n\nI wanted to reach out with a thought. ${idea} Please let me know if you would like me to share some options.\n\nWarm regards,\nMarco`];
  }
  function whyFor(clientId) {
    const m = moment(clientId), c = client(clientId);
    if (m) return m.why;
    return c.signals.slice(0, 3).map(s => [s.text.replace(/\.$/, ''), (s.src === 'AI' ? 'Blackbook AI' : s.src.toLowerCase()) + ', ' + s.date]);
  }
  const statusPill = s => `<span class="pill ${({ Draft: 'gray', Sent: 'blue', Viewed: '', Approved: 'green' })[s]}">${s}</span>`;
  const quarterDone = () => 5 + D.modules.filter(m => S.lessons[m.id] >= 100).length;

  /* ================= Shared bits ================= */
  function brandHeader() {
    const a = adv();
    return `<div class="topbar"><div class="wordmark"><span class="wm">Blackbook</span><span class="sub">ADVISOR</span></div>
      <button class="avatar" data-nav="#/business" aria-label="Performance">${a.initials}</button></div>`;
  }
  function navbar(title, opts = {}) {
    return `<div class="navbar"><div class="side">${opts.left || `<button class="back" data-back="${opts.fallback || '#/today'}" aria-label="Back">${I.back}</button>`}</div>
      <div class="title">${title}</div><div class="side r">${opts.right || ''}</div></div>`;
  }
  function toast(msg) {
    const t = $('#toast');
    t.innerHTML = I.check + '<span>' + esc(msg) + '</span>';
    t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400);
  }
  function openSheet(html) {
    $('#sheet-root').innerHTML = `<div class="sheet-bg" data-act="close-sheet"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
  }
  const closeSheet = () => { $('#sheet-root').innerHTML = ''; };

  /* ================= Screens ================= */
  const R = {};

  R.today = () => {
    const a = adv();
    const sent = S.sent[a.id];
    const open = D.moments.filter(m => !sent[m.clientId]);
    const done = D.moments.filter(m => sent[m.clientId]);
    const cards = open.map((m, i) => {
      const c = client(m.clientId);
      return `<div class="card moment pressable" data-nav="#/draft/${c.id}?from=today">
        <div class="row" style="align-items:flex-start">
          <div class="avatar md" style="background:${c.color}">${c.initials}</div>
          <div style="flex:1;min-width:0"><div class="between"><span class="name" data-nav="#/client/${c.id}">${esc(c.name)}</span><span class="rank">#${D.moments.indexOf(m) + 1}</span></div>
          <div style="margin-top:5px"><span class="pill ${m.pill.kind === 'gold' ? '' : m.pill.kind}">${esc(m.pill.label)}</span></div></div>
        </div>
        <p>${esc(m.reason)}</p>
        <div class="suggest"><b>Suggest:</b> ${esc(m.suggest)}</div>
        <div class="foot"><span>AI draft ready in your voice</span><b>Review ›</b></div>
      </div>`;
    }).join('');
    const doneHtml = done.length ? `<div class="label section-title">Done today</div><div class="stack">${done.map(m => {
      const c = client(m.clientId), s = sent[m.clientId];
      return `<div class="card done-card pressable" data-nav="#/client/${c.id}"><div class="check">${I.check}</div><div style="flex:1"><div style="font-weight:600">${esc(c.name)}</div><div class="muted" style="font-size:13px">Sent by ${esc(s.channel)}</div></div>${I.chev}</div>`;
    }).join('')}</div>` : '';
    return `<div class="page">${brandHeader()}
      <div class="greet"><h1 class="serif">Good morning, ${a.first}</h1><div class="sub-line">Tuesday, November 24 · ${D.moments.length} client moments today</div></div>
      <div class="stats"><div class="stat"><b>${D.moments.length}</b><span>moments</span></div><div class="stat"><b>${open.length}</b><span>drafts ready</span></div><div class="stat pressable" data-nav="#/business"><b>${a.perf.openValue}</b><span>open proposals</span></div></div>
      <div class="pad"><div class="stack">${cards || '<div class="card empty">All caught up. Every moment today is handled.</div>'}</div>${doneHtml}</div></div>`;
  };

  R.client = ([id]) => {
    const c = client(id); if (!c) return R.today();
    const m = moment(id);
    const dates = c.keyDates.map(k => ({ ...k, days: daysUntil(k.md) }));
    const next = dates.reduce((a, b) => (b.days < a.days ? b : a));
    const srcKind = { AI: 'dark', Call: '', Instagram: 'blue', Email: 'green' };
    const open = ui.tripsOpen[id];
    return `<div class="page">${navbar('Client profile', { fallback: '#/clients', right: '<span style="font-size:20px;color:#141414;letter-spacing:1px">···</span>' })}
      <div class="pad" style="padding-top:6px">
        <div class="row"><div class="avatar lg" style="background:${c.color}">${c.initials}</div>
          <div><div class="serif-h" style="font-size:28px;margin:0">${esc(c.name)}</div><div class="sub-line">Client since ${c.since} · ${c.trips} trips · ${kfmt(c.ltv)} lifetime</div></div></div>
        ${c.social.length ? `<div class="socials">${c.social.map(([n, h], i) => `<button class="soc soc-${n.toLowerCase()}" data-act="social" data-id="${id}" data-i="${i}">${SOC_ICON[n]}<span>${esc(h)}</span></button>`).join('')}</div>` : ''}
        <div class="card" style="margin-top:18px"><div class="label">Key dates</div><div style="margin-top:8px">
          ${dates.map(k => `<div class="kv"><span>${esc(k.label)}</span><span class="r ${k === next ? 'strong' : ''}">${mdLabel(k.md)}${k === next ? ' · ' + k.days + ' days' : ''}</span></div>`).join('')}
        </div></div>
        <div class="card"><div class="label">Preferences</div><div class="pills" style="margin-top:10px">${c.prefs.map(p => `<span class="pill">${esc(p)}</span>`).join('')}</div>
          <div class="muted" style="font-size:13.5px;margin-top:10px">${esc(c.companions)}</div></div>
        <div class="card"><div class="label">Signals</div><div style="margin-top:8px">
          ${c.signals.map(s => `<div class="signal"><span class="pill ${srcKind[s.src]}">${esc(s.date)}</span><div>${s.src === 'AI' ? '' : `<b>${s.src}:</b> `}${esc(s.text)}</div></div>`).join('')}
        </div></div>
        <div class="card"><div class="toggle-row" data-act="toggle-trips" data-id="${id}"><div class="label">Past trips (${c.pastTrips.length})</div><span class="chev ${open ? 'open' : ''}">${I.chev}</span></div>
          ${open ? `<div style="margin-top:8px">${c.pastTrips.map(t => `<div class="trip"><div><div style="font-weight:600">${esc(t.name)}</div><div class="muted" style="font-size:13px">${esc(t.detail)}</div></div><span class="muted">${esc(t.when)}</span></div>`).join('')}</div>` : ''}</div>
        <div class="dark-card" style="margin-top:12px"><div class="label">Recommended next step</div><p>${esc(c.nextStep)}</p>
          <div class="btn-row"><button class="btn sm light" data-nav="#/draft/${id}?from=client">Open draft</button><button class="btn sm ghost" data-act="build" data-id="${id}">Build proposal</button></div></div>
      </div></div>`;
  };

  R.draft = ([id], q) => {
    const c = client(id); if (!c) return R.today();
    const a = adv(), m = moment(id);
    const key = a.id + ':' + id;
    const drafts = draftsFor(id);
    const v = (S.variant[key] || 0) % drafts.length;
    const ck = key + ':' + v;
    const text = ui.edits[ck] != null ? ui.edits[ck] : drafts[v];
    const ch = ui.channel[key] || a.voice.channel;
    const subj = m ? m.subject[a.id] : 'A thought for your next trip';
    const sent = S.sent[a.id][id];
    const from = q.from === 'client' ? '#/client/' + id : '#/today';
    return `<div class="page">${navbar('Draft to ' + esc(c.first), { left: `<button data-back="${from}" style="color:var(--muted)">Cancel</button>`, right: `<button data-act="edit-draft" style="color:${ui.editing ? 'var(--gold)' : 'var(--muted)'};font-weight:${ui.editing ? 600 : 400}">${ui.editing ? 'Done' : 'Edit'}</button>` })}
      <div class="pad" style="padding-top:6px">
        <div class="card"><div class="between"><span class="label">Written in your voice</span><span class="muted" style="font-size:13.5px">${a.first} · ${ch}</span></div>
          <div class="pills" style="margin-top:10px">${a.voice.pills.map(p => `<span class="pill">${esc(p)}</span>`).join('')}</div>
          <div class="muted" style="font-size:14px;margin-top:10px">Learned from ${a.voice.learnedFrom} of your sent messages</div></div>
        <div class="seg" style="margin:16px 0 14px">${['iMessage', 'Email', 'WhatsApp'].map(x => `<span class="pill ${x === ch ? 'active' : ''}" data-act="channel" data-ch="${x}">${x}</span>`).join('')}</div>
        ${ch === 'Email' ? `<div class="subject"><span>Subject:</span><b style="font-weight:600">${esc(subj)}</b></div>` : ''}
        <div class="bubble-wrap"><div class="bubble ${ch.toLowerCase()}" id="bubble" data-ck="${ck}" ${ui.editing ? 'contenteditable="true"' : ''}>${ui.typed[ck] ? esc(text) : ''}</div></div>
        <div class="card why" style="margin-top:16px"><div class="label">Why this message</div><ul>${whyFor(id).map(([f, s]) => `<li>${esc(f)} <span class="src">(${esc(s)})</span></li>`).join('')}</ul></div>
        <div class="btn-row" style="margin-top:16px"><button class="btn ghost" data-act="regen">Regenerate</button><button class="btn primary grow" data-act="send" data-id="${id}" data-from="${from}">${sent ? 'Send again' : 'Send to ' + esc(c.first)}</button></div>
        <div class="muted" style="text-align:center;font-size:14px;margin-top:14px">Nothing sends until you tap Send.</div>
      </div></div>`;
  };

  R.clients = (_, q) => {
    const f = q.f || 'all';
    const offer = q.match ? D.feed.find(p => p.match === q.match) : null;
    const chips = [['all', 'All'], ['dates', 'Upcoming dates'], ['lapsed', 'Lapsed'], ['top', 'Top clients']];
    return `<div class="page">${brandHeader()}<div class="pad" style="padding-top:0"><h1 class="serif">Clients</h1>
      ${offer ? `<div class="banner" style="margin:10px 0 4px"><b>Matched to:</b> ${esc(offer.matchLabel)}. <span data-nav="#/clients" style="text-decoration:underline;cursor:pointer">Show all</span></div>` : `<div class="chips" style="margin-top:12px">${chips.map(([k, l]) => `<button class="chip ${k === f ? 'active' : ''}" data-nav="#/clients?f=${k}">${l}</button>`).join('')}</div>`}
      <div class="search">${I.search}<input id="client-search" placeholder="Search clients" value="${esc(ui.clientQuery)}" autocomplete="off"></div>
      <div id="client-list" class="stack"></div></div></div>`;
  };
  function clientList(q) {
    const f = q.f || 'all';
    let list = D.clients.slice();
    if (q.match) list = list.filter(c => c.tags.includes(q.match));
    else if (f === 'dates') list = list.filter(c => c.keyDates.some(k => daysUntil(k.md) <= 60));
    else if (f === 'lapsed') list = list.filter(c => c.lastTripMonths >= 7);
    else if (f === 'top') list = list.filter(c => c.tags.includes('top')).sort((a, b) => b.ltv - a.ltv);
    const s = ui.clientQuery.trim().toLowerCase();
    if (s) list = list.filter(c => (c.name + ' ' + c.prefs.join(' ') + ' ' + c.lastTrip).toLowerCase().includes(s));
    if (!list.length) return '<div class="empty">No clients match.</div>';
    return list.map(c => {
      const nk = c.keyDates.map(k => ({ ...k, d: daysUntil(k.md) })).sort((a, b) => a.d - b.d)[0];
      return `<div class="card client-row pressable" data-nav="#/client/${c.id}"><div class="avatar md" style="background:${c.color}">${c.initials}</div>
        <div style="flex:1;min-width:0"><div class="between"><b style="font-weight:600">${esc(c.name)}</b><span class="ltv">${kfmt(c.ltv)}</span></div>
        <div class="meta">Last trip: ${esc(c.lastTrip)}${c.lastTripMonths >= 7 ? ' · <span style="color:var(--rose)">lapsed</span>' : ''}</div>
        <div class="meta">Next: ${esc(nk.label)}, ${mdLabel(nk.md)} (${nk.d} days)</div></div></div>`;
    }).join('');
  }

  R.builder = ([id]) => {
    const c = client(id); if (!c) return R.today();
    const b = ui.builder && ui.builder.clientId === id ? ui.builder : (ui.builder = { clientId: id, cat: 'Hotels', sel: [] });
    const p = S.proposals[S.advisor + '-' + id];
    const trip = tripFor(id, p);
    const cats = ['Hotels', 'Dining', 'Experiences', 'Air'];
    const count = cat => b.sel.filter(x => item(x).cat === cat).length;
    const inCat = D.library.filter(i => i.cat === b.cat);
    const matched = inCat.filter(i => i.region === trip.region), rest = inCat.filter(i => i.region !== trip.region);
    const card = i => {
      const sel = b.sel.includes(i.id);
      const unit = i.unit === 'night' ? ' / night' : i.unit === 'guest' ? ' / guest' : '';
      const loc = i.nights ? `${i.loc} · ${i.nights} nights` : i.loc;
      return `<div class="card partner pressable ${sel ? 'sel' : ''}" data-act="pick" data-id="${i.id}"><div class="thumb" style="${bg(i)}"></div>
        <div class="info"><div class="between" style="align-items:flex-start"><div class="name">${esc(i.name)}</div><div class="cb">${sel ? I.check : ''}</div></div>
        <div class="loc">${esc(loc)}</div><div class="amen">${esc(i.amenity)}</div><div class="price">from ${money(i.price)}${unit}</div></div></div>`;
    };
    const total = totalFor(b.sel, trip.travelers);
    return `<div class="page" style="min-height:100%;display:flex;flex-direction:column">${navbar('New proposal', { fallback: '#/client/' + id, right: '<button data-act="save-prop" style="color:var(--muted)">Save</button>' })}
      <div class="pad" style="padding-top:6px;flex:1">
        <h1 class="serif" style="font-size:30px;margin-top:4px">${esc(trip.name)}</h1>
        <div class="sub-line">${esc(trip.dates)} · ${esc(trip.travelerLabel || trip.travelers + ' travelers')}</div>
        <div class="chips" style="margin-top:14px">${cats.map(k => `<button class="chip ${k === b.cat ? 'active' : ''}" data-act="cat" data-cat="${k}">${k}${count(k) ? ' ' + count(k) : ''}</button>`).join('')}</div>
        <div class="banner" style="margin:12px 0"><b>Matched to profile:</b> ${esc(trip.matched)}</div>
        <div class="stack">${matched.map(card).join('')}</div>
        ${rest.length ? `<div class="label section-title">More from the partner library</div><div class="stack">${rest.map(card).join('')}</div>` : ''}
      </div>
      <div class="sticky-foot"><div class="between"><span class="muted">${b.sel.length} item${b.sel.length === 1 ? '' : 's'} selected</span><b>Est. ${money(total)}</b></div>
        <button class="btn gold" data-act="generate" data-id="${id}">Generate proposal</button></div></div>`;
  };

  function proposalView(p, itemsOverride) {
    const items = itemsOverride || propItems(p);
    const trip = tripFor(p.clientId, p), a = D.advisors[p.advisor];
    const m = moment(p.clientId);
    const total = totalFor(items, trip.travelers);
    return { items, trip, a, total, deposit: Math.round(total * 0.2 / 100) * 100, note: (m && !p.custom) ? m.note : 'I put this together with you in mind. Every detail can be adjusted.', hero: heroBg(trip) };
  }

  R.proposal = ([pid]) => {
    const p = S.proposals[pid]; if (!p) return R.proposals();
    const v = proposalView(p);
    const statusBadge = p.status === 'Draft' ? '<span class="ready">Ready to send</span>' : statusPill(p.status);
    return `<div class="page">${navbar('Preview', { fallback: '#/proposals', right: statusBadge })}
      <div class="hero" style="background:${v.hero}"><div class="label">A proposal for ${esc(v.trip.for)}</div><h2>${esc(v.trip.title)}</h2><div class="meta">${esc(v.trip.datesLong)} · prepared by ${esc(v.a.name)}</div></div>
      <div class="pad"><p class="note">"${esc(v.note)}"</p>
        <div style="margin-top:16px">${itinerary(v.items).map(r => `<div class="itin"><div class="d">${r.label}</div><div><div class="t">${esc(r.t)}</div><div class="s">${esc(r.sub)}</div></div></div>`).join('') || '<div class="empty">No items yet. Tap Edit to add some.</div>'}</div>
        <div class="total-row" style="margin-top:8px"><span class="muted">Estimated total</span><b>${money(v.total)}</b></div>
        <div class="btn-row" style="margin-top:6px"><button class="btn ghost" data-act="edit-prop" data-id="${pid}">Edit</button><button class="btn primary grow" data-act="send-prop" data-id="${pid}">${p.status === 'Draft' ? 'Send to clients' : 'Share link again'}</button></div>
      </div></div>`;
  };

  R.clientview = ([pid], q) => {
    const p = S.proposals[pid];
    if (!p) return `<div class="page pad"><div class="secure">${I.lock} Secure proposal link</div><div class="empty" style="margin-top:40px">This proposal link has expired.</div></div>`;
    const override = q.i ? q.i.split(',').filter(item) : null;
    const v = proposalView(p, override);
    if (ui.approvedView === pid) {
      return `<div class="page confirm-screen"><div class="big-check">${I.check}</div>
        <div class="serif-h" style="font-size:32px">Your trip is approved</div><div class="gold" style="font-family:var(--serif);font-style:italic;font-size:20px;margin-top:4px">${esc(v.trip.title)}</div>
        <p class="muted" style="font-size:15.5px;line-height:1.5;margin:12px 0 26px">${esc(v.a.first)} has been notified and will confirm every reservation. Your deposit of ${money(v.deposit)} is due in 7 days.</p>
        <button class="btn primary" data-act="msg-adv" data-name="${esc(v.a.first)}">Message ${esc(v.a.first)}</button>
        <button class="btn ghost" style="margin-top:10px" data-act="cv-back">View proposal</button>
        <div class="muted" style="font-size:13px;margin-top:30px">Demo only: <a href="#/proposals" style="text-decoration:underline">return to the advisor app</a></div></div>`;
    }
    const amen = v.items.some(id => item(id).cat === 'Hotels') ? ['Daily breakfast for two', '$100 hotel credit at each stay', 'Upgrade on arrival, when available', 'Private guide on all touring days'] : ['Partner amenities on every booking', 'Priority reservations'];
    const strip = v.items.map(item).slice(0, 3);
    while (strip.length < 3) strip.push({ grad: ['linear-gradient(135deg,#C9B79A,#4E3E2E)', 'linear-gradient(135deg,#E3B580,#8E6234)', 'linear-gradient(135deg,#A9BAC4,#4F6470)'][strip.length] });
    const approved = p.status === 'Approved';
    return `<div class="page pad" style="padding-top:10px">
      <div class="secure">${I.lock} Secure proposal link</div>
      <div class="row" style="margin:18px 0 14px"><div class="avatar md">${v.a.initials}</div><div><div style="font-weight:600;font-size:17px">${esc(v.a.name)} sent you a proposal</div><div class="muted" style="font-size:14px">Embark Beyond · luxury travel advisor</div></div></div>
      <div class="c-hero" style="background:${v.hero}"><span>${esc(v.trip.title)}</span></div>
      <div class="strip">${strip.map(i => `<div style="${bg(i)}"></div>`).join('')}</div>
      <div class="card" style="margin-top:12px"><div class="label">Your trip</div><div class="muted" style="font-size:14px;margin-top:6px">${esc(v.trip.datesLong)}</div>
        <div style="margin-top:6px">${itinerary(v.items).map(r => `<div class="itin" style="padding:6px 0"><div class="d" style="width:64px">${r.label}</div><div class="t" style="font-size:15px">${esc(r.t)}</div></div>`).join('')}</div></div>
      <div class="card"><div class="label">Your exclusive amenities</div><ul class="bullets">${amen.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="card"><div class="kv"><span class="muted">Estimated total</span><b>${money(v.total)}</b></div><div class="kv"><span class="muted">Deposit to confirm</span><b>${money(v.deposit)}</b></div></div>
      <div style="margin-top:14px">
        ${approved ? `<div class="banner" style="text-align:center;background:var(--green-bg);color:var(--green)"><b style="color:var(--green)">You approved this trip.</b> ${esc(v.a.first)} is confirming everything.</div>` : `<button class="btn primary" data-act="approve" data-id="${pid}">Approve this trip</button>`}
        <button class="btn ghost" style="margin-top:10px" data-act="req-changes" data-name="${esc(v.a.first)}">Request changes</button>
        <button class="btn ghost" style="margin-top:10px" data-act="msg-adv" data-name="${esc(v.a.first)}">Message ${esc(v.a.first)}</button>
      </div>
      <div class="muted" style="text-align:center;font-size:13.5px;margin-top:16px">${esc(v.a.first)} is notified the moment you open this.</div>
      <div class="muted" style="text-align:center;font-size:12.5px;margin-top:22px">Demo only: <a href="#/proposals" style="text-decoration:underline">return to the advisor app</a></div>
    </div>`;
  };

  R.proposals = () => {
    const list = Object.values(S.proposals).filter(p => p.advisor === S.advisor).sort((a, b) => (b.updated === 'Today') - (a.updated === 'Today'));
    const order = ['Approved', 'Viewed', 'Sent', 'Draft'];
    const counts = order.map(s => [s, list.filter(p => p.status === s).length]);
    return `<div class="page">${brandHeader()}<div class="pad" style="padding-top:0"><div class="between"><h1 class="serif">Proposals</h1><button class="new-btn" data-act="new-prop">+ New proposal</button></div>
      <div class="sub-line">${list.length} proposals · ${counts.filter(c => c[1]).map(c => c[1] + ' ' + c[0].toLowerCase()).join(', ')}</div>
      <div class="stack" style="margin-top:16px">${list.map(p => {
        const v = proposalView(p), c = client(p.clientId);
        return `<div class="card prop-row pressable" data-nav="#/proposal/${p.id}"><div class="thumb" style="background:${v.hero}"></div>
          <div style="flex:1;min-width:0"><div class="t">${esc(v.trip.name)}</div><div class="m">${esc(c.name)} · ${money(v.total)}</div><div class="m">Updated ${esc(p.updated)}</div></div>${statusPill(p.status)}</div>`;
      }).join('')}</div>
      <div class="muted" style="font-size:13.5px;margin-top:16px;text-align:center">Start one with New proposal, or from any client profile.</div></div></div>`;
  };

  R.learn = () => {
    const a = adv(), done = quarterDone(), pct = Math.round(done / 10 * 100);
    const r = 30, C = 2 * Math.PI * r;
    const mod = m => {
      const pr = S.lessons[m.id] || 0;
      const kind = { Destination: '', Required: 'rose', Events: 'blue', Partner: 'green' }[m.cat];
      return `<div class="card module pressable" data-nav="#/lesson/${m.id}"><div class="thumb" style="${bg(m)}"></div><div style="flex:1;min-width:0">
        <div class="between"><span class="pill ${kind}">${m.cat}</span><span class="meta">${m.lessons} lessons · ${m.minutes} min</span></div>
        <div class="t">${esc(m.title)}</div><div class="bar"><i style="width:${pr}%"></i></div><div class="meta" style="margin-top:6px">${pr}% complete</div></div></div>`;
    };
    const sec = s => D.modules.filter(m => m.section === s);
    return `<div class="page">${brandHeader()}<div class="pad" style="padding-top:0"><h1 class="serif">Learn</h1><div class="sub-line">Your path: ${a.track}</div>
      <div class="progress-card" style="margin-top:16px"><div><div class="label">This quarter</div><h3>${done} of 10 modules</h3><p>${Math.max(10 - done, 0)} left to keep your Senior status</p></div>
        <svg class="ring" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="${r}" stroke="#3a3632" stroke-width="7" fill="none"/>
        <circle cx="40" cy="40" r="${r}" stroke="#D8B77E" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}" transform="rotate(-90 40 40)" style="transition:stroke-dashoffset .6s"/>
        <text x="40" y="46" text-anchor="middle">${pct}%</text></svg></div>
      <div class="label section-title">Continue</div><div class="stack">${sec('continue').map(mod).join('')}</div>
      <div class="label section-title">New this week</div><div class="stack">${sec('new').map(mod).join('')}</div>
      <div class="label section-title">Completed</div><div class="stack">${sec('done').map(mod).join('')}</div></div></div>`;
  };

  R.lesson = ([id]) => {
    const m = D.modules.find(x => x.id === id); if (!m) return R.learn();
    const qs = ui.quiz[id] || (ui.quiz[id] = { ans: {}, checked: false });
    const complete = (S.lessons[id] || 0) >= 100;
    const allAns = m.quiz.every((_, i) => qs.ans[i] != null);
    const score = m.quiz.filter((q, i) => qs.ans[i] === q[2]).length;
    return `<div class="page">${navbar(m.cat, { fallback: '#/learn' })}
      <div style="height:150px;margin:0 20px;border-radius:18px;${bg(m)}"></div>
      <div class="pad"><h1 class="serif" style="font-size:30px">${esc(m.title)}</h1><div class="sub-line">${m.lessons} lessons · ${m.minutes} min · ${S.lessons[id] || 0}% complete</div>
        <div class="stack" style="margin-top:18px">${m.body.map(([h, t]) => `<div class="card lesson-sec"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>
        <div class="label section-title">Quick quiz</div>
        <div class="card">${m.quiz.map((q, qi) => `<div class="q" ${qi === 0 ? 'style="margin-top:0"' : ''}><div class="qt">${qi + 1}. ${esc(q[0])}</div>
          ${q[1].map((o, oi) => {
            let cls = qs.ans[qi] === oi ? 'sel' : '';
            if (qs.checked && qs.ans[qi] === oi) cls = oi === q[2] ? 'right' : 'wrong';
            if (qs.checked && oi === q[2]) cls = 'right';
            return `<button class="opt ${cls}" data-act="answer" data-m="${id}" data-q="${qi}" data-o="${oi}">${esc(o)}</button>`;
          }).join('')}</div>`).join('')}</div>
        <div style="margin-top:16px">${qs.checked
          ? (score === m.quiz.length ? `<div class="banner" style="background:var(--green-bg);color:var(--green);text-align:center;margin-bottom:10px"><b style="color:var(--green)">${score} of ${m.quiz.length} correct.</b> Module complete.</div><button class="btn primary" data-nav="#/learn">Back to Learn</button>`
            : `<div class="banner" style="text-align:center;margin-bottom:10px"><b>${score} of ${m.quiz.length} correct.</b> Try the ones in red again.</div><button class="btn primary" data-act="retry" data-m="${id}">Try again</button>`)
          : `<button class="btn ${allAns ? 'primary' : 'ghost'}" data-act="check-quiz" data-m="${id}">${complete ? 'Check answers' : 'Finish module'}</button>`}</div>
      </div></div>`;
  };

  R.feed = () => {
    const f = ui.feedFilter;
    const map = { All: null, Company: 'Company', 'Partner offers': 'Partner offer', Wins: 'Win' };
    const posts = D.feed.filter(p => !map[f] || p.type === map[f]);
    const kind = { Company: 'dark', 'Partner offer': '', Win: 'green' };
    return `<div class="page">${brandHeader()}<div class="pad" style="padding-top:0"><h1 class="serif">Feed</h1>
      <div class="chips" style="margin-top:12px">${Object.keys(map).map(k => `<button class="chip ${k === f ? 'active' : ''}" data-act="feed-filter" data-f="${k}">${k}</button>`).join('')}</div>
      <div class="stack" style="margin-top:14px">${posts.map(p => `<div class="card post"><div class="head"><div class="initial">${p.initial}</div><div><div class="who">${esc(p.author)}</div><div class="when">${esc(p.when)}</div></div><span class="pill ${kind[p.type]}">${p.label || p.type}</span></div>
        ${p.image ? `<div class="img" style="background:${p.image}"></div>` : ''}
        ${p.podcast ? `<div class="pod"><div class="pod-cover"><span class="pod-mark">&#8964;</span><div class="pod-show">${esc(p.podcast.show)}</div><div class="pod-hosts">${esc(p.podcast.hosts)}</div></div>
          <div class="pod-player"><button class="pod-play ${ui.playing ? 'on' : ''}" data-act="pod-play" aria-label="Play">${ui.playing ? '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>'}</button>
          <div style="flex:1"><div class="bar"><i style="width:${ui.playing ? 8 : 0}%"></i></div><div class="between muted" style="font-size:12px;margin-top:5px"><span>${ui.playing ? '3:52' : '0:00'}</span><span>${esc(p.podcast.len)}</span></div></div></div></div>` : ''}<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>
        ${p.match ? `<a class="link" href="#/clients?match=${p.match}">See matched clients ›</a>` : ''}
        ${p.buttons ? `<div class="btn-row" style="margin-top:14px">${p.buttons.map((b, i) => `<button class="btn sm ${i === 0 ? 'primary' : 'ghost'}" data-act="toast" data-msg="${i === 0 && b === 'Register' ? 'You are registered for Immersion 2027' : 'Opened: ' + b}">${b}</button>`).join('')}</div>` : ''}
      </div>`).join('')}</div></div></div>`;
  };

  R.business = () => {
    const a = adv(), P = a.perf, max = Math.max(...P.monthly);
    const ML = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N'];
    return `<div class="page"><div class="topbar"><div class="wordmark"><span class="wm">Blackbook</span><span class="sub">ADVISOR</span></div>
        <div class="row" style="gap:10px"><button data-nav="#/settings" aria-label="Settings" style="color:var(--muted)">${I.gear}</button><div class="avatar">${a.initials}</div></div></div>
      <div class="pad" style="padding-top:0"><h1 class="serif">Performance</h1><div class="sub-line">${P.range}</div>
        <div class="rank-card" data-act="scroll-rank"><div><div class="label">Company ranking</div><div class="rank-big">#${P.rank} <span>of ${D.leaderboard.total} advisors</span></div><div class="rank-sub">${P.percentile} · ${P.rankMove}</div></div><div class="rank-medal">${P.rank}</div></div>
        <div class="kpis" style="margin-top:12px"><div class="card kpi"><div class="k">Trips booked</div><div class="v">${P.trips}</div><div class="d">${P.tripsYoY}</div></div>
          <div class="card kpi" style="margin-top:0"><div class="k">Avg trip value</div><div class="v">${P.avgTrip}</div><div class="d" style="color:var(--muted)">per booking</div></div></div>
        <div class="kpis" style="margin-top:16px"><div class="card kpi"><div class="k">Revenue generated</div><div class="v">${P.sales}</div><div class="d">${P.salesYoY}</div></div>
          <div class="card kpi" style="margin-top:0"><div class="k">Commission earned</div><div class="v">${P.commission}</div><div class="d">${P.commissionYoY}</div></div></div>
        <div class="card" style="margin-top:12px"><div class="between"><span class="label">Monthly sales</span><span class="muted" style="font-size:12px">$${max}K</span></div>
          <div class="chart">${P.monthly.map((v, i) => `<div class="col"><div class="b ${i === P.monthly.length - 1 ? 'now' : ''}" style="height:${Math.round(v / max * 130)}px" title="$${v}K"></div><span class="m">${ML[i]}</span></div>`).join('')}</div></div>
        <div class="card"><div class="label">Top locations</div><div style="margin-top:10px">${P.topLocations.map(([n, rev, t]) => `<div class="loc-row"><div class="between"><span style="font-weight:600">${esc(n)}</span><span>${kfmt(rev)} <span class="muted" style="font-size:12.5px">· ${t} trips</span></span></div><div class="bar" style="margin-top:6px"><i style="width:${Math.round(rev / P.topLocations[0][1] * 100)}%"></i></div></div>`).join('')}</div></div>
        <div class="card"><div class="label">Top clients</div><div style="margin-top:6px">${P.topClients.map(([cid, rev, t], i) => { const c = client(cid); return `<div class="top-client pressable" data-nav="#/client/${cid}"><span class="gold" style="font-weight:700;width:18px">${i + 1}</span><div class="avatar sm" style="background:${c.color}">${c.initials}</div><div style="flex:1;min-width:0"><div style="font-weight:600;font-size:15px">${esc(c.name)}</div><div class="muted" style="font-size:12.5px">${t} trip${t > 1 ? 's' : ''} this year</div></div><b>${kfmt(rev)}</b></div>`; }).join('')}</div></div>
        <div class="card" id="leaderboard"><div class="between"><span class="label">Leaderboard</span><span class="muted" style="font-size:12px">Sales, year to date</span></div><div style="margin-top:6px">${D.leaderboard.rows.map((r, i) => { const me = r.id === a.id, other = r.id ? D.advisors[r.id] : null; const nm = other ? other.name : r.name, off = other ? other.city : r.office; return `<div class="lb-row ${me ? 'me' : ''}"><span class="lb-rank">${i + 1}</span><div style="flex:1;min-width:0"><div style="font-weight:600;font-size:15px">${esc(nm)}${me ? ' (you)' : ''}</div><div class="muted" style="font-size:12.5px">${esc(off)} · ${r.trips} trips</div></div><b>${kfmt(r.sales)}</b></div>`; }).join('')}</div>
          <div class="muted" style="font-size:12.5px;margin-top:10px">${D.leaderboard.total - D.leaderboard.rows.length} more advisors not shown.</div></div>
        <div class="card"><div class="label">Pipeline</div><div style="margin-top:8px">
          <div class="kv"><span>Proposals out</span><b>${P.proposalsOut}</b></div><div class="kv"><span>Proposal to booking rate</span><b>${P.rate}</b></div><div class="kv"><span>Commissions due from suppliers</span><b>${P.due}</b></div></div></div>
        <div class="tip" style="margin-top:12px" data-nav="#/today"><b>Tip:</b> ${esc(P.tip)} ›</div>
      </div></div>`;
  };

  R.settings = () => {
    return `<div class="page">${navbar('Settings', { fallback: '#/business' })}<div class="pad" style="padding-top:6px">
      <div class="label section-title" style="margin-top:6px">Signed in advisor</div>
      <div class="stack">${Object.values(D.advisors).map(a => `<div class="card adv-opt pressable ${a.id === S.advisor ? 'sel' : ''}" data-act="advisor" data-id="${a.id}"><div class="avatar md">${a.initials}</div>
        <div style="flex:1"><div style="font-weight:600">${a.name}</div><div class="muted" style="font-size:13.5px">${a.role}, ${a.city}</div><div class="gold" style="font-size:13px;margin-top:3px">${esc(a.voice.summary)}</div></div>
        <div class="cb" style="${a.id === S.advisor ? 'background:#141414;border-color:#141414;color:#fff' : ''}">${a.id === S.advisor ? I.check : ''}</div></div>`).join('')}</div>
      <div class="muted" style="font-size:13.5px;margin-top:10px;line-height:1.45">Switch advisors, then open any draft. The same client moment is written in a different voice.</div>
      <div class="label section-title">Demo</div>
      <div class="card"><div class="between"><div><div style="font-weight:600">Screen notes button</div><div class="muted" style="font-size:13px">Show the "i" button on phones</div></div><button class="switch ${prefs.fab ? 'on' : ''}" data-act="fab" aria-label="Toggle notes button"></button></div></div>
      <div class="card"><div style="font-weight:600">Live AI drafting</div><div class="muted" style="font-size:13.5px;margin-top:4px;line-height:1.45">Off in this demo. Drafts are pre-written in each advisor's voice so the demo never depends on a connection.</div></div>
      <button class="btn ghost" style="margin-top:18px" data-act="replay">Replay signup and setup</button>
      <button class="btn ghost" style="margin-top:10px;color:var(--rose)" data-act="reset">Reset demo</button>
      <div class="muted" style="font-size:12.5px;text-align:center;margin-top:10px">Restores every screen to its starting state. Screen notes are kept.</div>
    </div></div>`;
  };

  /* ================= Onboarding ================= */
  const MAIL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>';
  const PROVIDERS = { google: { label: 'Google', mono: 'G', service: 'Gmail', color: '#3B6FD8' }, microsoft: { label: 'Microsoft', mono: 'M', service: 'Outlook', color: '#2A7A8C' } };

  R.welcome = () => `<div class="page onb">
      <div class="onb-hero" style="background:${heroBg({ region: 'japan' })}"><div class="wordmark light"><span class="wm">Blackbook</span><span class="sub">ADVISOR</span></div>
        <div class="onb-tag">Know who to call, what to say, and what to send. Every morning.</div></div>
      <div class="pad">
        <div class="serif-h" style="font-size:30px;margin-top:6px">Welcome to Blackbook</div>
        <div class="sub-line" style="line-height:1.5">Sign in with the email you run your business from. Blackbook learns your voice and builds your client book in about a minute.</div>
        <div class="stack" style="margin-top:20px">
          ${Object.entries(PROVIDERS).map(([k, p]) => `<button class="btn ghost provider" data-act="onb-provider" data-p="${k}"><span class="mono" style="background:${p.color}">${p.mono}</span>Continue with ${p.label}</button>`).join('')}
        </div>
        <div class="muted" style="font-size:12.5px;text-align:center;margin-top:16px;line-height:1.5">Works with Gmail, Google Workspace, Outlook, and Microsoft 365.<br>Blackbook never sends anything without your tap.</div>
        <div style="text-align:center;margin-top:18px;font-size:14px"><span class="muted">Already set up?</span> <button data-act="onb-finish" style="font-weight:600;text-decoration:underline">Sign in</button></div>
      </div></div>`;

  R.connect = () => {
    const a = adv(), O = a.onboarding, pk = ui.provider || 'google', p = PROVIDERS[pk];
    const email = pk === 'google' ? O.google : O.microsoft;
    const extras = ui.extras || (ui.extras = { instagram: true, calls: true, messages: false, booking: false });
    const extraDefs = [['instagram', 'Instagram', 'Saves, posts, and trips clients share'], ['calls', 'Phone and call notes', 'Summaries of client calls'], ['messages', 'iMessage and WhatsApp', 'Learn how you text, not just email'], ['booking', 'Booking tool', 'Past trips, spend, and supplier history']];
    return `<div class="page">${navbar('Connect ' + p.service, { fallback: '#/welcome' })}
      <div class="pad" style="padding-top:4px">
        <div class="card row"><div class="avatar md">${a.initials}</div><div style="flex:1;min-width:0"><div style="font-weight:600">${esc(a.name)}</div><div class="muted" style="font-size:13.5px">${esc(email)}</div></div><span class="mono sm" style="background:${p.color}">${p.mono}</span></div>
        <div class="label section-title">Blackbook will read</div>
        <div class="card perm-list">
          ${[['Sent mail', 'To learn how you write: greetings, sign offs, length, tone.'], ['Inbox', 'To spot client requests, trip ideas, and thank you notes.'], ['Calendar', 'For calls, trips, and key dates you already track.'], ['Contacts', 'To build your client book and find family members.']].map(([t, d]) => `<div class="perm"><span class="perm-ic">${I.check}</span><div><b>${t}</b><div class="muted">${d}</div></div></div>`).join('')}
        </div>
        <div class="label section-title">Blackbook will never</div>
        <div class="card perm-list never">
          ${['Send a message without your tap', 'Share your clients with other advisors', 'Delete or change anything in your inbox'].map(t => `<div class="perm"><span class="perm-ic no">&times;</span><div><b style="font-weight:500">${t}</b></div></div>`).join('')}
        </div>
        <div class="label section-title">Add more signals (optional)</div>
        <div class="card" style="padding:4px 16px">
          ${extraDefs.map(([k, t, d]) => `<div class="between extra"><div><div style="font-weight:600;font-size:15px">${t}</div><div class="muted" style="font-size:13px">${d}</div></div><button class="switch ${extras[k] ? 'on' : ''}" data-act="onb-extra" data-k="${k}" aria-label="${t}"></button></div>`).join('')}
        </div>
        <button class="btn primary" style="margin-top:18px" data-act="onb-allow">Allow and continue</button>
        <div class="muted" style="font-size:12.5px;text-align:center;margin-top:10px">Read only. You can disconnect anytime in Settings.</div>
      </div></div>`;
  };

  function setupStages() {
    const a = adv(), O = a.onboarding;
    const ms = D.moments.slice(0, 3).map(m => [client(m.clientId), m]);
    return [
      { t: 'Reading your sent messages', s: `${PROVIDERS[ui.provider || 'google'].service} · last 3 years`, html: () => `
          <div class="big-num" data-count="${O.messages}">0</div><div class="muted">sent messages read</div>
          <div class="ticker">${O.subjects.map((x, i) => `<div style="animation-delay:${i * 0.28}s">${MAIL}<span>${esc(x)}</span></div>`).join('')}</div>` },
      { t: 'Learning your voice', s: 'Tone, length, greetings, sign offs', html: () => `
          <div class="pills pop">${a.voice.pills.map((x, i) => `<span class="pill" style="animation-delay:${i * 0.3}s">${esc(x)}</span>`).join('')}</div>
          <div class="voice-rows">
            <div class="kv"><span>Greeting</span><b>${esc(O.greeting.replace('{first}', 'Priya'))}</b></div>
            <div class="kv"><span>Signs off</span><b>${esc(O.signoff)}</b></div>
            <div class="kv"><span>Average length</span><b>${O.words} words</b></div>
            <div class="kv"><span>Habit</span><b>${esc(O.habit)}</b></div>
          </div>
          <div class="muted" style="font-size:13px;margin-top:8px">Phrases you use: ${O.phrases.map(esc).join(', ')}</div>` },
      { t: 'Building your client book', s: 'Contacts, trips, family, key dates', html: () => `
          <div class="num-grid"><div><b data-count="${O.clients}">0</b><span>clients</span></div><div><b data-count="${O.keyDates}">0</b><span>key dates</span></div><div><b data-count="${O.lapsed}">0</b><span>lapsed</span></div></div>
          <div class="av-row">${D.clients.slice(0, 8).map((c, i) => `<div class="avatar sm" style="background:${c.color};animation-delay:${i * 0.15}s">${c.initials}</div>`).join('')}</div>` },
      { t: "Finding today's moments", s: 'Ranked by timing and value', html: () => `
          <div class="stack">${ms.map(([c, m], i) => `<div class="mini" style="animation-delay:${i * 0.35}s"><span class="gold" style="font-weight:700">#${i + 1}</span><div class="avatar sm" style="background:${c.color}">${c.initials}</div><div style="min-width:0"><div style="font-weight:600;font-size:14.5px">${esc(c.name)}</div><span class="pill ${m.pill.kind === 'gold' ? '' : m.pill.kind}" style="font-size:11.5px;padding:2px 8px">${esc(m.pill.label)}</span></div></div>`).join('')}</div>` },
      { t: 'Preparing your content', s: 'Drafts, training, partner offers', html: () => `
          <div class="stack">${[[D.moments.length + ' drafts written in your voice', 'Ready to review in Today'], ['Training path: ' + a.track, '3 modules picked for you this quarter'], ['3 partner offers matched', 'Japan, Puglia, and ski 2027'], ['Your business dashboard', 'Sales, commissions, and pipeline']].map(([t, d], i) => `<div class="mini" style="animation-delay:${i * 0.35}s"><span class="perm-ic">${I.check}</span><div><div style="font-weight:600;font-size:14.5px">${esc(t)}</div><div class="muted" style="font-size:12.5px">${esc(d)}</div></div></div>`).join('')}</div>` }
    ];
  }

  R.setup = () => {
    const st = setupStages();
    return `<div class="page pad setup" id="setup" style="padding-top:18px">
      <div class="between"><div class="wordmark"><span class="wm" style="font-size:26px">Blackbook</span><span class="sub">ADVISOR</span></div><button class="muted" data-act="onb-skip" style="font-size:14px">Skip</button></div>
      <div class="serif-h" style="font-size:28px;margin-top:18px" id="setup-title">Setting up Blackbook for ${esc(adv().first)}</div>
      <div class="bar" style="margin:12px 0 18px"><i id="setup-bar" style="width:0%"></i></div>
      <div class="steps">${st.map((x, i) => `<div class="step" data-i="${i}"><span class="dot"></span><div><div class="t">${esc(x.t)}</div><div class="s">${esc(x.s)}</div></div></div>`).join('')}</div>
      <div class="card setup-card" id="setup-card"></div>
    </div>`;
  };

  function runSetup() {
    const run = ui.setupRun = (ui.setupRun || 0) + 1;
    const st = setupStages(), DUR = 2400;
    const alive = () => ui.setupRun === run && document.getElementById('setup');
    const show = i => {
      if (!alive()) return;
      if (i >= st.length) { $('#setup-bar').style.width = '100%'; return setTimeout(() => { if (alive()) go('#/ready'); }, 500); }
      document.querySelectorAll('.step').forEach((el, j) => { el.className = 'step' + (j < i ? ' done' : j === i ? ' active' : ''); el.querySelector('.dot').innerHTML = j < i ? I.check : ''; });
      $('#setup-bar').style.width = Math.round(i / st.length * 100) + '%';
      const card = $('#setup-card');
      card.innerHTML = `<div class="label">${esc(st[i].t)}</div><div class="setup-body">${st[i].html()}</div>`;
      card.querySelectorAll('[data-count]').forEach(el => countUp(el, +el.dataset.count, 1600, alive));
      setTimeout(() => show(i + 1), DUR);
    };
    show(0);
  }
  function countUp(el, to, dur, alive) {
    const t0 = performance.now();
    const f = now => { if (!alive()) return; const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }

  R.ready = () => {
    const a = adv(), O = a.onboarding;
    return `<div class="page pad" style="padding-top:26px">
      <div style="text-align:center"><div class="confirm-screen" style="padding:10px 0 0"><div class="big-check">${I.check}</div></div>
        <div class="serif-h" style="font-size:32px">You're all set, ${esc(a.first)}</div>
        <div class="sub-line" style="line-height:1.5;margin-top:6px">Blackbook learned your voice from ${O.messages.toLocaleString('en-US')} messages and found ${O.clients} clients.</div></div>
      <div class="card" style="margin-top:20px"><div class="label">Your voice</div><div class="pills" style="margin-top:10px">${a.voice.pills.map(x => `<span class="pill">${esc(x)}</span>`).join('')}</div>
        <div class="bubble-wrap" style="margin-top:14px"><div class="bubble ${a.voice.channel === 'Email' ? 'email' : 'imessage'}" style="font-size:14.5px">${esc(D.moments[0].drafts[a.id][0].split('\n\n').slice(0, a.id === 'marco' ? 2 : 1).join('\n\n'))}${a.id === 'marco' ? '...' : ''}</div></div>
        <div class="muted" style="font-size:12.5px;margin-top:8px">A sample draft. You can adjust your voice anytime.</div></div>
      <div class="kpis" style="margin-top:12px"><div class="card kpi"><div class="k">Moments today</div><div class="v">${D.moments.length}</div></div><div class="card kpi" style="margin-top:0"><div class="k">Key dates found</div><div class="v">${O.keyDates}</div></div></div>
      <button class="btn primary" style="margin-top:18px" data-act="onb-finish">Open Today</button>
    </div>`;
  };

  /* ================= Router ================= */
  const ROUTES = {
    today: { r: 'today', tab: 'today', note: 'today' },
    client: { r: 'client', tab: 'clients', note: 'client' },
    draft: { r: 'draft', tab: 'today', note: 'draft' },
    clients: { r: 'clients', tab: 'clients', note: 'clients' },
    builder: { r: 'builder', tab: null, note: 'builder' },
    proposal: { r: 'proposal', tab: null, note: 'proposal' },
    p: { r: 'clientview', tab: null, note: 'clientview' },
    proposals: { r: 'proposals', tab: 'proposals', note: 'proposals' },
    learn: { r: 'learn', tab: 'learn', note: 'learn' },
    lesson: { r: 'lesson', tab: 'learn', note: 'lesson' },
    feed: { r: 'feed', tab: 'feed', note: 'feed' },
    business: { r: 'business', tab: 'today', note: 'business' },
    settings: { r: 'settings', tab: 'today', note: 'settings' },
    welcome: { r: 'welcome', tab: null, note: 'welcome' },
    connect: { r: 'connect', tab: null, note: 'connect' },
    setup: { r: 'setup', tab: null, note: 'setup' },
    ready: { r: 'ready', tab: null, note: 'ready' }
  };
  function parse() {
    const h = location.hash.replace(/^#\/?/, '') || 'today';
    const [path, qs] = h.split('?');
    const parts = path.split('/').filter(Boolean);
    const q = {};
    (qs || '').split('&').filter(Boolean).forEach(kv => { const [k, v] = kv.split('='); q[decodeURIComponent(k)] = decodeURIComponent(v || ''); });
    return { name: ROUTES[parts[0]] ? parts[0] : 'today', args: parts.slice(1), q, hash: '#/' + h };
  }
  let current = null;
  function render(keepScroll) {
    const rt = parse(), def = ROUTES[rt.name];
    const view = $('#view');
    const same = current && current.hash === rt.hash;
    const st = view.scrollTop;
    if (!same) { ui.editing = false; if (rt.name !== 'p') ui.approvedView = null; }
    // track a simple in-app stack for Back
    const s = ui.stack;
    if (!same) { if (s.length > 1 && s[s.length - 2] === rt.hash) s.pop(); else s.push(rt.hash); if (s.length > 40) s.shift(); }
    current = rt;
    if (rt.name === 'p') { const p = S.proposals[rt.args[0]]; if (p && p.status === 'Sent') { p.status = 'Viewed'; save(); } }
    view.innerHTML = R[def.r](rt.args, rt.q);
    const screen = $('#screen');
    screen.classList.toggle('no-tabs', !def.tab);
    $('#tabbar').innerHTML = TABS.map(([k, l]) => `<button class="tab ${def.tab === k ? 'active' : ''}" data-nav="#/${k}">${I.tabs[k]}<span>${l}</span></button>`).join('');
    if (same || keepScroll) view.scrollTop = st; else view.scrollTop = 0;
    after(rt);
    renderNotes(def.note);
  }
  function after(rt) {
    if (rt.name === 'clients') {
      const list = $('#client-list'), inp = $('#client-search');
      list.innerHTML = clientList(rt.q);
      inp.addEventListener('input', () => { ui.clientQuery = inp.value; list.innerHTML = clientList(rt.q); });
    }
    if (rt.name === 'draft') typeBubble();
    if (rt.name === 'setup') runSetup();
  }
  function typeBubble() {
    const b = $('#bubble'); if (!b) return;
    const ck = b.dataset.ck;
    const [aid, cid, v] = ck.split(':');
    const text = ui.edits[ck] != null ? ui.edits[ck] : draftsFor(cid)[+v];
    if (ui.typed[ck]) return;
    ui.typed[ck] = true;
    const start = performance.now(), dur = 1500;
    b.classList.add('caret');
    const step = now => {
      if (!document.body.contains(b)) return;
      const k = Math.min(1, (now - start) / dur);
      b.textContent = text.slice(0, Math.ceil(text.length * k));
      if (k < 1) requestAnimationFrame(step); else b.classList.remove('caret');
    };
    requestAnimationFrame(step);
  }
  const go = h => { if (location.hash === h) render(); else location.hash = h; };
  function back(fallback) { const s = ui.stack; go(s.length > 1 ? s[s.length - 2] : fallback); }

  /* ================= Actions ================= */
  const A = {
    'close-sheet': closeSheet,
    'toggle-trips': el => { ui.tripsOpen[el.dataset.id] = !ui.tripsOpen[el.dataset.id]; render(true); },
    build: el => { ui.builder = { clientId: el.dataset.id, cat: 'Hotels', sel: [] }; go('#/builder/' + el.dataset.id); },
    'edit-draft': () => {
      const b = $('#bubble');
      if (ui.editing && b) ui.edits[b.dataset.ck] = b.innerText;
      ui.editing = !ui.editing; render(true);
      if (ui.editing) { const nb = $('#bubble'); nb.focus(); const r = document.createRange(); r.selectNodeContents(nb); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    },
    channel: el => { const k = S.advisor + ':' + current.args[0]; captureEdit(); ui.channel[k] = el.dataset.ch; render(true); },
    regen: () => {
      const id = current.args[0], k = S.advisor + ':' + id;
      captureEdit();
      S.variant[k] = ((S.variant[k] || 0) + 1) % draftsFor(id).length; save();
      const ck = k + ':' + S.variant[k]; delete ui.typed[ck]; delete ui.edits[ck];
      ui.editing = false; render(true);
    },
    send: el => {
      captureEdit();
      const id = el.dataset.id, c = client(id), k = S.advisor + ':' + id;
      const ch = ui.channel[k] || adv().voice.channel;
      S.sent[S.advisor][id] = { channel: ch, at: Date.now() }; save();
      toast(`Sent to ${c.first} by ${ch}`);
      go(el.dataset.from);
    },
    cat: el => { ui.builder.cat = el.dataset.cat; render(true); },
    pick: el => { const s = ui.builder.sel, i = s.indexOf(el.dataset.id); i >= 0 ? s.splice(i, 1) : s.push(el.dataset.id); render(true); },
    'save-prop': () => { if (!ui.builder.sel.length) return toast('Select at least one item'); saveProposal(ui.builder.clientId, 'Draft'); toast('Saved as a draft'); },
    generate: el => {
      if (!ui.builder.sel.length) return toast('Select at least one item first');
      const id = el.dataset.id;
      const ov = document.createElement('div'); ov.className = 'overlay';
      ov.innerHTML = '<div class="spinner"></div><div class="serif-h">Building your proposal</div><div class="progress-steps" id="ps">Ordering the itinerary</div>';
      $('#screen').appendChild(ov);
      const steps = ['Ordering the itinerary', 'Adding partner amenities', 'Writing the personal note'];
      let i = 0; const t = setInterval(() => { i++; const ps = $('#ps'); if (ps && steps[i]) ps.textContent = steps[i]; }, 650);
      setTimeout(() => { clearInterval(t); ov.remove(); const pid = saveProposal(id, 'Draft'); go('#/proposal/' + pid); }, 2000);
    },
    'edit-prop': el => { const p = S.proposals[el.dataset.id]; ui.builder = { clientId: p.clientId, cat: 'Hotels', sel: p.items.slice() }; go('#/builder/' + p.clientId); },
    'send-prop': el => {
      const p = S.proposals[el.dataset.id];
      if (p.status === 'Draft') { p.status = 'Sent'; p.updated = 'Today'; save(); }
      const link = clientLink(p);
      const c = client(p.clientId);
      openSheet(`<div class="serif-h" style="font-size:26px;margin-top:0">Ready for ${esc(c.first)}</div>
        <div class="muted" style="font-size:14.5px;line-height:1.45">A secure link to this proposal. ${esc(c.first)} can approve, request changes, or message you from their phone.</div>
        <div class="linkbox" id="linkbox">${esc(link)}</div>
        <div class="btn-row"><button class="btn ghost" data-act="copy-link">Copy link</button><button class="btn primary grow" data-act="open-cv">Open client view</button></div>`);
      ui.sheetLink = link; ui.sheetPid = p.id;
      render(true);
    },
    'copy-link': () => { copy(ui.sheetLink); toast('Link copied'); },
    'open-cv': () => { closeSheet(); const p = S.proposals[ui.sheetPid]; go('#/p/' + p.id + '?i=' + p.items.join(',')); },
    approve: el => { const p = S.proposals[el.dataset.id]; p.status = 'Approved'; p.updated = 'Today'; save(); ui.approvedView = p.id; render(); },
    'cv-back': () => { ui.approvedView = null; render(); },
    'req-changes': el => openSheet(`<div class="serif-h" style="font-size:24px;margin-top:0">Request changes</div><div class="muted" style="font-size:14px">${esc(el.dataset.name)} will update the proposal and send it back.</div>
      <textarea style="width:100%;height:110px;margin:14px 0;border:1.5px solid #E3DDD3;border-radius:12px;padding:12px;font-size:15px;background:#fff;outline:none" placeholder="For example: could we add one more night in Kyoto?"></textarea>
      <button class="btn primary" data-act="sheet-done" data-msg="Sent to ${esc(el.dataset.name)}">Send to ${esc(el.dataset.name)}</button>`),
    'msg-adv': el => openSheet(`<div class="serif-h" style="font-size:24px;margin-top:0">Message ${esc(el.dataset.name)}</div>
      <textarea style="width:100%;height:110px;margin:14px 0;border:1.5px solid #E3DDD3;border-radius:12px;padding:12px;font-size:15px;background:#fff;outline:none" placeholder="Write a message"></textarea>
      <button class="btn primary" data-act="sheet-done" data-msg="Message sent to ${esc(el.dataset.name)}">Send</button>`),
    'sheet-done': el => { closeSheet(); toast(el.dataset.msg); },
    answer: el => { const q = ui.quiz[el.dataset.m]; if (q.checked) q.checked = false; q.ans[el.dataset.q] = +el.dataset.o; render(true); },
    'check-quiz': el => {
      const id = el.dataset.m, m = D.modules.find(x => x.id === id), q = ui.quiz[id];
      if (!m.quiz.every((_, i) => q.ans[i] != null)) return toast('Answer all three questions');
      q.checked = true;
      if (m.quiz.every((x, i) => q.ans[i] === x[2])) { S.lessons[id] = 100; save(); toast('Module complete'); }
      render(true);
    },
    retry: el => { ui.quiz[el.dataset.m].checked = false; render(true); },
    'feed-filter': el => { ui.feedFilter = el.dataset.f; render(true); },
    toast: el => toast(el.dataset.msg),
    advisor: el => setAdvisor(el.dataset.id),
    fab: () => { prefs.fab = !prefs.fab; savePrefs(); render(true); },
    reset: () => resetDemo(),
    'onb-provider': el => { ui.provider = el.dataset.p; go('#/connect'); },
    'onb-extra': el => { ui.extras[el.dataset.k] = !ui.extras[el.dataset.k]; render(true); },
    'onb-allow': () => go('#/setup'),
    'onb-skip': () => go('#/ready'),
    'onb-finish': () => { S.onboarded = true; save(); go('#/today'); },
    replay: () => { closeSheet(); go('#/welcome'); },
    social: el => {
      const c = client(el.dataset.id), [n, h] = c.social[+el.dataset.i];
      const seen = c.signals.filter(s => s.src === n);
      openSheet(`<div class="row"><span class="soc-big soc-${n.toLowerCase()}">${SOC_ICON[n]}</span><div><div style="font-weight:600;font-size:17px">${esc(h)}</div><div class="muted" style="font-size:13.5px">${n} · ${esc(c.name)}</div></div></div>
        <div class="label section-title">What Blackbook noticed</div>
        <div class="card">${seen.length ? seen.map(s => `<div class="signal"><span class="pill blue">${esc(s.date)}</span><div>${esc(s.text)}</div></div>`).join('') : `<div class="muted" style="font-size:14.5px">No new activity in the last 30 days.</div>`}</div>
        <div class="muted" style="font-size:13px;margin:12px 0 14px;line-height:1.45">Posts, saves, and life events from connected social accounts show up as signals on Today.</div>
        <button class="btn primary" data-act="sheet-done" data-msg="Opens ${n} in the full app">Open in ${n}</button>`);
    },
    'new-prop': () => {
      openSheet(`<div class="serif-h" style="font-size:26px;margin-top:0">New proposal</div><div class="muted" style="font-size:14px">Choose a client to start building.</div>
        <div class="search" style="margin:14px 0 10px">${I.search}<input id="np-search" placeholder="Search clients" autocomplete="off"></div><div id="np-list" class="stack"></div>`);
      const list = $('#np-list'), inp = $('#np-search');
      const draw = () => {
        const s = inp.value.trim().toLowerCase();
        const cs = D.clients.filter(c => !s || c.name.toLowerCase().includes(s));
        list.innerHTML = cs.map(c => { const m = moment(c.id); return `<div class="card client-row pressable" data-act="np-pick" data-id="${c.id}"><div class="avatar sm" style="background:${c.color}">${c.initials}</div><div style="flex:1;min-width:0"><b style="font-weight:600">${esc(c.name)}</b><div class="meta">${m ? 'Suggested: ' + esc(m.suggest) : 'Last trip: ' + esc(c.lastTrip)}</div></div>${I.chev}</div>`; }).join('') || '<div class="empty">No clients match.</div>';
      };
      inp.addEventListener('input', draw); draw();
    },
    'pod-play': () => { ui.playing = !ui.playing; if (ui.playing) toast('Playing Beyond (demo preview)'); render(true); },
    'scroll-rank': () => { const el = $('#leaderboard'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    'np-pick': el => { closeSheet(); ui.builder = { clientId: el.dataset.id, cat: 'Hotels', sel: [] }; go('#/builder/' + el.dataset.id); }
  };
  function captureEdit() { const b = $('#bubble'); if (b && ui.editing) ui.edits[b.dataset.ck] = b.innerText; }
  function saveProposal(clientId, status) {
    const pid = S.advisor + '-' + clientId;
    const prev = S.proposals[pid];
    S.proposals[pid] = { id: pid, advisor: S.advisor, clientId, status, items: ui.builder.sel.slice(), updated: 'Today', custom: prev && prev.custom };
    save(); return pid;
  }
  function clientLink(p) { return location.origin + location.pathname + '#/p/' + p.id + '?i=' + p.items.join(','); }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    fallbackCopy(text);
  }
  function fallbackCopy(text) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} t.remove(); }
  function setAdvisor(id) { S.advisor = id; ui.builder = null; save(); toast('Signed in as ' + D.advisors[id].name); render(true); }
  function resetDemo() {
    S = seedState(); save();
    Object.assign(ui, { typed: {}, edits: {}, channel: {}, editing: false, builder: null, clientQuery: '', tripsOpen: {}, quiz: {}, feedFilter: 'All', approvedView: null });
    closeSheet(); toast('Demo reset'); go('#/welcome');
  }

  /* ================= Screen notes ================= */
  function noteFor(key) { return Object.assign({}, (window.BB_NOTES || {})[key] || { title: '', why: '', points: [] }, notesOverride[key] || {}); }
  function notesBody(key, editing) {
    const n = noteFor(key);
    if (editing) return `<label>Title</label><input id="n-title" value="${esc(n.title)}">
      <label>What and why</label><textarea id="n-why" rows="6">${esc(n.why)}</textarea>
      <label>What to point out (one per line)</label><textarea id="n-points" rows="5">${esc((n.points || []).join('\n'))}</textarea>
      <div class="tools"><button class="dark" data-nact="save">Save</button><button data-nact="cancel">Cancel</button>${notesOverride[key] ? '<button data-nact="revert">Restore original</button>' : ''}</div>`;
    return `<h2>${esc(n.title)}</h2><p class="why">${esc(n.why)}</p>
      ${n.points && n.points.length ? `<div class="label">What to point out</div><ul>${n.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      <div class="tools"><button class="dark" data-nact="edit">Edit notes</button><button data-nact="export">Export notes</button></div>`;
  }
  function renderNotes(key) {
    ui.noteKey = key;
    const panel = $('#notes');
    const a = adv();
    panel.innerHTML = `<div class="label">Screen notes${notesOverride[key] ? ' · edited' : ''}</div>${notesBody(key, ui.notesEdit)}
      <div class="presenter"><div class="label">Presenter controls</div>
        <div class="seg2">${Object.values(D.advisors).map(x => `<button class="${x.id === a.id ? 'on' : ''}" data-nact="advisor" data-id="${x.id}">${x.first} · ${x.voice.channel}</button>`).join('')}</div>
        <div class="tools" style="margin-top:10px"><button data-nact="signup">Show signup</button><button data-nact="share">Copy demo link</button><button data-nact="reset">Reset demo</button></div>
        <div class="small">Edits to notes are saved in this browser. Use Export notes and paste the result into explanations.js to make them permanent for everyone.</div></div>`;
    const fab = $('#notes-fab'); fab.classList.toggle('off', !prefs.fab);
  }
  function notesAction(act, el, inSheet) {
    const key = ui.noteKey;
    const rerender = () => { renderNotes(key); if (inSheet) openNotesSheet(); };
    if (act === 'edit') { ui.notesEdit = true; rerender(); }
    else if (act === 'cancel') { ui.notesEdit = false; rerender(); }
    else if (act === 'save') {
      const root = inSheet ? $('#sheet-root') : $('#notes');
      notesOverride[key] = { title: root.querySelector('#n-title').value.trim(), why: root.querySelector('#n-why').value.trim(), points: root.querySelector('#n-points').value.split('\n').map(s => s.trim()).filter(Boolean) };
      saveNotes(); ui.notesEdit = false; rerender(); toast('Notes saved');
    } else if (act === 'revert') { delete notesOverride[key]; saveNotes(); ui.notesEdit = false; rerender(); toast('Original notes restored'); }
    else if (act === 'export') {
      const all = {}; Object.keys(Object.assign({}, window.BB_NOTES, notesOverride)).forEach(k => { all[k] = noteFor(k); });
      const out = 'window.BB_NOTES = ' + JSON.stringify(all, null, 2) + ';\n';
      copy(out);
      openSheet(`<div class="serif-h" style="font-size:24px;margin-top:0">Export notes</div><div class="muted" style="font-size:14px;line-height:1.45">Copied. Paste this over the contents of explanations.js in the repo so everyone sees your notes.</div>
        <textarea readonly style="width:100%;height:260px;margin-top:12px;font-family:ui-monospace,monospace;font-size:11.5px;border-radius:12px;border:1.5px solid #E3DDD3;padding:10px">${esc(out)}</textarea>`);
    } else if (act === 'advisor') setAdvisor(el.dataset.id);
    else if (act === 'share') { copy(location.origin + location.pathname); toast('Demo link copied'); }
    else if (act === 'reset') resetDemo();
    else if (act === 'signup') go('#/welcome');
  }
  function openNotesSheet() { openSheet(`<div class="notes-sheet"><div class="label">Screen notes</div>${notesBody(ui.noteKey, ui.notesEdit).replace('class="why"', '')}</div>`); }

  /* ================= Events ================= */
  document.addEventListener('click', e => {
    const n = e.target.closest('[data-nact]');
    if (n) { e.preventDefault(); return notesAction(n.dataset.nact, n, !!n.closest('#sheet-root')); }
    if (e.target.closest('#notes-fab')) { ui.notesEdit = false; return openNotesSheet(); }
    const a = e.target.closest('[data-act]');
    const nav = e.target.closest('[data-nav]');
    const bk = e.target.closest('[data-back]');
    if (ui.editing && e.target.closest('#bubble')) return;
    // the innermost target wins
    const pick = [a, nav, bk].filter(Boolean).sort((x, y) => (x.contains(y) ? 1 : y.contains(x) ? -1 : 0))[0];
    if (!pick) return;
    e.preventDefault();
    if (pick === a) return A[a.dataset.act] && A[a.dataset.act](a, e);
    if (pick === nav) { if (nav.closest('#sheet-root')) closeSheet(); return go(nav.dataset.nav); }
    if (pick === bk) return back(bk.dataset.back);
  });
  window.addEventListener('hashchange', () => { closeSheet(); render(); });
  window.addEventListener('storage', e => { if (e.key === SKEY) { S = load(SKEY, seedState); render(true); } if (e.key === NKEY) { notesOverride = load(NKEY, () => ({})); render(true); } });

  if (!S.onboarded && (!location.hash || location.hash === '#/' || location.hash === '#/today')) location.replace('#/welcome');
  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
