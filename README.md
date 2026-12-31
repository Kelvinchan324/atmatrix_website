# A.T. Matrix Studio Limited — Company Website Archive

![Status](https://img.shields.io/badge/Status-Archived%20%28Company%20Closed%29-6c757d)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Languages](https://img.shields.io/badge/i18n-EN%20%7C%20%E7%B9%81%E9%AB%94%20%7C%20%E7%AE%80%E4%BD%93-2ea44f)
![Location](https://img.shields.io/badge/Hong%20Kong-STEAM%20%26%20Robotics-d93f0b)

> [!IMPORTANT]
> **Archive Notice — Past Project & Closed Company**  
> **A.T. Matrix Studio Limited (A.T.Matrix)** has ceased operations and is now closed.  
> This repository is kept public strictly as an **archival record and technical reference** of the company, our robotics & STEAM education work, and the React website built to showcase it. Live production services, inquiries, and commercial bookings are no longer active.  
> For current research and robotics work by co-founder Kelvin Chan Chi Kit, visit **[kelvinchanchikit.com](https://kelvinchanchikit.com/)**.

---

## About A.T.Matrix

**A.T. Matrix Studio Limited (A.T.Matrix)** was a Hong Kong-based **STEAM education, robotics engineering, and physical-AI R&D studio** co-founded by **Kelvin Chan, Chum, Damon Mo, and Lucy Lu**.

Our mission was to bridge the gap between theoretical engineering and hands-on making — combining university-level robotics research with accessible workshops, custom educational hardware kits, and rapid prototyping for Hong Kong schools, youth organizations, and industry partners.

### Highlights & Milestones

| HKU × HKSTP Ideation Funding (ARGUS) | Meituan 3rd Low-Altitude Economy Challenge (Champion) |
| :---: | :---: |
| ![Pitching ARGUS at HKU x HKSTP Ideation Programme](public/assets/news/argus-ideation-funding.jpg) | ![Winning Aerial-Ground Integrated Logistics Robot System](public/assets/news/low-altitude-challenge.png) |
| Seed funding awarded for **ARGUS**, our multi-robot telepresence and control platform. | **Creativity Category Champion** for an Aerial-Ground Integrated Logistics Robot System (hybrid VTOL + ground docking). |

| HKU × EMSD Headquarters Exhibition | CAS Cadet Corps 3D Printing & Robotics Workshop |
| :---: | :---: |
| ![Bimanual leader-arm demonstration at EMSD Headquarters](public/assets/news/kelvin-hku-emsd-exhibition.webp) | ![CAS Cadet Corps 3D printing and Unitree Go2 workshop](public/assets/news/cas-3d-printing-workshop.jpg) |
| Live hands-on demonstration of bimanual leader-arm teleoperation at EMSD Headquarters. | Hands-on FDM 3D printing, 3D pen design, and Unitree Go2 robotics workshop for Hong Kong Civil Aid Service cadets. |

---

## What We Built & Offered

### 1. Robotics & Physical-AI R&D Portfolio
Our R&D division developed modular teleoperation, mobile manipulation, and companion robotics prototypes:

| ARGUS Immersive Control Cockpit | Aerial-Ground Bimanual Robot | AI Companion Robots |
| :---: | :---: | :---: |
| ![ARGUS Immersive Robot Control Cockpit](public/assets/rnd/portfolio/generated/argus-cockpit.webp) | ![Aerial-Ground Bimanual Robot](public/assets/rnd/portfolio/generated/aerial-ground-bimanual-robot.webp) | ![AI Companion Robots](public/assets/rnd/portfolio/generated/ai-companion-robots-v2.webp) |
| VR telepresence, leader-follower arms, and foot controls connecting one operator to multiple robot bodies. | Independently steered wheelbase, dual lifting columns, bimanual arm stations, and dual YOLO tracking heads. | Portable emotionally supportive robot testbeds exploring multimodal perception and owner-following behavior. |

### 2. STEAM Education Curriculum & Custom Hardware Kits
We designed **4 structured pathways (15 courses)** covering ages 7–18, paired with custom 3D-printed and Raspberry Pi hardware kits:

| Build Your Own Robotic Arm (`SCC01`) | Build Your Own AI YOLO Tracker (`SCC03`) | Build Your Own Satellite (`RAS04`) |
| :---: | :---: | :---: |
| ![Custom 3D-Printed Robotic Arm Kit](public/assets/courses/catalog/robotic-arm.png) | ![Raspberry Pi AI YOLO Camera Tracker](public/assets/courses/catalog/ai-yolo-tracker.png) | ![Educational CubeSat / CanSat Kit](public/assets/courses/catalog/satellite.png) |
| **STEAM Car Competition Series:** Robotic arm, wheelbase navigation, YOLO vision tracker, and full capstone integration. | **AI Learning Series:** Everyday AI literacy, vibe coding, personal portfolio design, and ML algorithms & math. | **3D Printing & Robotics/Space Series:** Flexi-ball design, 3D pen artistry, FDM basics, Python, CAD, electronics, and CubeSat/CanSat. |

### 3. Engineering & Event Services
- **Unitree Go2 Pro Robotic Dog Demonstrations & Rentals** for school STEM days (such as Kiangsu-Chekiang School AI Activity Day), corporate events, and tech showcases
- **Custom STEAM Camps & Workshops** for schools and youth organizations
- **FDM & Resin 3D Printing & Rapid Prototyping**
- **Custom Robotic System Prototyping**

---

## About This Website (Technical Reference)

This repository contains the complete source code for the A.T.Matrix corporate website — preserved as a reference for anyone studying a full-featured bilingual/trilingual React corporate & catalog site.

### Key Features Implemented
- **React 19 Single-Page Application** with `react-router-dom` v7 (supporting clean browser routes on Netlify and hash routes on GitHub Pages).
- **Trilingual Localization (`EN` / `繁體中文` / `简体中文`):** Hand-crafted English and Traditional Chinese copy with automatic Simplified Chinese conversion powered by `opencc-js`.
- **Interactive Mascot & Assistant (*Little A.T*):** Custom robot mascot animations and built-in FAQ chatbot (`src/components/Chatbot/`).
- **Structured Content Database & Local Admin Editor (`/admin`):** All courses, tracks, services, R&D projects, and news are managed cleanly via [`src/content/content.json`](src/content/content.json) with an authenticated local Node.js admin server (`scripts/local-admin-server.js`) and automatic backups.
- **Automated Quality & SEO Validation:** `npm run validate:site` checks content schemas, Traditional Chinese coverage, image paths, routes, `sitemap.xml`, `robots.txt`, and JSON-LD structured data, backed by GitHub Actions CI.

### Website Pages Included
| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | **Home** | Hero video banner, company introduction, featured tracks, services, and Little A.T assistant |
| `/steam-courses` | **STEAM Courses** | Filterable catalog of all 4 pathways and 15 courses with syllabus modals |
| `/services` | **Services** | Unitree Go2 rental, STEAM camps, 3D printing, and robotic prototyping |
| `/rnd` | **R&D** | Priority robotics research platforms (ARGUS, Aerial-Ground Bimanual, AI Companion) |
| `/news` | **News & Milestones** | Awards, exhibitions, funding announcements, and workshop highlights |
| `/about-us` | **About Us** | Company story, values, and co-founder profiles |
| `/contact-us` | **Contact** | Archived social channels and inquiry links *(no longer actively monitored)* |
| `/admin` | **Local CMS Editor** | Local-only password-protected content editor for `content.json` |

---

## Running Locally (Reference Only)

If you would like to preview the archived website locally:

```bash
# 1. Clone the repository
git clone https://github.com/Kelvinchan324/atmatrix_website.git
cd atmatrix_website

# 2. Install dependencies (Node.js 20 LTS recommended)
npm ci

# 3. Start the local development server (http://localhost:3000)
npm start
```

Additional engineering & operations documentation preserved from when the company was active:
- [Website Operations Handbook](OPERATIONS_GUIDE.md)
- [Content Administrator Guide](ADMIN_GUIDE.md) · [繁體中文管理員快速指南](docs/ADMIN_QUICKSTART_ZH-HANT.md)
- [Deployment Guide](DEPLOYMENT_GUIDE.md) · [SEO Guide](SEO_GUIDE.md) · [Changelog](docs/CHANGELOG.md)

---

## Repository Structure

```text
atmatrix_website/
├── README.md                     # Archival overview & company showcase (this file)
├── public/
│   ├── assets/                   # Photos, hardware catalog images, R&D renders, mascot & videos
│   └── index.html                # SEO metadata & organization schema
├── src/
│   ├── components/               # Header, Footer, Home, Chatbot, SEO, PageSectionNav
│   ├── content/                  # content.json, Traditional/Simplified Chinese helpers
│   ├── context/                  # LanguageContext (EN / ZH-Hant / ZH-Hans)
│   └── pages/                    # SteamCourses, Services, RnD, News, AboutUs, ContactUs, Admin
├── scripts/                      # Local admin server, backup tool & automated site validator
└── docs/                         # Archived operational & release documentation
```

---

## Ownership & Archive Note

Copyright © A.T. Matrix Studio Limited. Retained publicly for portfolio and educational reference only; no open-source license is granted for commercial reuse of company branding, photographs, or proprietary course materials.
