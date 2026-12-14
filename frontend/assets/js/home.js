// home.js - owner: Member 5. Fills the [data-class-row] cards from GET /api/classes.
// Only the photo and the label change, so the card boxes never move.
(async function () {
  const row = document.querySelector('[data-class-row]');
  if (!row) return;
  const cards = row.querySelectorAll('[data-class-card]');

  function showMessage(text) {
    const note = document.createElement('p');
    note.className = 'strip__message';
    note.setAttribute('role', 'status');
    note.textContent = text;
    row.append(note);
  }

  row.setAttribute('aria-busy', 'true');
  showMessage('Loading classes...');
  const loading = row.querySelector('.strip__message');
  try {
    const classes = await getJSON('/classes');
    loading.remove();
    // one class per category, so the row shows variety
    const picked = [...new Map(classes.map((c) => [c.category, c])).values()].slice(0, cards.length);
    if (!picked.length) return showMessage('No classes yet. Check back soon.');

    cards.forEach((card, i) => {
      const item = picked[i];
      card.hidden = !item;
      if (!item) return;
      const img = card.querySelector('img');
      img.onerror = () => { img.onerror = null; img.src = 'assets/img/classes/class-placeholder.webp'; };
      img.src = item.image;
      img.alt = item.name;
      card.querySelector('.strip__label').textContent = item.name;
    });
  } catch (error) {
    loading.remove();
    showMessage(error.message + ' Refresh the page to try again.');
  } finally {
    row.removeAttribute('aria-busy');
  }
})();
