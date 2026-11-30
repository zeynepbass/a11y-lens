const day = document.getElementById('gun');
const hour = document.getElementById('saat');

const holdFocus = (next) => (event) => {
  if (event.key !== 'Tab') return;
  event.preventDefault();
  next.focus();
};

day.addEventListener('keydown', holdFocus(hour));
hour.addEventListener('keydown', holdFocus(day));
