// ── EVENT DATA (simulated JSON) ──
const events = [
  {
    id: 1,
    name: "Islamabad Music Festival",
    date: "Saturday, 29 March 2025",
    time: "6:00 PM – 11:00 PM",
    location: "F-9 Park, Islamabad",
    description: "A night of live performances featuring top local and international artists across three outdoor stages. Bring your friends and enjoy the music under the stars.",
    category: "Music",
    color: "#f5c842",
    textColor: "#0a0a0f"
  },
  {
    id: 2,
    name: "Creative Tech Workshop",
    date: "Tuesday, 1 April 2025",
    time: "10:00 AM – 2:00 PM",
    location: "NUST Innovation Hub, H-12",
    description: "A hands-on workshop on building AI-powered web apps. Ideal for developers and designers looking to level up their skills with real-world projects.",
    category: "Workshop",
    color: "#6ee7b7",
    textColor: "#0a0a0f"
  },
  {
    id: 3,
    name: "Sunday Artisan Market",
    date: "Sunday, 6 April 2025",
    time: "9:00 AM – 5:00 PM",
    location: "Jinnah Super Market, F-7",
    description: "Browse handcrafted goods, local art, street food, and vintage finds from over 80 vendors. A relaxed, family-friendly outing for all ages.",
    category: "Market",
    color: "#f97316",
    textColor: "#fff"
  },
  {
    id: 4,
    name: "Startup Pitch Night",
    date: "Thursday, 10 April 2025",
    time: "7:00 PM – 10:00 PM",
    location: "Centaurus Tower, Blue Area",
    description: "Watch 10 early-stage startups pitch their ideas to a panel of investors and industry experts. Network with founders, VCs, and the local tech community.",
    category: "Networking",
    color: "#a78bfa",
    textColor: "#fff"
  },
  {
    id: 5,
    name: "Margalla Trail Run",
    date: "Saturday, 12 April 2025",
    time: "6:30 AM – 10:00 AM",
    location: "Margalla Hills, Trail 3",
    description: "Join 200+ runners for a scenic morning trail run through the Margalla Hills. Routes available for beginners (5 km) and experienced runners (15 km).",
    category: "Sports",
    color: "#ff6b6b",
    textColor: "#fff"
  }
];

// ── SVG ICONS ──
const calIcon = `<svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
  <rect x="3" y="4" width="18" height="18" rx="2"/>
  <path stroke-linecap="round" d="M16 2v4M8 2v4M3 10h18"/>
</svg>`;

const clockIcon = `<svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
  <circle cx="12" cy="12" r="9"/>
  <path stroke-linecap="round" d="M12 7v5l3 3"/>
</svg>`;

const pinIcon = `<svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"/>
  <circle cx="12" cy="11" r="2"/>
</svg>`;

// ── RENDER CARDS ──
function renderCards(data) {
  const grid = document.getElementById('cardsGrid');
  const count = document.getElementById('eventCount');

  count.textContent = `${data.length} event${data.length !== 1 ? 's' : ''}`;

  if (data.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <h3>No events found</h3>
        <p>Try a different search term.</p>
      </div>`;
    return;
  }

  grid.innerHTML = data.map((e, i) => `
    <div class="card" style="animation-delay: ${i * 0.08}s">
      <div class="card-color-bar" style="background: ${e.color}"></div>
      <div class="card-body">
        <div class="card-category" style="color: ${e.color}">${e.category}</div>
        <h3>${e.name}</h3>
        <div class="card-meta">
          <div class="meta-item">${calIcon} ${e.date}</div>
          <div class="meta-item">${clockIcon} ${e.time}</div>
          <div class="meta-item">${pinIcon} ${e.location}</div>
        </div>
        <p class="card-desc">${e.description}</p>
        <button
          class="btn-register"
          style="background: ${e.color}; color: ${e.textColor}"
          onclick="handleRegister(this)"
        >
          Register Now
        </button>
      </div>
    </div>
  `).join('');
}

// ── REGISTER BUTTON FEEDBACK ──
function handleRegister(btn) {
  btn.textContent = '✓ Registered!';
  btn.style.opacity = '0.75';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Register Now';
    btn.style.opacity = '1';
    btn.disabled = false;
  }, 2500);
}

// ── LIVE SEARCH ──
document.getElementById('searchInput').addEventListener('input', function () {
  const query = this.value.toLowerCase().trim();
  const filtered = events.filter(e => e.name.toLowerCase().includes(query));
  renderCards(filtered);
});

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ── INIT: simulate loading from JSON ──
document.addEventListener('DOMContentLoaded', () => {
  renderCards(events);
});
