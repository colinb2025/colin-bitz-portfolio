# Colin Bitz — Personal Website Project Spec

## Overview

A personal portfolio website for **Colin Bitz**, a Software Engineer at Northrop Grumman and UVA CS/Data Science graduate. The site serves as a living "about me" — something polished enough to include in a resume, showcasing experience, projects, hobbies, and personality beyond what fits on a single page.

**Stack:** Plain HTML, CSS, JavaScript (no frameworks, no build tools)  
**Deployment:** Static — compatible with GitHub Pages, Vercel, or Netlify  
**Goal:** Memorable, human, and professional — not a generic template

---

## Aesthetic Direction

**Tone:** Clean and technical, but warm and personal. Think: refined engineer with real depth — not a startup bro portfolio. Inspired by editorial design: strong typographic hierarchy, generous white space, intentional color use, and subtle motion that feels considered rather than showy.

**Typography:**
- Display/heading font: `Playfair Display` or `DM Serif Display` — something with personality
- Body font: `DM Mono` or `IBM Plex Sans` — readable, technical, clean
- Load from Google Fonts

**Color Palette:**
- Background: off-white `#F7F5F2` or deep navy `#0D1B2A`
- Primary accent: deep navy or warm amber `#C97D2E`
- Text: near-black `#1A1A1A`
- Muted: `#888`
- Cards/surfaces: white with subtle shadow or slight transparency

**Motion:**
- Smooth scroll
- Staggered fade-in on page load (CSS `animation-delay`)
- Hover states on cards and nav links
- Section reveal on scroll using `IntersectionObserver`

**Layout:**
- Single long-scroll page with sticky nav
- Full-width hero, then centered content column (~720px max)
- Cards for projects and experience
- Grid for skills

---

## File Structure

```
/
├── index.html
├── style.css
├── script.js
└── assets/
    └── (any images or icons)
```

---

## Sections

Build the following sections in order, all on one scrollable page.

---

### 1. Hero

Full-viewport opening section.

- **Name:** Colin Bitz
- **Tagline:** `Software Engineer · Data & Analytics · UVA Computer Science`
- Subtle animated background (e.g. slow gradient shift, or CSS noise texture)
- A short one-liner bio beneath the tagline:
  > "I build software and data systems at Northrop Grumman, compete as a D1 swimmer, and care about work that's actually useful."
- CTA buttons: `View My Work` (scrolls to Projects) and `Get In Touch` (scrolls to Contact)
- Smooth scroll indicator arrow at bottom

---

### 2. About Me

A personal, narrative section — not a bullet list.

Write a 2–3 paragraph narrative in first person that covers:

- Background: B.A. Computer Science with a minor in Data Science at UVA (graduated May 2025, GPA 3.5)
- Current role: Software Engineer at Northrop Grumman in Charlottesville, VA — working on mission-critical systems with a focus on data pipelines, analytics, and cross-platform software
- Personal identity: NCAA D1 Swimmer at UVA (team representative), someone who brings the same discipline and focus from the pool to his technical work
- What drives him: building reliable, data-driven software; working at the intersection of computer science and analytics; interest in finance and data systems

Include a small aside or callout box for **fun facts / personal details** (hobbies placeholder — Colin should fill in 3–4 personal interests beyond swimming and coding, e.g. hiking, woodworking, music, cooking, etc.)

---

### 3. Experience

Timeline-style layout (alternating left/right or clean vertical stack). For each role, show: company, title, date range, location, and 2–3 bullet points (pulled from resume).

#### Roles:

**Northrop Grumman** — Software Engineer *(May 2025 – Present | Charlottesville, VA)*
- Multi-platform software across Linux and Windows using Python, Java, and C#
- Feature owner: live client demos and system validation during sea trials
- Agile Scrum team; increased sprint velocity by 15%
- Mission-critical work: radar accuracy, encrypted data transmission, multi-node sync

**Northrop Grumman** — Data Engineer Intern, Advanced Technology Program *(May 2024 – April 2025 | Linthicum, MD)*
- Autonomous cloud ETL pipelines for executive analytics dashboards
- Optimized data ingestion by 60% using Python Pandas + efficient algorithms
- AR systems integration with senior engineers and government stakeholders

**Truliant Consulting** *(Acquired 2024)* — Data Engineer Intern *(June 2023 – Oct 2023 | Baltimore, MD)*
- REST API integrations with QuickBooks Online, Intuit, and BigTime
- AI-generated financial analytics reports in Power BI; reduced manual workload by 95%
- KPI dashboards that later supported acquisition due diligence

---

### 4. Projects

Card grid layout (2 columns on desktop, 1 on mobile). Each card has: project name, date, short description, tech stack tags, and a GitHub link (placeholder if none).

#### Projects:

> **Note for Colin:** Projects to be added — you mentioned you'll provide these shortly. Use the format below for each:
>
> **Project Name** *(Month Year – Month Year)*
> - What it does (1–2 sentences, plain language)
> - Any interesting technical decisions or outcomes
> - Tech: list of languages/tools/frameworks
> - GitHub: link (or placeholder)

---

### 5. Education

Two cards stacked — UVA first, then McDonogh below.

**University of Virginia** — B.A. Computer Science, Minor in Data Science
*August 2021 – May 2025 | Charlottesville, VA*
GPA: 3.5 | 4x Scholastic All-American | 8x Dean's List

Relevant Coursework: Data Structures & Algorithms, Discrete Math & Theory, Computer Architecture, Software Engineering, Software Testing, Cybersecurity

---

**McDonogh School** — High School Diploma
*2007 – 2021 | Baltimore, MD*
4x Scholastic All-American | 8x Dean's List

Relevant Coursework: AP Statistics, AP Physics, AP Calculus

---

### 6. Leadership

**NCAA Division I Student-Athlete — Swimming & Diving**
*University of Virginia | 2021 – 2025*

- Team Representative: served as the team's liaison to the Athletic Department and University
- Recognized for work ethic, commitment, and consistency across 4 years of D1 competition
- Managed 20+ hours/week of training while maintaining academic excellence and Dean's List status

**Feature Lead — Northrop Grumman**
*2025 – Present*

- Serves as the primary technical point of contact and feature owner for a mission-critical software capability
- Delivers live client demos and supports system validation in high-stakes environments (sea trials)

**Team Captain — McDonogh School Swimming**
*Two-time captain | Baltimore, MD*

- Led the team as a two-time captain at the high school level
- Balanced competitive athletic leadership with strong academic performance

Write a short 2-sentence narrative framing what sustained athletic and professional leadership taught him about accountability, performing under pressure, and showing up consistently.

---

### 7. Skills

Clean grid or tag-cloud layout. Group by category:

| Category | Skills |
|---|---|
| **Languages** | Python, Java, C, C++, C#, JavaScript, HTML, CSS |
| **Frameworks & Tools** | React.js, Django, Power BI, Pandas, NumPy, JUnit, PyUnit |
| **DevOps / Cloud** | Git, Bitbucket, Jira, SonarQube, Heroku, AWS, CI/CD, REST APIs |
| **Databases** | MySQL, PostgreSQL, MongoDB |
| **Core Competencies** | Data Pipelines, System Design, Agile/Scrum, Data Structures & Algorithms, Statistical Analysis |

Use subtle badge/tag styling. Consider a visual proficiency indicator for top languages.

---

### 8. Contact

Simple, friendly closing section.

- Heading: `Let's Connect`
- Short line: "Whether you're looking to collaborate, hire, or just say hello — reach out."
- Contact info:
  - 📧 Email: `cbitz02@gmail.com`
  - 📞 Phone: `443-545-6107`
  - 💼 LinkedIn: `linkedin.com/in/colin-bitz-90b36122b/`
  - 🐙 GitHub: `github.com/colinb2025`
- Optional: a simple HTML contact form (mailto-based is fine for static)

---

## Navigation

Sticky top nav with smooth scroll to each section:

`Colin Bitz` (logo/name, scrolls to top) | `About` | `Experience` | `Projects` | `Education` | `Leadership` | `Skills` | `Contact`

Hamburger menu on mobile.

---

## Responsiveness

- Mobile-first CSS with breakpoints at `768px` and `1024px`
- All sections must be fully usable on phone screens
- Navigation collapses to hamburger on mobile
- Project cards stack to single column on mobile

---

## Accessibility

- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- Proper heading hierarchy (`h1` → `h2` → `h3`)
- `alt` text on all images
- Sufficient color contrast (WCAG AA minimum)
- Keyboard-navigable

---

## Placeholders for Colin to Fill In

These need to be updated before launch:

- [ ] Add projects (you mentioned you'll provide these shortly)
- [ ] Add 3–4 hobbies/personal interests in the About section
- [ ] Add actual GitHub repo links for each project
- [ ] Optionally add a professional headshot photo to the Hero or About section
- [ ] Choose light or dark theme (or implement a toggle)
- [ ] Finalize the domain/deployment target

---

## Claude Code Instructions

When running Claude Code on this project, use the following prompt to kick it off:

```
Read PROJECT.md in full. Build the complete personal website exactly as specified:
- Single index.html, style.css, and script.js
- All 8 sections implemented with real content from the spec
- Aesthetic direction: editorial, typographic, warm and professional
- Fonts loaded from Google Fonts as specified
- IntersectionObserver scroll animations
- Sticky nav with smooth scroll
- Fully mobile responsive
- Accessible semantic HTML

Use placeholder text only where the spec explicitly marks [placeholder]. Otherwise use the real content provided. Do not use any frontend frameworks or build tools.
```