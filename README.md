# 🚀 EmanuProg — Emanuele Dolce's Portfolio

> EmanuProg is a site for Emanuele's "open source" applications and projects.
> Made by **Emanuele Dolce** ✨

🌐 **Live:** [emanuprog.work](https://emanuprog.work/) · 🐙 **GitHub:** [@Emadol](https://github.com/Emadol) · 🔗 emanuprog.me

---

## 📚 Contents

- [👋 About](#-about)
- [🎨 What's on the page](#-whats-on-the-page)
- [💼 Projects](#-projects)
- [✨ Animations](#-animations)
- [⚙️ How it works](#️-how-it-works)
- [🗂️ Project structure](#️-project-structure)
- [🖥️ Run it locally](#️-run-it-locally)
- [🚢 Deployment](#-deployment)
- [♿ Accessibility](#-accessibility)
- [🔐 Security and privacy](#-security-and-privacy)
- [🛠️ Editing the site](#️-editing-the-site)
- [⏪ Restoring the previous design](#-restoring-the-previous-design)
- [⚖️ Legal](#️-legal)

---

## 👋 About

A one-page portfolio presenting Emanuele Dolce:

💻 Web Developer · 🧩 Software Developer · 🔌 Hardware Developer · 🎨 Graphic Artist · 🧠 User Experience Designer · 🧊 3D Modeller · 🎬 Video/Photo/Audio Maker

---

## 🎨 What's on the page

| Section | What you find |
|---|---|
| 🏠 **Hero** | The name in two layers with a portrait between them, the roles, **View CV** and **Download CV** |
| 💼 **Portfolio** | Six project cards, each opening a detail window |
| 🧠 **Skills and competences** | Technical and creative skills, plus the CV buttons |
| ✉️ **Contact Me** | A contact form |
| 📍 **Footer** | Location, social links (Instagram, GitHub, X, YouTube, LinkedIn) and legal notices |

---

## 💼 Projects

| | Project | Link |
|---|---|---|
| ▶️ | **YouTube** channel | [youtube.com/@emanu680](https://www.youtube.com/@emanu680) |
| 🎓 | **Udemy** courses | [udemy.com/user/emanu-680](https://www.udemy.com/user/emanu-680/) |
| 🐙 | **GitHub** profile | [github.com/Emadol](https://github.com/Emadol) |
| 🏛️ | **SCU** — museum website made during the Universal Civil Service | [Museo Civico Castellana Sicula](https://emadol.github.io/MuseoCivicoCastellanaSicula/) |
| 🎮 | **HANGMAN THE GAME** — school team project for Rome Maker Faire 2023 | [hangmangame.it](https://hangmangame.it/) · [project files](https://github.com/HangMan-The-Game) · [PC version](https://github.com/Emadol/hangman_the_game_PC_version) |
| 🚁 | **Open Subcategory A1-A3** drone certificate | [certificate](assets/esrc/UAV-certificate.jpg) |

📄 **CV:** [assets/esrc/CV.pdf](assets/esrc/CV.pdf)

---

## ✨ Animations

| Effect | Where | Devices |
|---|---|---|
| 📊 Scroll bar at the top and **percentage** in the back-to-top button | Whole page | All |
| ➤ Arrows that chase the mouse and fade when it stops | Whole page | 🖱️ Mouse / trackpad |
| 🎀 Role ribbon that slides as you scroll | Under the hero | All |
| 🫧 Roles popping in, breathing background light, bouncing down arrow | Hero | All |
| 🌊 Titles, cards, skills and form fields entering on scroll | Whole page | All |
| 🃏 3D tilt and spotlight on project cards | Portfolio | 🖱️ Mouse / trackpad |
| 🧲 Magnetic buttons | Hero, About, Contact | 🖱️ Mouse / trackpad |
| 💧 Ripple on click or tap | Buttons | All |
| 🔄 Spinning social icons, highlighted skills | Footer, About | 🖱️ Mouse / trackpad |

😌 If your system asks for **reduced motion**, decorative animations are turned off. The scroll indicator stays, because it is information.

---

## ⚙️ How it works

A plain **static website**: no build step, no framework, no backend, nothing to install.

- 🧱 **HTML** — all content is in `index.html`
- 🎨 **CSS** — Bootstrap 5 plus `site.css` (layout and design) and `motion.css` (animations)
- ⚡ **JavaScript** — vanilla, no animation libraries
  - `site.js`: mobile menu, current section, back-to-top, hero depth, spotlight, magnetic buttons
  - `motion.js`: scroll progress, mouse arrows, ribbon, scroll reveals, ripple, card tilt
- 🪟 **Project windows** — Bootstrap modals: `Esc` closes them and focus returns to the card
- ✉️ **Contact form** — sent by the browser to [Web3Forms](https://web3forms.com/), which forwards it by e-mail
- 🔤 **Fonts** — Montserrat and Lato from Google Fonts; icons from Font Awesome 4 (local)

🪶 **Performance choices:** images below the fold load lazily, animations mostly use `transform` and `opacity`, and animation loops stop when nothing moves.

---

## 🗂️ Project structure

```text
📦 EmanuProg.github.io
├── 📄 index.html              # the whole page
├── 📁 assets
│   ├── 📁 css                 # site.css, motion.css (+ files of the old design)
│   ├── 📁 js                  # site.js, motion.js (+ files of the old design)
│   ├── 📁 bootstrap           # Bootstrap 5
│   ├── 📁 fonts               # Font Awesome
│   ├── 📁 img                 # portrait, icon, portfolio images
│   └── 📁 esrc                # 🔒 original documents: CV and certificate
├── 📁 .github/workflows       # GitHub Pages deployment
├── 📄 manifest.json · robots.txt · sitemap.xml · ads.txt
└── 📄 CNAME                   # custom domain
```

---

## 🖥️ Run it locally

```bash
git clone https://github.com/Emadol/EmanuProg.github.io.git
cd EmanuProg.github.io
python -m http.server 8000
```

Then open 👉 <http://localhost:8000>

---

## 🚢 Deployment

Hosted on **GitHub Pages** with the custom domain `emanuprog.work`.

1. 🌿 Work on a separate branch
2. 🔍 Check it locally
3. 🔀 Merge into `main`
4. 🤖 GitHub Actions publishes it automatically

⚠️ Every push to `main` goes live. The workflows publish the repository, so **never commit anything private**.

---

## ♿ Accessibility

⌨️ Keyboard navigation with visible focus · ⏭️ "Skip to content" link · 🏷️ Labelled form fields · 🖼️ Alternative text for meaningful images · 👆 Touch-friendly controls · 📱 Responsive from phones to wide screens · 😌 Reduced-motion support

---

## 🔐 Security and privacy

- 🚫 No analytics or tracking scripts
- 🛡️ A Content Security Policy limits scripts to the site's own files
- 🔑 The Web3Forms access key is public by design; never add secret keys to the code
- 🌍 Google Fonts and Web3Forms are external services

---

## 🛠️ Editing the site

| I want to… | Edit |
|---|---|
| ✏️ Change text, skills or links | `index.html` |
| ➕ Add a project | Add one card in the `works` list and its modal at the bottom of `index.html` |
| 🎨 Change colours | The variables at the top of `assets/css/site.css` |
| 🎞️ Change or remove an animation | `assets/css/motion.css` and `assets/js/motion.js` |

---

## ⏪ Restoring the previous design

The site as it was before the redesign is saved in the branch
🗄️ [`archive/pre-redesign-2026-12-30`](https://github.com/Emadol/EmanuProg.github.io/tree/archive/pre-redesign-2026-12-30). Do not delete it.

---

## ⚖️ Legal

The legal notices, privacy and cookie information are in the [footer of the website](https://emanuprog.work/).
© Emanuele Dolce. Third-party names, images and trademarks belong to their respective owners.

---

💜 *Made with curiosity, code and a drone or two.* 🚁
