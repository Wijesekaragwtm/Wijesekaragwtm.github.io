* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg: #f3f7f5;
  --bg-alt: #eaf3ee;
  --surface: rgba(255, 255, 255, 0.8);
  --surface-strong: #ffffff;
  --text: #10211c;
  --muted: #4f5f5b;
  --primary: #0f766e;
  --primary-strong: #0b5d57;
  --accent: #a7f3d0;
  --border: rgba(15, 23, 42, 0.08);
  --shadow: 0 20px 50px rgba(15, 118, 110, 0.12);
}

body.dark {
  --bg: #071a18;
  --bg-alt: #0d2523;
  --surface: rgba(15, 31, 29, 0.8);
  --surface-strong: #102824;
  --text: #ebfdf7;
  --muted: #b9d7ce;
  --primary: #4ade80;
  --primary-strong: #22c55e;
  --accent: #072b2a;
  --border: rgba(255, 255, 255, 0.08);
  --shadow: 0 25px 60px rgba(6, 20, 18, 0.55);
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', sans-serif;
  background: radial-gradient(circle at top, rgba(74, 222, 128, 0.1), transparent 30%), var(--bg);
  color: var(--text);
  line-height: 1.7;
  transition: background 0.3s ease, color 0.3s ease;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

.page-shell {
  min-height: 100vh;
}

.container {
  width: min(1120px, calc(100% - 2rem));
  margin: 0 auto;
}

.section {
  padding: 6rem 0;
}

.section.alt {
  background: var(--bg-alt);
}

.section-heading {
  margin-bottom: 2.5rem;
}

.eyebrow {
  color: var(--primary);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.76rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

h1, h2, h3 {
  line-height: 1.1;
}

h1 {
  font-size: clamp(2.7rem, 4vw, 5rem);
  letter-spacing: -0.06em;
  margin-bottom: 1rem;
}

h2 {
  font-size: clamp(2rem, 3vw, 3rem);
  letter-spacing: -0.05em;
}

h3 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
}

p {
  color: var(--muted);
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 999;
  backdrop-filter: blur(14px);
  background: rgba(243, 247, 245, 0.7);
  border-bottom: 1px solid var(--border);
}

body.dark .site-header {
  background: rgba(7, 26, 24, 0.7);
}

.nav-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 76px;
  gap: 1rem;
}

.brand {
  font-weight: 800;
  font-size: 1.2rem;
  letter-spacing: 0.08em;
  color: var(--text);
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 1.3rem;
  color: var(--muted);
  font-size: 0.96rem;
}

.main-nav a {
  transition: color 0.2s ease;
}

.main-nav a:hover {
  color: var(--text);
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 0.9rem 1.5rem;
  background: linear-gradient(135deg, var(--primary), var(--primary-strong));
  color: #fff;
  font-weight: 700;
  border: 1px solid transparent;
  box-shadow: var(--shadow);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.button:hover {
  transform: translateY(-2px);
}

.button-small {
  padding: 0.7rem 1.1rem;
  font-size: 0.9rem;
}

.button-secondary {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border);
  box-shadow: none;
}

.hero {
  padding: 4.5rem 0 5rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.95fr;
  gap: 2rem;
  align-items: center;
}

.subtitle {
  font-size: 1.12rem;
  max-width: 620px;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}

.quick-info {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  color: var(--muted);
  font-size: 0.95rem;
}

.profile-card {
  position: relative;
  background: linear-gradient(145deg, var(--surface-strong), rgba(167, 243, 208, 0.15));
  border: 1px solid var(--border);
  border-radius: 28px;
  padding: 2rem;
  box-shadow: var(--shadow);
}

.avatar-ring {
  width: 150px;
  height: 150px;
  margin: 0 auto 1.4rem;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(74, 222, 128, 0.85), rgba(15, 118, 110, 0.9));
  display: grid;
  place-items: center;
  box-shadow: 0 20px 40px rgba(15, 118, 110, 0.2);
}

.avatar-inner {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--surface-strong);
  color: var(--primary-strong);
  font-weight: 800;
  font-size: 2.3rem;
}

.card-content {
  text-align: center;
}

.mini-label {
  display: inline-block;
  margin-bottom: 0.8rem;
  color: var(--primary);
  font-weight: 700;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.profile-card p {
  margin-bottom: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.stats-grid div {
  background: rgba(15, 118, 110, 0.06);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 0.8rem 0.5rem;
}

.stats-grid strong {
  display: block;
  font-size: 1.5rem;
  color: var(--text);
}

.stats-grid span {
  color: var(--muted);
  font-size: 0.8rem;
}

.about-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 2rem;
  align-items: start;
}

.about-copy p + p {
  margin-top: 1rem;
}

.info-panel,
.skill-card,
.project-card,
.timeline-item,
.edu-card,
.cert-grid > div {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 22px;
  box-shadow: var(--shadow);
}

.info-panel {
  padding: 1.5rem;
}

.info-panel ul {
  margin-top: 1rem;
  display: grid;
  gap: 0.8rem;
}

.info-panel li::before {
  content: '•';
  color: var(--primary);
  font-weight: 700;
  margin-right: 0.5rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.4rem;
}

.skill-card {
  padding: 1.5rem;
}

.skill-card ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1rem;
}

.skill-card li {
  background: rgba(15, 118, 110, 0.08);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.45rem 0.75rem;
  font-size: 0.82rem;
  color: var(--text);
}

.project-card {
  padding: 2rem;
  position: relative;
  overflow: hidden;
}

.project-card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 6px;
  background: linear-gradient(90deg, var(--primary), var(--accent));
}

.project-type {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
  color: var(--primary);
}

.project-card ul {
  margin-top: 1rem;
  display: grid;
  gap: 0.7rem;
  color: var(--text);
}

.project-card li::before {
  content: '✓';
  color: var(--primary);
  font-weight: 700;
  margin-right: 0.5rem;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.2rem;
}

.chip-row span {
  border-radius: 999px;
  background: rgba(15, 118, 110, 0.08);
  border: 1px solid var(--border);
  padding: 0.45rem 0.7rem;
  color: var(--text);
  font-size: 0.8rem;
}

.timeline {
  display: grid;
  gap: 1.5rem;
}

.timeline-item {
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 1rem;
  padding: 1.6rem;
}

.timeline-badge {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-strong));
  margin-top: 0.45rem;
  box-shadow: 0 0 0 6px rgba(15, 118, 110, 0.08);
}

.timeline-meta {
  color: var(--primary);
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.employer {
  font-weight: 600;
  color: var(--text);
  margin-bottom: 0.7rem;
}

.timeline-item ul {
  margin-top: 0.8rem;
  display: grid;
  gap: 0.5rem;
  color: var(--muted);
}

.timeline-item li::before {
  content: '—';
  margin-right: 0.5rem;
  color: var(--primary);
}

.edu-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.edu-card {
  padding: 1.6rem;
}

.edu-card span {
  color: var(--muted);
}

.cert-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.cert-grid > div {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
  padding: 1.1rem;
  text-align: center;
  font-weight: 600;
  color: var(--text);
}

.contact-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.contact-links {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.contact-links a {
  padding: 0.8rem 1.1rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
}

.site-footer {
  border-top: 1px solid var(--border);
  padding: 1.4rem 0 2.2rem;
}

.footer-wrap {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.theme-toggle {
  position: fixed;
  right: 1.2rem;
  top: 1rem;
  z-index: 1000;
  width: 52px;
  height: 52px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--surface-strong);
  color: var(--text);
  box-shadow: var(--shadow);
  cursor: pointer;
}

.theme-icon {
  font-size: 1.1rem;
}

@media (max-width: 900px) {
  .hero-grid,
  .about-grid,
  .skills-grid,
  .edu-grid,
  .cert-grid,
  .contact-wrap {
    grid-template-columns: 1fr;
  }

  .contact-wrap {
    display: grid;
  }

  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .main-nav {
    display: none;
  }

  .section {
    padding: 5rem 0;
  }

  .hero {
    padding-top: 3.5rem;
  }

  .stats-grid,
  .skills-grid,
  .cert-grid,
  .edu-grid {
    grid-template-columns: 1fr;
  }

  .theme-toggle {
    top: auto;
    bottom: 1rem;
    right: 1rem;
  }
}
