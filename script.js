// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => {
  if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }
});

// Class filters
const chips = document.querySelectorAll('.filters .chip');
const cards = document.querySelectorAll('.card');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.toggle('active', c === chip));
  const f = chip.dataset.filter;
  cards.forEach(card => card.classList.toggle('hidden', f !== 'all' && !card.dataset.tags.includes(f)));
}));

// Weekly schedule
const schedule = {
  Mon: [['6:00 pm', 'Ballet Basics', 'Maya Reyes', 'Beginner'], ['7:15 pm', 'Hip-Hop Foundations', 'Jordan Okafor', 'Beginner'], ['8:30 pm', 'Contemporary Flow', 'Maya Reyes', 'Intermediate']],
  Tue: [['4:30 pm', 'Kids Hip-Hop (7–11)', 'Kai Tanaka', 'Kids'], ['6:30 pm', 'Salsa On1', 'Lucía Serrano', 'Beginner'], ['7:45 pm', 'Bachata Partnerwork', 'Lucía Serrano', 'Intermediate']],
  Wed: [['9:30 am', 'Creative Movement (3–6)', 'Kai Tanaka', 'Kids'], ['6:00 pm', 'Jazz Funk', 'Jordan Okafor', 'Intermediate'], ['7:30 pm', 'Contemporary Intro', 'Maya Reyes', 'Beginner']],
  Thu: [['6:00 pm', 'Hip-Hop Choreo', 'Jordan Okafor', 'Intermediate'], ['7:15 pm', 'Salsa Shines', 'Lucía Serrano', 'All levels'], ['8:30 pm', 'Ballet Technique', 'Maya Reyes', 'Intermediate']],
  Fri: [['5:30 pm', 'Kids Ballet (6–10)', 'Kai Tanaka', 'Kids'], ['7:00 pm', 'Friday Social: Salsa Night', 'Lucía Serrano', 'All levels']],
  Sat: [['10:00 am', 'Creative Movement (3–6)', 'Kai Tanaka', 'Kids'], ['11:30 am', 'Weekend Hip-Hop', 'Jordan Okafor', 'All levels'], ['1:00 pm', 'Workshop: Floorwork', 'Maya Reyes', 'Intermediate']],
  Sun: [['11:00 am', 'Stretch & Ballet Barre', 'Maya Reyes', 'All levels'], ['12:30 pm', 'Jazz Funk Basics', 'Jordan Okafor', 'Beginner']],
};
const dayTabs = document.getElementById('dayTabs');
const list = document.getElementById('scheduleList');
const days = Object.keys(schedule);
const today = days[(new Date().getDay() + 6) % 7];

function showDay(day) {
  dayTabs.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b.dataset.day === day));
  list.innerHTML = schedule[day].map(([time, name, who, level]) => `
    <li><time>${time}</time><div><strong>${name}</strong><div class="who">with ${who}</div></div><span class="level">${level}</span></li>
  `).join('');
}
days.forEach(day => {
  const b = document.createElement('button');
  b.className = 'chip'; b.dataset.day = day;
  b.textContent = day === today ? `${day} · today` : day;
  b.addEventListener('click', () => showDay(day));
  dayTabs.appendChild(b);
});
showDay(today);

// Trial form (front-end only)
const form = document.getElementById('trialForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  ['name', 'email'].forEach(n => {
    const el = form.elements[n];
    const ok = el.checkValidity() && el.value.trim();
    el.classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });
  if (!valid) { msg.textContent = 'Please add your name and a valid email.'; msg.className = 'form-msg err'; return; }
  const name = form.elements.name.value.trim().split(' ')[0];
  msg.textContent = `Thanks, ${name}! We'll email you to confirm your free ${form.elements.style.value} class.`;
  msg.className = 'form-msg ok';
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
