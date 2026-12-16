// bookings.js - owner: Member 7 (the booking form).
// Fills the class select from GET /api/classes, preselects ?class=<id>, POSTs the form to /api/bookings,
// shows per-field errors from a 400, the success panel, and the bookings list from GET /api/bookings.
// Needs api.js loaded first (getJSON, postJSON; errors are { message, status, field }).

const form = document.getElementById('booking-form');
const submitButton = document.getElementById('form-submit');
const formError = document.getElementById('form-error');
const successPanel = document.getElementById('success-panel');
const classSelect = document.getElementById('f-classId');
const dateInput = document.getElementById('f-preferredDate');
const spotsInput = document.getElementById('f-spots');

let classes = [];   // every class from the API, used by the summary panel

// ---------- small helpers ----------

// Today as YYYY-MM-DD in the visitor's own time zone (toISOString would use UTC).
function todayString() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

// The date input sends YYYY-MM-DD. Read it as UTC so the weekday never shifts with the time zone.
function dateOf(text) {
  return new Date(`${text}T00:00:00Z`);
}

function prettyDate(text) {
  return dateOf(text.slice(0, 10)).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
}

// Same short names the Class model uses for its day field.
function dayName(text) {
  return dateOf(text).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });
}

// ---------- errors ----------

function clearErrors() {
  formError.hidden = true;
  formError.textContent = '';
  form.querySelectorAll('[data-error-for]').forEach((slot) => { slot.hidden = true; slot.textContent = ''; });
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
}

// A 400 or 404 names the field at fault; anything else goes in the general slot.
function showError(error) {
  const slot = error.field ? form.querySelector(`[data-error-for="${error.field}"]`) : null;
  if (slot) {
    slot.textContent = error.message;
    slot.hidden = false;
    form.elements[error.field].setAttribute('aria-invalid', 'true');
    form.elements[error.field].focus();
  } else {
    formError.textContent = error.message;
    formError.hidden = false;
  }
}

// ---------- summary panel ----------

function updateSummary() {
  const item = classes.find((c) => c._id === classSelect.value);
  const spots = Number(spotsInput.value) || 0;
  document.getElementById('summary-empty').hidden = Boolean(item);
  document.getElementById('summary').hidden = !item;
  const note = document.getElementById('sum-note');
  note.hidden = true;
  if (!item) return;

  document.getElementById('sum-class').textContent = item.name;
  document.getElementById('sum-coach').textContent = item.coach;
  document.getElementById('sum-when').textContent = `${item.day} at ${item.startTime}`;
  document.getElementById('sum-room').textContent = item.room;
  document.getElementById('sum-date').textContent = dateInput.value ? prettyDate(dateInput.value) : 'Not chosen yet';
  document.getElementById('sum-spots').textContent = spots;
  document.getElementById('sum-total').textContent = `${item.price * spots} EGP`;

  // Only a hint: the server accepts any future date.
  if (dateInput.value && dayName(dateInput.value) !== item.day) {
    note.textContent = `Heads up: this class is held on ${item.day}, but your date is a ${dayName(dateInput.value)}.`;
    note.hidden = false;
  }
}

// ---------- class select ----------

async function loadClasses() {
  try {
    classes = await getJSON('/classes');
    classSelect.replaceChildren(
      new Option('Choose a class...', ''),
      ...classes.map((c) => new Option(`${c.name} - ${c.day} ${c.startTime}`, c._id)),
    );
    // bookings.html?class=<id> preselects that class.
    const wanted = new URLSearchParams(location.search).get('class');
    if (classes.some((c) => c._id === wanted)) classSelect.value = wanted;
  } catch (error) {
    classSelect.replaceChildren(new Option('Classes could not be loaded', ''));
    showError({ message: `Classes could not be loaded: ${error.message}`, field: null });
  }
  updateSummary();
}

// ---------- bookings list ----------

function bookingItem(b) {
  const li = document.createElement('li');
  li.className = 'booking__item';

  const title = document.createElement('p');
  title.className = 'booking__item-class';
  title.textContent = b.className;   // textContent, never innerHTML, so typed text cannot run as code

  const who = document.createElement('p');
  who.className = 'booking__item-meta';
  who.textContent = `${b.fullName} - ${b.spots} ${b.spots === 1 ? 'spot' : 'spots'}`;

  const when = document.createElement('p');
  when.className = 'booking__item-meta';
  when.textContent = prettyDate(b.preferredDate);

  const status = document.createElement('span');
  status.className = 'tag tag--muted';
  status.textContent = b.status;

  li.append(title, who, when, status);   // no email or phone: this list is public
  return li;
}

async function loadBookings() {
  const status = document.getElementById('bookings-status');
  const empty = document.getElementById('bookings-empty');
  status.className = 'booking__status';
  status.textContent = 'Loading bookings...';
  status.hidden = false;
  empty.hidden = true;
  try {
    const bookings = await getJSON('/bookings');
    document.getElementById('booking-list').replaceChildren(...bookings.map(bookingItem));
    status.hidden = true;
    empty.hidden = bookings.length > 0;
  } catch (error) {
    document.getElementById('booking-list').replaceChildren();
    status.className = 'booking__status booking__status--error';
    status.textContent = `Bookings could not be loaded: ${error.message}`;
  }
}

// ---------- submit ----------

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearErrors();
  successPanel.hidden = true;

  // Names equal the Booking model fields. Empty text stays '' so the server answers "X is required".
  const data = Object.fromEntries(new FormData(form));
  data.spots = spotsInput.value === '' ? '' : Number(spotsInput.value);   // the server wants a number
  if (data.notes === '') delete data.notes;

  submitButton.disabled = true;   // a double click cannot create two bookings
  try {
    const booking = await postJSON('/bookings', data);
    document.getElementById('success-text').textContent =
      `${booking.fullName}, your place in ${booking.className} on ${prettyDate(booking.preferredDate)} is saved (${booking.spots} ${booking.spots === 1 ? 'spot' : 'spots'}). Status: ${booking.status}.`;
    successPanel.hidden = false;
    successPanel.focus();
    form.reset();
    updateSummary();
    await loadBookings();
  } catch (error) {
    showError(error);
  } finally {
    submitButton.disabled = false;
  }
});

form.addEventListener('input', updateSummary);
form.addEventListener('change', updateSummary);

dateInput.min = todayString();
loadClasses();
loadBookings();
