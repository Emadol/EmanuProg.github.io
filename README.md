# 🚀 EmanuProg — Il portfolio di Emanuele Dolce

> EmanuProg è il sito delle applicazioni e dei progetti "open source" di Emanuele.
> Realizzato da **Emanuele Dolce** ✨

🌐 **Online:** [emanuprog.work](https://emanuprog.work/) · 🐙 **GitHub:** [@Emadol](https://github.com/Emadol) · 🔗 emanuprog.me

ℹ️ Il sito è in inglese; questa guida è in italiano.

---

## 📚 Indice

- [👋 Di cosa parla](#-di-cosa-parla)
- [🎨 Cosa c'è nella pagina](#-cosa-cè-nella-pagina)
- [💼 Progetti](#-progetti)
- [✨ Animazioni](#-animazioni)
- [⚙️ Come funziona](#️-come-funziona)
- [🗂️ Struttura del progetto](#️-struttura-del-progetto)
- [🖥️ Avvio in locale](#️-avvio-in-locale)
- [🚢 Pubblicazione](#-pubblicazione)
- [♿ Accessibilità](#-accessibilità)
- [🔐 Sicurezza e privacy](#-sicurezza-e-privacy)
- [🛠️ Modificare il sito](#️-modificare-il-sito)
- [⏪ Ripristinare la grafica precedente](#-ripristinare-la-grafica-precedente)
- [⚖️ Note legali](#️-note-legali)

---

## 👋 Di cosa parla

È un portfolio in una sola pagina che presenta Emanuele Dolce:

💻 Sviluppatore web · 🧩 Sviluppatore software · 🔌 Sviluppatore hardware · 🎨 Artista grafico · 🧠 Designer di esperienze utente · 🧊 Modellatore 3D · 🎬 Creatore di video, foto e audio

---

## 🎨 Cosa c'è nella pagina

| Sezione | Cosa trovi |
|---|---|
| 🏠 **Copertina** | Il nome su due livelli con il ritratto in mezzo, i ruoli e i pulsanti **View CV** e **Download CV** |
| 💼 **Portfolio** | Sei schede progetto, ognuna con la sua finestra di dettaglio |
| 🧠 **Skills and competences** | Competenze tecniche e creative, con i pulsanti del CV |
| ✉️ **Contact Me** | Il modulo di contatto |
| 📍 **Piè di pagina** | Sede, social (Instagram, GitHub, X, YouTube, LinkedIn) e note legali |

---

## 💼 Progetti

| | Progetto | Link |
|---|---|---|
| ▶️ | Canale **YouTube** | [youtube.com/@emanu680](https://www.youtube.com/@emanu680) |
| 🎓 | Corsi su **Udemy** | [udemy.com/user/emanu-680](https://www.udemy.com/user/emanu-680/) |
| 🐙 | Profilo **GitHub** | [github.com/Emadol](https://github.com/Emadol) |
| 🏛️ | **SCU** — sito del museo realizzato durante il Servizio Civile Universale | [Museo Civico Castellana Sicula](https://emadol.github.io/MuseoCivicoCastellanaSicula/) |
| 🎮 | **HANGMAN THE GAME** — progetto di gruppo scolastico per la Maker Faire Roma 2023 | [hangmangame.it](https://hangmangame.it/) · [file del progetto](https://github.com/HangMan-The-Game) · [versione PC](https://github.com/Emadol/hangman_the_game_PC_version) |
| 🚁 | Attestato drone **Open Subcategory A1-A3** | [attestato](assets/esrc/UAV-certificate.jpg) |

📄 **CV:** [assets/esrc/CV.pdf](assets/esrc/CV.pdf)

---

## ✨ Animazioni

| Effetto | Dove | Dispositivi |
|---|---|---|
| 📊 Barra di scorrimento in alto e **percentuale** nel pulsante per tornare su | Tutta la pagina | Tutti |
| ➤ Freccette che inseguono il mouse e spariscono quando si ferma | Tutta la pagina | 🖱️ Mouse / trackpad |
| 🎀 Nastro dei ruoli che scorre insieme alla pagina | Sotto la copertina | Tutti |
| 🫧 Ruoli che compaiono uno a uno, luce che pulsa, freccia che rimbalza | Copertina | Tutti |
| 🌊 Titoli, schede, competenze e campi che entrano scorrendo | Tutta la pagina | Tutti |
| 🃏 Inclinazione 3D e riflettore sulle schede | Portfolio | 🖱️ Mouse / trackpad |
| 🧲 Pulsanti magnetici | Copertina, competenze, contatti | 🖱️ Mouse / trackpad |
| 💧 Onda al clic o al tocco | Pulsanti | Tutti |
| 🔄 Icone social che ruotano, competenze evidenziate | Piè di pagina, competenze | 🖱️ Mouse / trackpad |

😌 Se il sistema chiede di **ridurre il movimento**, le animazioni decorative si spengono. L'indicatore di scorrimento resta, perché è un'informazione.

---

## ⚙️ Come funziona

È un **sito statico**: nessuna compilazione, nessun framework, nessun server applicativo, niente da installare.

- 🧱 **HTML** — tutti i contenuti sono in `index.html`
- 🎨 **CSS** — Bootstrap 5, più `site.css` (impaginazione e grafica) e `motion.css` (animazioni)
- ⚡ **JavaScript** — puro, senza librerie di animazione
  - `site.js`: menu mobile, sezione attiva, pulsante "torna su", profondità della copertina, riflettore, pulsanti magnetici
  - `motion.js`: avanzamento dello scorrimento, freccette, nastro, comparse, onda, inclinazione delle schede
- 🪟 **Finestre dei progetti** — finestre modali di Bootstrap: si chiudono con `Esc` e il focus torna alla scheda
- ✉️ **Modulo di contatto** — il browser lo invia a [Web3Forms](https://web3forms.com/), che lo inoltra via e-mail
- 🔤 **Caratteri** — Montserrat e Lato da Google Fonts; icone Font Awesome 4 (locali)

🪶 **Prestazioni:** le immagini più in basso si caricano solo quando servono, le animazioni usano soprattutto `transform` e `opacity` e i cicli si fermano quando nulla si muove.

---

## 🗂️ Struttura del progetto

```text
📦 EmanuProg.github.io
├── 📄 index.html              # l'intera pagina
├── 📁 assets
│   ├── 📁 css                 # site.css, motion.css (+ file della vecchia grafica)
│   ├── 📁 js                  # site.js, motion.js (+ file della vecchia grafica)
│   ├── 📁 bootstrap           # Bootstrap 5
│   ├── 📁 fonts               # Font Awesome
│   ├── 📁 img                 # ritratto, icona, immagini del portfolio
│   └── 📁 esrc                # 🔒 documenti originali: CV e attestato
├── 📁 .github/workflows       # pubblicazione su GitHub Pages
├── 📄 manifest.json · robots.txt · sitemap.xml · ads.txt
└── 📄 CNAME                   # dominio personalizzato
```

---

## 🖥️ Avvio in locale

```bash
git clone https://github.com/Emadol/EmanuProg.github.io.git
cd EmanuProg.github.io
python -m http.server 8000
```

Poi apri 👉 <http://localhost:8000>

---

## 🚢 Pubblicazione

Il sito è su **GitHub Pages** con il dominio `emanuprog.work`.

1. 🌿 Lavora su un ramo separato
2. 🔍 Controlla in locale
3. 🔀 Unisci in `main`
4. 🤖 GitHub Actions pubblica in automatico

⚠️ Ogni push su `main` va online. I workflow pubblicano il repository, quindi **non salvare mai nulla di privato**.

---

## ♿ Accessibilità

⌨️ Navigazione da tastiera con focus visibile · ⏭️ Link per saltare al contenuto · 🏷️ Campi del modulo con etichette · 🖼️ Testo alternativo per le immagini significative · 👆 Comandi comodi al tocco · 📱 Adatto da telefono a schermo grande · 😌 Supporto a "riduci movimento"

---

## 🔐 Sicurezza e privacy

- 🚫 Nessuno script di analisi o tracciamento
- 🛡️ Una Content Security Policy limita gli script ai file del sito
- 🔑 La chiave di accesso Web3Forms è pubblica per come funziona il servizio; non aggiungere mai chiavi segrete al codice
- 🌍 Google Fonts e Web3Forms sono servizi esterni

---

## 🛠️ Modificare il sito

| Voglio… | Modifica |
|---|---|
| ✏️ Cambiare testi, competenze o link | `index.html` |
| ➕ Aggiungere un progetto | Una scheda nella lista `works` e la sua finestra in fondo a `index.html` |
| 🎨 Cambiare i colori | Le variabili all'inizio di `assets/css/site.css` |
| 🎞️ Cambiare o togliere un'animazione | `assets/css/motion.css` e `assets/js/motion.js` |

---

## ⏪ Ripristinare la grafica precedente

Il sito com'era prima del rifacimento è salvato nel ramo
🗄️ [`archive/pre-redesign-2026-12-30`](https://github.com/Emadol/EmanuProg.github.io/tree/archive/pre-redesign-2026-12-30). Non cancellarlo.

---

## ⚖️ Note legali

Le note legali e le informazioni su privacy e cookie sono nel [piè di pagina del sito](https://emanuprog.work/).
© Emanuele Dolce. Nomi, immagini e marchi di terzi appartengono ai rispettivi proprietari.

---

💜 *Fatto con curiosità, codice e un drone o due.* 🚁
