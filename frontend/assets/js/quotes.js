// quotes.js - owner: Member 2 (the testimonials section).
// The two cards and their coordinates stay where the frame puts them; this only swaps the
// review in card 1 and moves the four dots. Card 2 is the free-first-class note, not a review.
(function () {
  const reviews = [
    {
      initial: 'Y',
      name: 'Yara',
      meta: 'Member',
      since: 'since 2024',
      className: 'Six-week strength block',
      body: 'I came for the six-week strength block and stayed for the coaching. Nobody lets you lift badly here.',
    },
    {
      initial: 'K',
      name: 'Karim',
      meta: 'Member',
      since: 'since 2025',
      className: 'Barbell Strength 101',
      body: 'I had never touched a barbell. Now I squat properly, and the class is small enough that the coach sees every rep.',
    },
    {
      initial: 'M',
      name: 'Menna',
      meta: 'Member',
      since: 'since 2025',
      className: 'Reformer Pilates',
      body: 'The reformer hour is the only one in my week where nobody can reach me. My back stopped aching in three weeks.',
    },
    {
      initial: 'H',
      name: 'Hassan',
      meta: 'Member',
      since: 'since 2024',
      className: 'Muay Thai Conditioning',
      body: 'I came for the cardio and stayed for the pads. Your guard gets corrected every round, and the hour flies.',
    },
  ];

  const card = document.querySelector('[data-quote-name]');
  if (!card) return;

  const avatar = document.querySelector('[data-quote-avatar]');
  const name = document.querySelector('[data-quote-name]');
  const meta = document.querySelector('[data-quote-meta]');
  const since = document.querySelector('[data-quote-since]');
  const className = document.querySelector('[data-quote-class]');
  const body = document.querySelector('[data-quote-body]');
  const prev = document.querySelector('[data-quote-prev]');
  const next = document.querySelector('[data-quote-next]');
  const dots = Array.from(document.querySelectorAll('.quotes__dot'));

  let index = 0;

  function show(next_index) {
    index = (next_index + reviews.length) % reviews.length;
    const review = reviews[index];
    avatar.textContent = review.initial;
    name.textContent = review.name;
    meta.textContent = review.meta;
    since.textContent = review.since;
    className.textContent = review.className;
    body.innerHTML = '&ldquo;' + review.body + '&rdquo;';
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-pressed', String(i === index));
      const mark = dot.querySelector('i');
      if (mark) mark.classList.toggle('is-active', i === index);
    });
  }

  if (prev) prev.addEventListener('click', () => show(index - 1));
  if (next) next.addEventListener('click', () => show(index + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));

  show(0);
})();
