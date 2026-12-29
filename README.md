# SFI CD Prep

A lightweight, zero-dependency web app built to practice for the **SFI Course C (~A2)** and **Course D (~B1)** national exams. Built with pure Vanilla HTML, CSS, and JavaScript—hosted directly on GitHub Pages with no build step or backend required.

## Features

- **Dashboard (`Hem`)**: Daily goal tracker (Relaxed 15m / Standard 30m / Intensive 60m), streak counter, weak-spot overview, and **SFI C / D / Both** level toggle.
- **Vocabulary (`Ord`)**: Spaced-repetition (SRS) flashcards across everyday life, health, housing, work/studies, society/news, and connectors—with `en`/`ett` forms, plurals, audio, and saved words.
- **Grammar (`Grammatik`)**: Interactive drills covering V2 word order, BIFF rule (subordinate clauses), verb tenses & groups 1–4, `en`/`ett`, plurals, adjectives, pronouns, and prepositions.
- **Reading (`Läsa`) & Listening (`Höra`)**: Exam-style short notices, articles, dialogues, and announcements with comprehension checks, hideable transcripts, and customizable `sv-SE` voice playback.
- **Writing (`Skriva`) & Speaking (`Tala`)**: Informal and formal task prompts with word counters, phrase banks, checklists, model answers, and individual/paired speaking simulators.
- **Cheat Sheet (`Fuskblad`)**: Quick-reference tables for verb groups, top irregular verbs, sentence structure, and useful exam phrases.
- **Timed Mock Exam**: Back-to-back C or D practice flow with a countdown timer.
- **Cross-Device Sync**: Export and import your `localStorage` progress as a JSON file to move seamlessly between desktop and mobile.

## Tech Stack

- Vanilla HTML, CSS, and JavaScript
- Web Speech API (`speechSynthesis` / `SpeechRecognition`)
- `localStorage` for offline progress persistence
- GitHub Pages for hosting

## Screenshots

### Dashboard

![SFI Prep dashboard](screenshots/screenshot1.jpg)

### Practice View

![SFI Prep practice view](screenshots/screenshot2.jpg)

## Usage

### Run on the Web / iPhone
1. Open the live GitHub Pages URL: `https://<your-username>.github.io/sfi-prep/`
2. On iPhone Safari, tap **Share → Add to Home Screen** to use it like a standalone app.
3. For better Swedish voice quality, enable **Enhanced/Premium** Swedish voices in your OS settings (macOS / iOS) or open the app in **Microsoft Edge** on desktop.

### Run Locally
Clone or download the repo and open `index.html` directly in your browser.

```bash
git clone [https://github.com/](https://github.com/)<your-username>/sfi-prep.git
cd sfi-prep
open index.html