/* ==========================================================================
   Dear Us — Client-side State, Persistence & Interactions
   All data is saved privately in localStorage under STORAGE_KEY.
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'dear_us_journal_v1';

  const WRITING_PROMPTS = [
    'What small ordinary moment from this week made you feel quietly grateful for us?',
    'Describe a sound, scent, or song that immediately reminds you of me.',
    'Write about a day you wish we could live through one more time, exactly as it happened.',
    'What is something I do without noticing that you secretly love?',
    'Where do you picture us waking up on an ordinary Sunday five years from now?',
    'What promise do you want to keep for the two of us this coming season?',
    'Tell me about the exact moment you knew you felt truly at home with me.',
    'If we packed two overnight bags tonight with no plan, where would you drive us?',
    'What tiny habit or ritual of ours should we protect no matter how busy life gets?',
    'Write a note to the version of us opening this letter on our next anniversary.'
  ];

  /* Seed journal — heartfelt keepsakes the user can edit, replace, or delete */
  function createDefaultState() {
    const today = new Date();
    const nextYear = today.getFullYear() + 1;
    const futureCapsuleDate = new Date(today.getFullYear() + 1, 9, 14); // Next Oct 14
    const nextSpringTrip = new Date(today.getFullYear() + (today.getMonth() >= 4 ? 1 : 0), 4, 18);
    const upcomingAnniv = getNextAnniversaryDate('2023-10-14');

    return {
      profile: {
        partnerA: 'Clara',
        partnerB: 'Julian',
        anniversary: '2023-10-14',
        tagline:
          'A quiet, linen-bound place on the internet for the letters we write, the mornings we want to remember, and the days we are still counting down to.'
      },
      letters: [
        {
          id: 'ltr-1',
          title: 'Two Cups Before the City Wakes Up',
          from: 'Clara',
          to: 'Julian',
          category: 'everyday',
          date: '2026-11-12',
          unlockDate: '',
          location: 'Corner café on Mercer St.',
          closing: 'Still smiling about the croissant,',
          favorite: true,
          opened: true,
          body:
            'I wanted to write this down while I still remember how the light looked across your hands this morning.\n\nWe didn\u2019t talk about anything urgent. We didn\u2019t check our calendars or solve a single errand. You just slid the warm mug closer to me, squinted into the window glare, and listened while I talked about a book I hadn\u2019t even finished yet.\n\nI used to think big love was made out of grand announcements. Lately I think it\u2019s mostly this: the quiet ease of sitting across from someone and never needing to hurry the morning along.\n\nThank you for making ordinary Thursdays feel worth saving.'
        },
        {
          id: 'ltr-2',
          title: 'On Turning Three Years Into a Home',
          from: 'Julian',
          to: 'Clara',
          category: 'milestone',
          date: '2026-10-14',
          unlockDate: '',
          location: 'Our kitchen table',
          closing: 'Yours in every season,',
          favorite: true,
          opened: true,
          body:
            'Three years ago we were still figuring out which streets led back to the station and whether you really preferred window seats.\n\nNow I know you keep your favorite cardigan draped over the dining chair, that you always laugh half a second before the punchline of your own stories, and that no matter how far we wander, you somehow turn every room we share into the calmest place I have ever been.\n\nIf the next thirty years look anything like the patience, warmth, and stubborn kindness of these first three, I will spend the rest of my life grateful that it rained the night we met.'
        },
        {
          id: 'ltr-3',
          title: 'For Our Next Anniversary Morning',
          from: 'Clara',
          to: 'Julian',
          category: 'capsule',
          date: '2026-10-15',
          unlockDate: toISODate(futureCapsuleDate),
          location: 'Sealed on a Sunday afternoon',
          closing: 'With love from last autumn,',
          favorite: false,
          opened: false,
          body:
            'Happy anniversary, future us.\n\nRight now there is a mug of Earl Grey beside my keyboard, dried eucalyptus in the stoneware pitcher, and our playlist humming from the hallway speaker.\n\nI hope this year gave you both at least a dozen slow mornings, one trip where you got happily lost, and the courage to keep choosing the life that actually feels good\u2014not just the one that looks busy.\n\nPut the kettle on and read this out loud.'
        },
        {
          id: 'ltr-4',
          title: 'Things I Never Want to Forget About You',
          from: 'Julian',
          to: 'Clara',
          category: 'everyday',
          date: '2026-09-02',
          unlockDate: '',
          location: 'Late train home',
          closing: 'Always in your corner,',
          favorite: false,
          opened: true,
          body:
            'A short list written while watching streetlights blur past the train window:\n\n1. The way you save postcards from places we haven\u2019t even left yet.\n2. How you hum softly while chopping garlic.\n3. The earnest little pause you take before giving honest advice.\n4. That you still grab my coat sleeve whenever we cross a crowded street.\n\nI know we\u2019ll change in a hundred quiet ways over the years. I just hope you always know how closely I am paying attention.'
        }
      ],
      milestones: [
        {
          id: 'ms-1',
          date: '2023-10-14',
          tag: 'First',
          title: 'The Rainstorm & the Second Coffee',
          location: 'Oakwood Bookshop',
          note:
            'What was supposed to be a quick forty-minute coffee stretched past closing time because neither of us wanted to open an umbrella first.'
        },
        {
          id: 'ms-2',
          date: '2024-04-21',
          tag: 'Travel',
          title: 'Our First Weekend by the Coast',
          location: 'Carmel-by-the-Sea',
          note:
            'Windows rolled down, terrible car karaoke, a roll of Portra 400 film, and watching the tide erase our footprints at golden hour.'
        },
        {
          id: 'ms-3',
          date: '2025-01-11',
          tag: 'Home',
          title: 'Keys to Apartment 4B',
          location: 'Eastside Walk-up',
          note:
            'We ate takeout pasta on two folded moving boxes beside a single floor lamp and agreed it was the best dining room we had ever seen.'
        },
        {
          id: 'ms-4',
          date: '2025-10-19',
          tag: 'Everyday',
          title: 'The Quiet Autumn Orchard Picnic',
          location: 'Millbrook Meadows',
          note:
            'Brought way too many figs, a borrowed woven blanket, and zero cell reception. Stayed until the shadows turned the trees amber.'
        }
      ],
      memories: [
        {
          id: 'mem-1',
          src: 'assets/memory-coffee.jpg',
          caption: 'Slow Sunday espresso & half-written postcards',
          date: '2026-11-12',
          location: 'Mercer St. Café',
          story:
            'The sheer curtains caught the morning light just right. We promised to leave our phones inside our coats until both mugs were empty.',
          favorite: true
        },
        {
          id: 'mem-2',
          src: 'assets/memory-beach.jpg',
          caption: 'Barefoot along the tide line at golden hour',
          date: '2026-07-19',
          location: 'Carmel Coast',
          story:
            'The water was colder than either of us admitted, and the sky stayed peach for twenty whole minutes after the sun went under.',
          favorite: true
        },
        {
          id: 'mem-3',
          src: 'assets/memory-picnic.jpg',
          caption: 'Late October picnic under the old oak',
          date: '2025-10-19',
          location: 'Millbrook Meadows',
          story:
            'Sparkling lemonade, ripe figs, wildflowers from the roadside stall, and our last roll of film before winter rolled in.',
          favorite: false
        }
      ],
      countdowns: [
        {
          id: 'cd-1',
          title: 'Our Next Anniversary',
          date: toISODate(upcomingAnniv),
          note: 'Dinner somewhere candlelit & unsealing our time capsule.'
        },
        {
          id: 'cd-2',
          title: 'Spring Train Trip Together',
          date: toISODate(nextSpringTrip),
          note: 'Two window seats, one paperback each, and no alarm clocks.'
        },
        {
          id: 'cd-3',
          title: 'First Evening With Our Printed Book',
          date: `${nextYear}-02-14`,
          note: 'Print our favorite letters and bind Volume I.'
        }
      ],
      promises: [
        { id: 'pr-1', text: 'Write each other one honest letter every autumn', category: 'Tradition', done: true },
        { id: 'pr-2', text: 'Take an overnight train somewhere we have never been', category: 'Travel', done: false },
        { id: 'pr-3', text: 'Print & frame our favorite analog photo strip', category: 'Home', done: true },
        { id: 'pr-4', text: 'Always say goodnight without holding onto small frustrations', category: 'Promise', done: false },
        { id: 'pr-5', text: 'Cook a homemade Sunday soup from scratch with jazz playing', category: 'Tradition', done: false },
        { id: 'pr-6', text: 'Keep a tiny herb garden alive on our sunny windowsill', category: 'Home', done: false }
      ]
    };
  }

  /* ==========================================================================
     State & Helpers
     ========================================================================== */
  let state = loadState();
  let activeLetterFilter = 'all';
  let letterSearchQuery = '';
  let timelineSortAsc = true;
  let promptIndex = 0;
  let currentReadLetterId = null;
  let currentLightboxIndex = -1;
  let uploadedMemoryDataUrl = '';
  let pendingConfirmCallback = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function uid(prefix = 'id') {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function toISODate(d) {
    const dt = d instanceof Date ? d : new Date(d);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseLocalDate(isoStr) {
    if (!isoStr) return new Date();
    const [y, m, d] = isoStr.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function formatReadableDate(isoStr) {
    if (!isoStr) return '';
    const d = parseLocalDate(isoStr);
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }

  function formatShortDate(isoStr) {
    if (!isoStr) return '';
    const d = parseLocalDate(isoStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function daysUntil(isoStr) {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = parseLocalDate(isoStr);
    const diffMs = target.getTime() - todayStart.getTime();
    return Math.round(diffMs / 86400000);
  }

  function getNextAnniversaryDate(annivIso) {
    const base = parseLocalDate(annivIso);
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let next = new Date(now.getFullYear(), base.getMonth(), base.getDate());
    if (next < todayStart) {
      next = new Date(now.getFullYear() + 1, base.getMonth(), base.getDate());
    }
    return next;
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...createDefaultState(),
        ...parsed,
        profile: { ...createDefaultState().profile, ...(parsed.profile || {}) }
      };
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      toast('Storage is almost full — try a smaller photo or export a backup.');
    }
  }

  function toast(message) {
    const stack = $('#toast-stack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add('toast-out');
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  /* ==========================================================================
     Modals & Confirm Dialog
     ========================================================================== */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(el) {
    if (typeof el === 'string') el = document.getElementById(el);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (!$$('.modal-backdrop.open').length) {
      document.body.style.overflow = '';
    }
  }

  function closeAllModals() {
    $$('.modal-backdrop.open').forEach((m) => closeModal(m));
  }

  function askConfirm(title, message, okLabel, onConfirm) {
    $('#confirm-title').textContent = title;
    $('#confirm-message').textContent = message;
    $('#confirm-ok-btn').textContent = okLabel || 'Confirm';
    pendingConfirmCallback = onConfirm;
    openModal('confirm-modal');
  }

  /* ==========================================================================
     Renderers
     ========================================================================== */
  function renderProfileAndHero() {
    const { partnerA, partnerB, anniversary, tagline } = state.profile;
    const annivDate = parseLocalDate(anniversary);
    const estYear = annivDate.getFullYear();
    const monthYear = annivDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    $('#couple-eyebrow').textContent = `${partnerA} & ${partnerB} \u00B7 Est. ${monthYear}`;
    $('#hero-tagline').textContent = tagline;
    $('#anniversary-display').textContent = `Anniversary: ${formatReadableDate(anniversary)}`;
    $('#stamp-year').textContent = String(estYear);
    $('#footer-dedication').textContent = `Kept privately for ${partnerA} & ${partnerB}.`;

    updateTogetherCounter();
    renderFooterStats();
  }

  function updateTogetherCounter() {
    const start = parseLocalDate(state.profile.anniversary);
    const now = new Date();

    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    if (years < 0) {
      years = 0; months = 0; days = 0;
    }

    const hours = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');

    $('#cnt-years').textContent = String(years);
    $('#cnt-months').textContent = String(months);
    $('#cnt-days').textContent = String(days);
    $('#cnt-hours').textContent = hours;
    $('#cnt-mins').textContent = mins;
    $('#cnt-secs').textContent = secs;

    const nextAnniv = getNextAnniversaryDate(state.profile.anniversary);
    const dLeft = daysUntil(toISODate(nextAnniv));
    const pill = $('#next-anniv-pill');
    if (dLeft === 0) {
      pill.textContent = 'Happy Anniversary today!';
    } else if (dLeft === 1) {
      pill.textContent = 'Anniversary is tomorrow';
    } else {
      pill.textContent = `Next anniversary in ${dLeft} days`;
    }
  }

  function renderFooterStats() {
    const kept = state.promises.filter((p) => p.done).length;
    $('#footer-stats').textContent =
      `${state.letters.length} ${state.letters.length === 1 ? 'letter' : 'letters'} \u00B7 ` +
      `${state.milestones.length} ${state.milestones.length === 1 ? 'milestone' : 'milestones'} \u00B7 ` +
      `${state.memories.length} ${state.memories.length === 1 ? 'memory' : 'memories'} \u00B7 ` +
      `${kept} ${kept === 1 ? 'promise' : 'promises'} kept`;
  }

  function isCapsuleSealed(letter) {
    if (letter.category !== 'capsule') return false;
    if (letter.opened) return false;
    return true;
  }

  function renderLetters() {
    const grid = $('#letters-grid');
    const query = letterSearchQuery.trim().toLowerCase();

    const filtered = state.letters
      .filter((l) => {
        if (activeLetterFilter === 'favorites') return l.favorite;
        if (activeLetterFilter !== 'all') return l.category === activeLetterFilter;
        return true;
      })
      .filter((l) => {
        if (!query) return true;
        const hay = `${l.title} ${l.from} ${l.to} ${l.location || ''} ${isCapsuleSealed(l) ? '' : l.body}`.toLowerCase();
        return hay.includes(query);
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No letters here yet</h3>
          <p>Try a different filter, or sit down and write a quiet note for each other.</p>
          <button class="btn btn-primary btn-sm" id="empty-new-letter" type="button">Write a Letter</button>
        </div>
      `;
      $('#empty-new-letter')?.addEventListener('click', () => openLetterComposer());
      return;
    }

    const catLabels = {
      everyday: 'Everyday',
      milestone: 'Milestone',
      capsule: 'Time Capsule'
    };

    grid.innerHTML = filtered
      .map((l) => {
        const sealed = isCapsuleSealed(l);
        const tagClass = `tag-${l.category || 'everyday'}`;
        if (sealed) {
          const daysLeft = l.unlockDate ? daysUntil(l.unlockDate) : 0;
          const ready = daysLeft <= 0;
          const statusText = ready
            ? 'Ready to unseal'
            : `Opens in ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} \u00B7 ${formatShortDate(l.unlockDate)}`;

          return `
            <article class="letter-card is-sealed" data-letter-id="${escapeHTML(l.id)}" tabindex="0" role="button" aria-label="Sealed time capsule: ${escapeHTML(l.title)}">
              <div class="envelope-flap" aria-hidden="true"></div>
              <span class="tag ${tagClass}">Time Capsule</span>
              <button class="wax-seal-btn ${ready ? 'unlocked' : ''}" type="button" data-action="unseal" aria-label="Break wax seal">
                DU
              </button>
              <h3 class="letter-card-title">${escapeHTML(l.title)}</h3>
              <p class="sealed-status ${ready ? 'sealed-ready' : ''}">${escapeHTML(statusText)}</p>
              <p class="sealed-hint">From ${escapeHTML(l.from)} to ${escapeHTML(l.to)}</p>
            </article>
          `;
        }

        const snippet = l.body.replace(/\s+/g, ' ').trim();
        return `
          <article class="letter-card" data-letter-id="${escapeHTML(l.id)}" tabindex="0" role="button" aria-label="Read letter: ${escapeHTML(l.title)}">
            <div class="letter-card-top">
              <span class="tag ${tagClass}">${escapeHTML(catLabels[l.category] || 'Everyday')}</span>
              <span class="letter-card-date">${escapeHTML(formatShortDate(l.date))}</span>
            </div>
            <h3 class="letter-card-title">${escapeHTML(l.title)}</h3>
            <p class="letter-card-excerpt">${escapeHTML(snippet)}</p>
            <div class="letter-card-foot">
              <span class="letter-card-from">&mdash; ${escapeHTML(l.from)}</span>
              <button class="fav-heart-btn ${l.favorite ? 'active' : ''}" type="button" data-action="fav" title="${l.favorite ? 'Remove from saved' : 'Save letter'}" aria-label="Toggle favorite">
                ${l.favorite ? '\u2665' : '\u2661'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderTimeline() {
    const list = $('#timeline-list');
    const items = [...state.milestones].sort((a, b) =>
      timelineSortAsc ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)
    );
    $('#timeline-sort-label').textContent = timelineSortAsc ? 'Chronological' : 'Newest first';

    if (!items.length) {
      list.innerHTML = `
        <div class="empty-state">
          <h3>Your timeline is waiting</h3>
          <p>Add the day you met, your first trip, or a small moment you never want to forget.</p>
          <button class="btn btn-secondary btn-sm" id="empty-add-milestone" type="button">Add Milestone</button>
        </div>
      `;
      $('#empty-add-milestone')?.addEventListener('click', () => openMilestoneModal());
      return;
    }

    list.innerHTML = items
      .map(
        (m) => `
        <div class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <article class="timeline-card">
            <div class="timeline-meta">
              <span class="timeline-date">${escapeHTML(formatReadableDate(m.date))}</span>
              <span class="timeline-tag">${escapeHTML(m.tag || 'Chapter')}</span>
            </div>
            <h3 class="timeline-title">${escapeHTML(m.title)}</h3>
            <p class="timeline-note">${escapeHTML(m.note)}</p>
            <div class="timeline-foot">
              <span>${m.location ? `\u25CB ${escapeHTML(m.location)}` : ''}</span>
              <div class="inline-actions">
                <button class="inline-action-btn" data-edit-milestone="${escapeHTML(m.id)}" type="button">Edit</button>
                <button class="inline-action-btn delete" data-del-milestone="${escapeHTML(m.id)}" type="button">Delete</button>
              </div>
            </div>
          </article>
        </div>
      `
      )
      .join('');
  }

  function renderMemories() {
    const grid = $('#memories-grid');
    if (!state.memories.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No photographs pinned yet</h3>
          <p>Upload snapshots from your phone or camera to build your Polaroid wall.</p>
          <button class="btn btn-primary btn-sm" id="empty-add-memory" type="button">Add Memory</button>
        </div>
      `;
      $('#empty-add-memory')?.addEventListener('click', () => openMemoryModal());
      return;
    }

    grid.innerHTML = state.memories
      .map(
        (m, idx) => `
        <figure class="polaroid-card" data-memory-idx="${idx}" tabindex="0" role="button" aria-label="View memory: ${escapeHTML(m.caption)}">
          <span class="polaroid-tape" aria-hidden="true"></span>
          <div class="polaroid-img-wrap">
            <img class="polaroid-img" src="${escapeHTML(m.src)}" alt="${escapeHTML(m.caption)}" loading="lazy" />
            <button class="polaroid-fav ${m.favorite ? 'active' : ''}" data-mem-fav="${escapeHTML(m.id)}" type="button" aria-label="Toggle favorite">
              ${m.favorite ? '\u2665' : '\u2661'}
            </button>
          </div>
          <figcaption class="polaroid-caption">${escapeHTML(m.caption)}</figcaption>
          <div class="polaroid-meta">${escapeHTML(formatShortDate(m.date))}${m.location ? ` &middot; ${escapeHTML(m.location)}` : ''}</div>
        </figure>
      `
      )
      .join('');
  }

  function renderCountdowns() {
    const list = $('#countdowns-list');
    const items = [...state.countdowns].sort((a, b) => a.date.localeCompare(b.date));

    if (!items.length) {
      list.innerHTML = `
        <div class="empty-state" style="padding: 28px 16px;">
          <p style="margin-bottom: 10px;">No upcoming dates added yet.</p>
          <button class="btn btn-ghost btn-sm" id="empty-add-cd" type="button">+ Add a date</button>
        </div>
      `;
      $('#empty-add-cd')?.addEventListener('click', () => openCountdownModal());
      return;
    }

    list.innerHTML = items
      .map((c) => {
        const d = daysUntil(c.date);
        const isPast = d < 0;
        const absDays = Math.abs(d);
        const numLabel = d === 0 ? 'Today' : String(absDays);
        const subLabel = d === 0 ? 'is here' : isPast ? 'days ago' : absDays === 1 ? 'day left' : 'days left';
        return `
          <div class="countdown-card">
            <div class="countdown-badge ${isPast ? 'is-past' : ''}">
              <span class="countdown-days-num">${numLabel}</span>
              <span class="countdown-days-lbl">${subLabel}</span>
            </div>
            <div class="countdown-body">
              <h3 class="countdown-title">${escapeHTML(c.title)}</h3>
              <div class="countdown-date-str">${escapeHTML(formatReadableDate(c.date))}</div>
              ${c.note ? `<p class="countdown-note">${escapeHTML(c.note)}</p>` : ''}
            </div>
            <div class="inline-actions">
              <button class="inline-action-btn" data-edit-cd="${escapeHTML(c.id)}" type="button">Edit</button>
              <button class="inline-action-btn delete" data-del-cd="${escapeHTML(c.id)}" type="button">&times;</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderPromises() {
    const list = $('#promises-list');
    const kept = state.promises.filter((p) => p.done).length;
    $('#promises-progress').textContent = `${kept} / ${state.promises.length} kept`;

    if (!state.promises.length) {
      list.innerHTML = `<li class="promise-item" style="justify-content:center;color:var(--ink-faint);font-size:13.5px;">Add your first someday idea or promise above.</li>`;
      return;
    }

    list.innerHTML = state.promises
      .map(
        (p) => `
        <li class="promise-item ${p.done ? 'done' : ''}">
          <input class="promise-check" type="checkbox" ${p.done ? 'checked' : ''} data-toggle-promise="${escapeHTML(p.id)}" aria-label="Mark promise complete" />
          <span class="promise-text">${escapeHTML(p.text)}</span>
          <span class="promise-cat">${escapeHTML(p.category || 'Promise')}</span>
          <button class="promise-del" type="button" data-del-promise="${escapeHTML(p.id)}" aria-label="Remove promise">&times;</button>
        </li>
      `
      )
      .join('');
  }

  function renderAll() {
    renderProfileAndHero();
    renderLetters();
    renderTimeline();
    renderMemories();
    renderCountdowns();
    renderPromises();
  }

  /* ==========================================================================
     Letter Reading & Composer
     ========================================================================== */
  function openReadLetter(id) {
    const letter = state.letters.find((l) => l.id === id);
    if (!letter) return;

    if (isCapsuleSealed(letter)) {
      const daysLeft = letter.unlockDate ? daysUntil(letter.unlockDate) : 0;
      if (daysLeft > 0) {
        askConfirm(
          'Break the wax seal early?',
          `This time capsule is meant to open on ${formatReadableDate(letter.unlockDate)} (${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} from now). Would you still like to unseal it now?`,
          'Break Seal',
          () => {
            letter.opened = true;
            saveState();
            renderLetters();
            toast('Wax seal broken.');
            showStationery(letter);
          }
        );
      } else {
        letter.opened = true;
        saveState();
        renderLetters();
        toast('Time capsule unsealed!');
        showStationery(letter);
      }
      return;
    }

    showStationery(letter);
  }

  function showStationery(letter) {
    currentReadLetterId = letter.id;
    const catLabels = { everyday: 'Everyday', milestone: 'Milestone', capsule: 'Time Capsule' };
    const catTag = $('#read-letter-category');
    catTag.textContent = catLabels[letter.category] || 'Everyday';
    catTag.className = `tag tag-${letter.category || 'everyday'}`;

    $('#read-letter-date').textContent = formatReadableDate(letter.date);
    $('#read-letter-title').textContent = letter.title;
    $('#read-letter-salutation').textContent = `Dear ${letter.to},`;
    $('#read-letter-body').textContent = letter.body;
    $('#read-letter-closing').textContent = letter.closing || 'Always yours,';
    $('#read-letter-from').textContent = letter.from;
    $('#read-letter-location').textContent = letter.location ? `Written at ${letter.location}` : '';

    updateReadFavBtn(letter.favorite);
    openModal('read-letter-modal');
  }

  function updateReadFavBtn(isFav) {
    const btn = $('#read-fav-btn');
    btn.innerHTML = `${isFav ? '\u2665' : '\u2661'} <span>${isFav ? 'Saved' : 'Save'}</span>`;
  }

  function openLetterComposer(opts = {}) {
    const form = $('#letter-form');
    form.reset();
    const editing = opts.letter || null;
    $('#letter-id').value = editing ? editing.id : '';
    $('#letter-form-heading').textContent = editing ? 'Edit Letter' : 'Write a Letter';
    $('#letter-submit-btn').textContent = editing ? 'Save Changes' : 'Seal & Keep Letter';

    $('#letter-title').value = editing ? editing.title : opts.title || '';
    $('#letter-from').value = editing ? editing.from : state.profile.partnerA;
    $('#letter-to').value = editing ? editing.to : state.profile.partnerB;
    $('#letter-category').value = editing ? editing.category : 'everyday';
    $('#letter-date').value = editing ? editing.date : toISODate(new Date());
    $('#letter-unlock-date').value = editing ? editing.unlockDate || '' : '';
    $('#letter-location').value = editing ? editing.location || '' : '';
    $('#letter-body').value = editing ? editing.body : opts.body || '';
    $('#letter-closing').value = editing ? editing.closing || '' : 'Always yours,';

    syncCapsuleDateVisibility();
    openModal('letter-form-modal');
    setTimeout(() => $('#letter-title').focus(), 120);
  }

  function syncCapsuleDateVisibility() {
    const isCapsule = $('#letter-category').value === 'capsule';
    const unlockInput = $('#letter-unlock-date');
    unlockInput.parentElement.style.opacity = isCapsule ? '1' : '0.55';
    if (isCapsule && !unlockInput.value) {
      const d = new Date();
      d.setMonth(d.getMonth() + 6);
      unlockInput.value = toISODate(d);
    }
  }

  /* ==========================================================================
     Milestones, Memories, Countdowns Modals
     ========================================================================== */
  function openMilestoneModal(ms = null) {
    $('#milestone-form').reset();
    $('#milestone-id').value = ms ? ms.id : '';
    $('#milestone-form-heading').textContent = ms ? 'Edit Milestone' : 'Add Milestone';
    $('#milestone-title').value = ms ? ms.title : '';
    $('#milestone-date').value = ms ? ms.date : toISODate(new Date());
    $('#milestone-tag').value = ms ? ms.tag : 'Milestone';
    $('#milestone-location').value = ms ? ms.location || '' : '';
    $('#milestone-note').value = ms ? ms.note : '';
    openModal('milestone-form-modal');
  }

  function openMemoryModal(mem = null) {
    $('#memory-form').reset();
    uploadedMemoryDataUrl = '';
    $('#memory-id').value = mem ? mem.id : '';
    $('#memory-form-heading').textContent = mem ? 'Edit Memory' : 'Add Memory';
    $('#memory-caption').value = mem ? mem.caption : '';
    $('#memory-date').value = mem ? mem.date : toISODate(new Date());
    $('#memory-location').value = mem ? mem.location || '' : '';
    $('#memory-story').value = mem ? mem.story || '' : '';

    if (mem && mem.src) {
      if (mem.src.startsWith('data:')) {
        uploadedMemoryDataUrl = mem.src;
        showMemoryPreview(mem.src);
      } else {
        $('#memory-url').value = mem.src;
        showMemoryPreview(mem.src);
      }
    } else {
      clearMemoryPreview();
    }
    openModal('memory-form-modal');
  }

  function showMemoryPreview(src) {
    $('#memory-preview-img').src = src;
    $('#memory-preview-wrap').classList.remove('hidden');
    $('#memory-upload-prompt').classList.add('hidden');
  }

  function clearMemoryPreview() {
    uploadedMemoryDataUrl = '';
    $('#memory-preview-img').src = '';
    $('#memory-preview-wrap').classList.add('hidden');
    $('#memory-upload-prompt').classList.remove('hidden');
    $('#memory-file').value = '';
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1200;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function openLightbox(index) {
    if (!state.memories.length) return;
    currentLightboxIndex = (index + state.memories.length) % state.memories.length;
    const m = state.memories[currentLightboxIndex];
    $('#lb-img').src = m.src;
    $('#lb-img').alt = m.caption;
    $('#lb-date').textContent = formatReadableDate(m.date);
    $('#lb-location').textContent = m.location || '';
    $('#lb-caption').textContent = m.caption;
    $('#lb-story').textContent = m.story || 'No back-of-photo note yet.';
    $('#lb-fav-btn').innerHTML = `${m.favorite ? '\u2665' : '\u2661'} <span>${m.favorite ? 'Saved' : 'Favorite'}</span>`;
    openModal('lightbox-modal');
  }

  function openCountdownModal(cd = null) {
    $('#countdown-form').reset();
    $('#countdown-id').value = cd ? cd.id : '';
    $('#countdown-form-heading').textContent = cd ? 'Edit Countdown' : 'Add Countdown Date';
    $('#countdown-title').value = cd ? cd.title : '';
    $('#countdown-date').value = cd ? cd.date : toISODate(new Date(Date.now() + 30 * 86400000));
    $('#countdown-note').value = cd ? cd.note || '' : '';
    openModal('countdown-form-modal');
  }

  function openSettingsModal() {
    $('#setting-partner-a').value = state.profile.partnerA;
    $('#setting-partner-b').value = state.profile.partnerB;
    $('#setting-anniversary').value = state.profile.anniversary;
    $('#setting-tagline').value = state.profile.tagline;
    openModal('settings-modal');
  }

  /* ==========================================================================
     Export / Import Backup
     ========================================================================== */
  function exportJournalJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dear-us-backup-${toISODate(new Date())}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast('Journal backup downloaded.');
  }

  /* ==========================================================================
     Event Listeners
     ========================================================================== */
  function initEvents() {
    // Sticky header border
    window.addEventListener(
      'scroll',
      () => {
        $('#site-header').classList.toggle('scrolled', window.scrollY > 12);
      },
      { passive: true }
    );

    // Mobile menu
    const menuBtn = $('#mobile-menu-btn');
    const nav = $('#site-nav');
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (e) => {
      if (e.target.classList.contains('nav-link')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Prompt shuffle & answer
    $('#shuffle-prompt-btn').addEventListener('click', () => {
      const textEl = $('#prompt-text');
      textEl.style.opacity = '0';
      setTimeout(() => {
        promptIndex = (promptIndex + 1) % WRITING_PROMPTS.length;
        textEl.textContent = `\u201C${WRITING_PROMPTS[promptIndex]}\u201D`;
        textEl.style.opacity = '1';
      }, 180);
    });

    $('#answer-prompt-btn').addEventListener('click', () => {
      const prompt = WRITING_PROMPTS[promptIndex];
      openLetterComposer({
        title: 'In reply to today\u2019s prompt',
        body: `Prompt: "${prompt}"\n\n`
      });
    });

    // Primary triggers
    $('#hero-write-btn').addEventListener('click', () => openLetterComposer());
    $('#hero-write-btn-nav').addEventListener('click', () => openLetterComposer());
    $('#new-letter-btn').addEventListener('click', () => openLetterComposer());
    $('#new-milestone-btn').addEventListener('click', () => openMilestoneModal());
    $('#new-memory-btn').addEventListener('click', () => openMemoryModal());
    $('#new-countdown-btn').addEventListener('click', () => openCountdownModal());
    $('#open-settings-btn').addEventListener('click', openSettingsModal);
    $('#edit-profile-inline').addEventListener('click', openSettingsModal);
    $('#footer-settings-btn').addEventListener('click', openSettingsModal);
    $('#footer-export-btn').addEventListener('click', exportJournalJSON);

    // Letter filters & search
    $('#letter-filters').addEventListener('click', (e) => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      $$('#letter-filters .pill').forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      activeLetterFilter = pill.dataset.filter;
      renderLetters();
    });

    $('#letter-search').addEventListener('input', (e) => {
      letterSearchQuery = e.target.value;
      renderLetters();
    });

    // Letter card clicks
    $('#letters-grid').addEventListener('click', (e) => {
      const card = e.target.closest('.letter-card');
      if (!card) return;
      const id = card.dataset.letterId;

      if (e.target.closest('[data-action="fav"]')) {
        const l = state.letters.find((x) => x.id === id);
        if (l) {
          l.favorite = !l.favorite;
          saveState();
          renderLetters();
          toast(l.favorite ? 'Saved to favorites.' : 'Removed from favorites.');
        }
        return;
      }
      openReadLetter(id);
    });

    $('#letters-grid').addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('letter-card')) {
        e.preventDefault();
        openReadLetter(e.target.dataset.letterId);
      }
    });

    // Letter Reading Room actions
    $('#read-fav-btn').addEventListener('click', () => {
      const l = state.letters.find((x) => x.id === currentReadLetterId);
      if (!l) return;
      l.favorite = !l.favorite;
      saveState();
      updateReadFavBtn(l.favorite);
      renderLetters();
    });

    $('#read-print-btn').addEventListener('click', () => window.print());

    $('#read-edit-btn').addEventListener('click', () => {
      const l = state.letters.find((x) => x.id === currentReadLetterId);
      if (!l) return;
      closeModal('read-letter-modal');
      openLetterComposer({ letter: l });
    });

    $('#read-delete-btn').addEventListener('click', () => {
      const l = state.letters.find((x) => x.id === currentReadLetterId);
      if (!l) return;
      askConfirm('Delete this letter?', `"${l.title}" will be permanently removed from this browser.`, 'Delete', () => {
        state.letters = state.letters.filter((x) => x.id !== l.id);
        saveState();
        closeModal('read-letter-modal');
        renderLetters();
        renderFooterStats();
        toast('Letter deleted.');
      });
    });

    // Letter Form submit
    $('#letter-category').addEventListener('change', syncCapsuleDateVisibility);
    $('#letter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#letter-id').value;
      const category = $('#letter-category').value;
      const payload = {
        id: id || uid('ltr'),
        title: $('#letter-title').value.trim(),
        from: $('#letter-from').value.trim(),
        to: $('#letter-to').value.trim(),
        category,
        date: $('#letter-date').value,
        unlockDate: category === 'capsule' ? $('#letter-unlock-date').value : '',
        location: $('#letter-location').value.trim(),
        body: $('#letter-body').value.trim(),
        closing: $('#letter-closing').value.trim() || 'Always yours,'
      };

      if (id) {
        const idx = state.letters.findIndex((x) => x.id === id);
        if (idx !== -1) {
          state.letters[idx] = { ...state.letters[idx], ...payload };
        }
        toast('Letter updated.');
      } else {
        state.letters.unshift({
          ...payload,
          favorite: false,
          opened: category !== 'capsule'
        });
        toast(category === 'capsule' ? 'Time capsule sealed with wax.' : 'Letter kept in your journal.');
      }
      saveState();
      closeModal('letter-form-modal');
      renderLetters();
      renderFooterStats();
    });

    // Timeline sort & actions
    $('#toggle-timeline-sort').addEventListener('click', () => {
      timelineSortAsc = !timelineSortAsc;
      renderTimeline();
    });

    $('#timeline-list').addEventListener('click', (e) => {
      const editId = e.target.closest('[data-edit-milestone]')?.dataset.editMilestone;
      const delId = e.target.closest('[data-del-milestone]')?.dataset.delMilestone;
      if (editId) {
        const ms = state.milestones.find((m) => m.id === editId);
        if (ms) openMilestoneModal(ms);
      } else if (delId) {
        askConfirm('Remove this milestone?', 'This chapter will be removed from your timeline.', 'Remove', () => {
          state.milestones = state.milestones.filter((m) => m.id !== delId);
          saveState();
          renderTimeline();
          renderFooterStats();
          toast('Milestone removed.');
        });
      }
    });

    $('#milestone-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#milestone-id').value;
      const payload = {
        id: id || uid('ms'),
        title: $('#milestone-title').value.trim(),
        date: $('#milestone-date').value,
        tag: $('#milestone-tag').value,
        location: $('#milestone-location').value.trim(),
        note: $('#milestone-note').value.trim()
      };
      if (id) {
        const idx = state.milestones.findIndex((m) => m.id === id);
        if (idx !== -1) state.milestones[idx] = payload;
        toast('Milestone updated.');
      } else {
        state.milestones.push(payload);
        toast('Milestone added to your story.');
      }
      saveState();
      closeModal('milestone-form-modal');
      renderTimeline();
      renderFooterStats();
    });

    // Memory Gallery Upload Dropzone
    const dropzone = $('#memory-dropzone');
    const fileInput = $('#memory-file');
    dropzone.addEventListener('click', (e) => {
      if (e.target.closest('#memory-clear-img')) {
        clearMemoryPreview();
        return;
      }
      fileInput.click();
    });
    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        uploadedMemoryDataUrl = await compressImageFile(file);
        showMemoryPreview(uploadedMemoryDataUrl);
      } catch {
        toast('Could not read that image file.');
      }
    });
    ['dragover', 'dragenter'].forEach((evt) =>
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      })
    );
    ['dragleave', 'drop'].forEach((evt) =>
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
      })
    );
    dropzone.addEventListener('drop', async (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (!file || !file.type.startsWith('image/')) return;
      try {
        uploadedMemoryDataUrl = await compressImageFile(file);
        showMemoryPreview(uploadedMemoryDataUrl);
      } catch {
        toast('Could not process that image.');
      }
    });
    $('#memory-url').addEventListener('input', (e) => {
      const url = e.target.value.trim();
      if (url && !uploadedMemoryDataUrl) {
        showMemoryPreview(url);
      } else if (!url && !uploadedMemoryDataUrl) {
        clearMemoryPreview();
      }
    });

    $('#memory-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#memory-id').value;
      const src = uploadedMemoryDataUrl || $('#memory-url').value.trim();
      if (!src) {
        toast('Please upload a photo or paste an image URL.');
        return;
      }
      const payload = {
        id: id || uid('mem'),
        src,
        caption: $('#memory-caption').value.trim(),
        date: $('#memory-date').value,
        location: $('#memory-location').value.trim(),
        story: $('#memory-story').value.trim()
      };
      if (id) {
        const idx = state.memories.findIndex((m) => m.id === id);
        if (idx !== -1) state.memories[idx] = { ...state.memories[idx], ...payload };
        toast('Memory updated.');
      } else {
        state.memories.unshift({ ...payload, favorite: false });
        toast('Memory pinned to gallery.');
      }
      saveState();
      closeModal('memory-form-modal');
      renderMemories();
      renderFooterStats();
    });

    // Memory Grid Clicks & Favorites
    $('#memories-grid').addEventListener('click', (e) => {
      const favId = e.target.closest('[data-mem-fav]')?.dataset.memFav;
      if (favId) {
        e.stopPropagation();
        const mem = state.memories.find((m) => m.id === favId);
        if (mem) {
          mem.favorite = !mem.favorite;
          saveState();
          renderMemories();
        }
        return;
      }
      const card = e.target.closest('.polaroid-card');
      if (card) openLightbox(Number(card.dataset.memoryIdx));
    });

    $('#memories-grid').addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('polaroid-card')) {
        e.preventDefault();
        openLightbox(Number(e.target.dataset.memoryIdx));
      }
    });

    // Lightbox controls
    $('#lb-prev').addEventListener('click', () => openLightbox(currentLightboxIndex - 1));
    $('#lb-next').addEventListener('click', () => openLightbox(currentLightboxIndex + 1));
    $('#lb-fav-btn').addEventListener('click', () => {
      const m = state.memories[currentLightboxIndex];
      if (!m) return;
      m.favorite = !m.favorite;
      saveState();
      $('#lb-fav-btn').innerHTML = `${m.favorite ? '\u2665' : '\u2661'} <span>${m.favorite ? 'Saved' : 'Favorite'}</span>`;
      renderMemories();
    });
    $('#lb-edit-btn').addEventListener('click', () => {
      const m = state.memories[currentLightboxIndex];
      if (!m) return;
      closeModal('lightbox-modal');
      openMemoryModal(m);
    });
    $('#lb-delete-btn').addEventListener('click', () => {
      const m = state.memories[currentLightboxIndex];
      if (!m) return;
      askConfirm('Remove this memory?', 'This photo and caption will be removed from the gallery.', 'Remove', () => {
        state.memories.splice(currentLightboxIndex, 1);
        saveState();
        closeModal('lightbox-modal');
        renderMemories();
        renderFooterStats();
        toast('Memory removed.');
      });
    });

    // Countdowns
    $('#countdowns-list').addEventListener('click', (e) => {
      const editId = e.target.closest('[data-edit-cd]')?.dataset.editCd;
      const delId = e.target.closest('[data-del-cd]')?.dataset.delCd;
      if (editId) {
        const cd = state.countdowns.find((c) => c.id === editId);
        if (cd) openCountdownModal(cd);
      } else if (delId) {
        state.countdowns = state.countdowns.filter((c) => c.id !== delId);
        saveState();
        renderCountdowns();
        toast('Countdown removed.');
      }
    });

    $('#countdown-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#countdown-id').value;
      const payload = {
        id: id || uid('cd'),
        title: $('#countdown-title').value.trim(),
        date: $('#countdown-date').value,
        note: $('#countdown-note').value.trim()
      };
      if (id) {
        const idx = state.countdowns.findIndex((c) => c.id === id);
        if (idx !== -1) state.countdowns[idx] = payload;
        toast('Countdown updated.');
      } else {
        state.countdowns.push(payload);
        toast('Countdown date added.');
      }
      saveState();
      closeModal('countdown-form-modal');
      renderCountdowns();
    });

    // Promises / Bucket List
    $('#add-promise-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = $('#promise-input').value.trim();
      if (!text) return;
      state.promises.unshift({
        id: uid('pr'),
        text,
        category: $('#promise-category').value,
        done: false
      });
      $('#promise-input').value = '';
      saveState();
      renderPromises();
      renderFooterStats();
      toast('Added to your promise list.');
    });

    $('#promises-list').addEventListener('change', (e) => {
      const id = e.target.dataset.togglePromise;
      if (!id) return;
      const p = state.promises.find((x) => x.id === id);
      if (p) {
        p.done = e.target.checked;
        saveState();
        renderPromises();
        renderFooterStats();
      }
    });

    $('#promises-list').addEventListener('click', (e) => {
      const id = e.target.closest('[data-del-promise]')?.dataset.delPromise;
      if (!id) return;
      state.promises = state.promises.filter((x) => x.id !== id);
      saveState();
      renderPromises();
      renderFooterStats();
    });

    // Settings Form & Backup
    $('#settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.profile = {
        partnerA: $('#setting-partner-a').value.trim() || 'Clara',
        partnerB: $('#setting-partner-b').value.trim() || 'Julian',
        anniversary: $('#setting-anniversary').value,
        tagline: $('#setting-tagline').value.trim() || createDefaultState().profile.tagline
      };
      saveState();
      renderProfileAndHero();
      closeModal('settings-modal');
      toast('Journal details saved.');
    });

    $('#export-json-btn').addEventListener('click', exportJournalJSON);

    $('#import-json-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed.profile || !Array.isArray(parsed.letters)) {
            throw new Error('Invalid backup format');
          }
          state = { ...createDefaultState(), ...parsed };
          saveState();
          renderAll();
          closeModal('settings-modal');
          toast('Journal backup restored!');
        } catch {
          toast('That file doesn\u2019t look like a Dear Us backup.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('#reset-demo-btn').addEventListener('click', () => {
      askConfirm(
        'Reset to sample journal?',
        'This replaces current entries in this browser with the original sample letters, timeline, and memories. Export a backup first if you want to keep yours.',
        'Reset',
        () => {
          state = createDefaultState();
          saveState();
          renderAll();
          closeModal('settings-modal');
          toast('Sample journal restored.');
        }
      );
    });

    // Confirm modal buttons
    $('#confirm-cancel-btn').addEventListener('click', () => {
      pendingConfirmCallback = null;
      closeModal('confirm-modal');
    });
    $('#confirm-ok-btn').addEventListener('click', () => {
      const cb = pendingConfirmCallback;
      pendingConfirmCallback = null;
      closeModal('confirm-modal');
      if (cb) cb();
    });

    // Global modal closing (backdrop & close buttons & Escape)
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-close-modal]') || e.target.classList.contains('modal-backdrop')) {
        const modal = e.target.closest('.modal-backdrop');
        if (modal) closeModal(modal);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
      } else if ($('#lightbox-modal').classList.contains('open')) {
        if (e.key === 'ArrowLeft') openLightbox(currentLightboxIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(currentLightboxIndex + 1);
      }
    });
  }

  /* Scroll Reveal Observer */
  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* Boot */
  function init() {
    renderAll();
    initEvents();
    initReveal();
    setInterval(updateTogetherCounter, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
