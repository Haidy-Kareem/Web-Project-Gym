// class-details.js - owner: Member 6 (fetch on Class details and Manage).
// Read ?id=, GET one class, fill the page, update the title, fetch three related classes, show the not-found state.
// Uses getJSON from api.js (loaded before this file). Errors arrive as { message, status, field }.
(function () {
  const SITE_NAME = 'Forge Fitness Club'; // same name as the other pages: "Classes | Forge Fitness Club"
  const DAY_NAMES = { Sat: 'Saturday', Sun: 'Sunday', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday' };
  const PLACEHOLDER = 'assets/img/classes/class-placeholder.webp';

  const main = document.querySelector('main');
  const statusLine = document.querySelector('[data-status]');
  const hero = document.querySelector('.details__hero');
  const details = document.querySelector('.details');
  const related = document.querySelector('[data-related]');
  const relatedTitle = document.querySelector('[data-related-title]');

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  // The API stores /assets/...; pages live in frontend/, so drop the leading slash.
  function imageUrl(path) {
    const p = String(path ?? '').trim();
    if (!p) return PLACEHOLDER;
    if (/^(https?:)?\/\//i.test(p) || p.startsWith('data:')) return p;
    return p.replace(/^\/+/, '');
  }

  // Wide photo: .../class-x.webp becomes .../class-x-wide.webp. If that file is missing, fall back to the normal photo.
  function wideUrl(path) {
    const normal = imageUrl(path);
    return normal.replace(/\.(webp|jpg)$/i, '-wide.$1');
  }

  // Coach portrait: "Nour Hassan" becomes assets/img/coaches/coach-nour-hassan.webp
  function coachUrl(name) {
    const slug = String(name).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return 'assets/img/coaches/coach-' + slug + '.webp';
  }

  // ---- States ----
  function showNotFound(title, text) {
    hero.hidden = true;
    details.hidden = true;
    statusLine.hidden = true;
    const box = document.createElement('div');
    box.className = 'details__notfound';
    box.innerHTML = `
      <div class="empty-state">
        <h1 class="empty-state__title">${escapeHTML(title)}</h1>
        <p class="empty-state__text">${escapeHTML(text)}</p>
        <a class="btn btn--primary" href="classes.html">Back to classes</a>
      </div>`;
    main.appendChild(box);
    document.title = title + ' | ' + SITE_NAME;
  }

  // ---- Fill the page ----
  function setField(el, c) {
    const name = el.dataset.field;
    switch (name) {
      case 'image': {
        const wide = wideUrl(c.image);
        el.alt = c.name;
        el.onerror = function () {
          el.onerror = function () { el.onerror = null; el.src = PLACEHOLDER; };
          el.src = imageUrl(c.image);
        };
        el.src = wide;
        break;
      }
      case 'coachImage':
        el.alt = 'Coach ' + c.coach;
        el.onerror = function () { el.onerror = null; el.hidden = true; };
        el.src = coachUrl(c.coach);
        break;
      case 'day': el.textContent = DAY_NAMES[c.day] || c.day; break;
      case 'durationMinutes': el.textContent = c.durationMinutes + ' minutes'; break;
      case 'capacity': el.textContent = c.capacity + ' people'; break;
      case 'price': el.textContent = 'EGP ' + c.price; break;
      default: el.textContent = c[name] ?? '';
    }
  }

  function fillPage(c) {
    document.querySelectorAll('[data-field]').forEach((el) => setField(el, c));
    document.title = c.name + ' | ' + SITE_NAME;
    // Book this class -> bookings.html?class=<id> (Member 7 reads ?class= and preselects it)
    const book = document.querySelector('[data-book]');
    if (book) book.href = 'bookings.html?class=' + encodeURIComponent(c._id);
    statusLine.hidden = true;
    hero.hidden = false;
    details.hidden = false;
  }

  // ---- Related classes: three more from the same category ----
  // Same markup as createClassCard() in classes.js, so the card looks like the one on the Classes page.
  function relatedCard(c) {
    return `
      <article class="card class-card" data-class-card>
        <div class="card__media">
          <img src="${escapeHTML(imageUrl(c.image))}" alt="${escapeHTML(c.name)}" loading="lazy">
        </div>
        <div class="card__body">
          <div class="class-card__tags">
            <span class="tag tag--muted">${escapeHTML(c.category)}</span>
            <span class="tag tag--level">${escapeHTML(c.level)}</span>
          </div>
          <h3 class="card__title class-card__title">${escapeHTML(c.name)}</h3>
          <p class="card__meta">Coach: ${escapeHTML(c.coach)}</p>
          <p class="card__meta">${escapeHTML(c.day)} · ${escapeHTML(c.startTime)}</p>
          <p class="card__meta">${escapeHTML(c.durationMinutes)} minutes</p>
          <p class="class-card__description">${escapeHTML(c.description)}</p>
          <div class="card__footer">
            <span class="class-card__price">${escapeHTML(c.price)} EGP</span>
            <a class="btn class-card__link" href="class-details.html?id=${encodeURIComponent(c._id)}">View class</a>
          </div>
        </div>
      </article>`;
  }

  // Same category first. The seed data has at most two classes per category, so there is at most one
  // same-category match; the rest are topped up from other categories so the section always shows three cards.
  async function loadRelated(c) {
    try {
      const sameCategory = await getJSON('/classes?category=' + encodeURIComponent(c.category));
      let picks = sameCategory.filter((item) => item._id !== c._id).slice(0, 3);
      if (picks.length < 3) {
        const all = await getJSON('/classes');
        const taken = new Set(picks.map((item) => item._id).concat(c._id));
        picks = picks.concat(all.filter((item) => !taken.has(item._id))).slice(0, 3);
      }
      if (picks.length === 0) return; // nothing to show: keep the section hidden
      related.innerHTML = picks.map(relatedCard).join('');
      relatedTitle.hidden = false;
      related.hidden = false;
    } catch (err) {
      // Related classes are optional: if this fails the page still works, the section stays hidden.
    }
  }

  // ---- Start ----
  async function init() {
    const id = new URLSearchParams(location.search).get('id');
    // A MongoDB id is 24 hex characters. Check before calling the server.
    if (!id || !/^[a-f0-9]{24}$/i.test(id)) {
      showNotFound('We could not find that class', 'The link may be wrong or the class may have been removed.');
      return;
    }
    try {
      const c = await getJSON('/classes/' + id);
      fillPage(c);
      loadRelated(c);
    } catch (err) {
      if (err.status === 404 || err.status === 400) {
        showNotFound('We could not find that class', 'The link may be wrong or the class may have been removed.');
      } else {
        showNotFound('We could not load this class', err.message || 'Please try again in a moment.');
      }
    }
  }

  init();
})();
