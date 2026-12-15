// api.js - owner: Member 5. The only file that calls fetch().
// Every failure is thrown as { message, status, field }.
// status 0 means the server could not be reached or took too long.
const API_BASE = '/api';
const API_TIMEOUT = 8000;

async function request(method, path, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_TIMEOUT);
  try {
    const response = await fetch(API_BASE + path, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data === null) {
      throw {
        message: data?.error || 'The server sent an unexpected answer.',
        status: response.status,
        field: data?.field || null,
      };
    }
    return data;
  } catch (error) {
    if (error.status !== undefined) throw error;
    const message = error.name === 'AbortError' ? 'The server took too long to answer.' : 'Could not reach the server.';
    throw { message, status: 0, field: null };
  } finally {
    clearTimeout(timer);
  }
}

const getJSON = (path) => request('GET', path);
const postJSON = (path, body) => request('POST', path, body);
const putJSON = (path, body) => request('PUT', path, body);
const delJSON = (path) => request('DELETE', path);

// Shared class card, used by classes.js (the grid) and class-details.js (Related classes),
// so the card markup lives in one place.
const buildClassCard = (function () {
  const escapeText = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  // The API stores /assets/...; the pages live in frontend/, so drop the leading slash.
  const photo = (path) => {
    const p = String(path ?? '').trim();
    if (!p) return 'assets/img/classes/class-placeholder.webp';
    if (/^(https?:)?\/\//i.test(p) || p.startsWith('data:')) return p;
    return p.replace(/^\/+/, '');
  };
  return function buildClassCard(c) {
    return `
      <article class="card class-card" data-class-card>
        <div class="card__media">
          <img src="${escapeText(photo(c.image))}" alt="${escapeText(c.name)}" loading="lazy">
        </div>
        <div class="card__body">
          <div class="class-card__tags">
            <span class="tag tag--muted">${escapeText(c.category)}</span>
            <span class="tag tag--level">${escapeText(c.level)}</span>
          </div>
          <h3 class="card__title class-card__title">${escapeText(c.name)}</h3>
          <p class="card__meta">Coach: ${escapeText(c.coach)}</p>
          <p class="card__meta">${escapeText(c.day)} · ${escapeText(c.startTime)}</p>
          <p class="card__meta">${escapeText(c.durationMinutes)} minutes</p>
          <p class="class-card__description">${escapeText(c.description)}</p>
          <div class="card__footer">
            <span class="class-card__price">${escapeText(c.price)} EGP</span>
            <a class="btn class-card__link" href="class-details.html?id=${encodeURIComponent(c._id)}">View class</a>
          </div>
        </div>
      </article>`;
  };
})();
