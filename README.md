# Sheyla Spiess – Portfolio
> Eigenes WordPress-Theme für mein persönliches Portfolio, entstanden im Modul Interaktive Medien 5 (HS26) an der FHGR.

🌐 **Live:** [sheylaspiess.ch](https://www.sheylaspiess.ch)

<!-- TODO: Screenshots in docs/screenshots/ ablegen und hier verlinken -->
![Startseite](docs/screenshots/startseite.png)
![Projektseite](docs/screenshots/projektseite.png)

## 💡 Projektidee
<!-- TODO: In 3–5 Sätzen in eigenen Worten: Was ist die Idee? Für wen ist die Seite? Was soll sie über dich zeigen? -->

Ein interaktives Portfolio, das meine Projekte nicht als klassische Liste zeigt, sondern als Kartenstapel, den man wie echte Karten durchwischen kann. Die Seite ist in bildschirmfüllende Abschnitte gegliedert (Hero, Work, About, Contact), die beim Scrollen einrasten und mit Animationen erscheinen.

## ✨ Features
- **Eigenes WordPress-Theme** mit Modulen, die im Backend frei kombiniert werden können (Carbon Fields)
- **Eigener Post Type `project`** mit Bild, Beschreibung, Lead und Text
- **Kartenstapel-Slider** für die Projekte: wischen mit Maus oder Finger, Pfeile und Punkte
- **Seitenübergang** (View Transitions API): Das Projektbild wächst von der Karte in die Projektseite
- **Scroll-Animationen**: Titel gleiten aus einer Maske, Inhalte erscheinen gestaffelt, Karten werden ausgeteilt
- **Hero-Animation**: Bild-Zoom, Titel Buchstabe für Buchstabe, pulsierender Pfeil nach unten
- **Eigener Cursor**: Bubble mit `mix-blend-mode: difference`, die über Links wächst
- **Scroll-Snapping** zwischen den Abschnitten
- **Responsive** mit Hamburger-Menü auf dem Handy
- **Barrierefreiheit**: `prefers-reduced-motion` wird berücksichtigt, Fokus-Zustände, ARIA-Labels, Inhalte bleiben ohne JavaScript sichtbar

## 🛠️ Technologien
- WordPress mit eigenem Theme (PHP)
- [Carbon Fields](https://carbonfields.net/) für die Inhaltsfelder
- HTML, CSS (Nesting, Custom Properties, `:has()`, Scroll-Snap, View Transitions)
- JavaScript (Vanilla, IntersectionObserver, Pointer Events)
- Hosting bei Hostpoint, Deployment per SFTP

## 📁 Aufbau
```
├── backend/            Funktionalität (Post Types, Carbon Fields, Getter, Menüs)
│   ├── carbonfields/   Felder für Globales, Module und Projekte
│   ├── cpt/            Post Type "project"
│   └── getter/         Funktionen, die Daten fürs Frontend aufbereiten
├── frontend/
│   ├── assets/         Schrift (Manrope) und Favicons
│   ├── scripts/        main.js (Menü, Slider, Animationen, Cursor)
│   ├── styles/         main.css, Schriften, Resets
│   └── views/          Templates für Layout, Seiten und Module
├── manuals/            Anleitungen zum Erweitern des Themes
└── *.php               WordPress-Template-Dateien
```

## ⚙️ Setup
1. WordPress installieren (z. B. über Hostpoint One-Click-App, siehe [manuals/installation.md](manuals/installation.md)).
2. Plugin **Carbon Fields** installieren und aktivieren.
3. Dieses Repository in `wp-content/themes/portfolio` ablegen und das Theme im Backend aktivieren.
4. Unter **Globales** Logo und Socials erfassen.
5. Unter **Projekte** die Projekte anlegen.
6. Eine Seite als Startseite anlegen und die Module **Hero Startseite**, **Work**, **About me** und **Contact** hinzufügen.
7. Unter **Design → Menüs** die Menüs `main` und `legals` zuweisen.

## 📚 Learnings
<!-- TODO: In eigenen Worten. Fragen als Hilfe:
- Was konntest du am Anfang des Semesters noch nicht, was kannst du jetzt?
- Was hast du über WordPress-Themes, CSS-Animationen oder JavaScript gelernt?
- Was würdest du beim nächsten Projekt anders machen?
-->

## 🧗 Schwierigkeiten
<!-- TODO: In eigenen Worten. Beispiele, an die du dich erinnern könntest:
- Sticky Header + Scroll-Snap: Abschnitte rasten nicht bündig unter dem Header ein (gelöst mit gemessener Header-Höhe als CSS-Variable)
- Kartenstapel: Wischen und Klick auf den Projekt-Link auseinanderhalten
- Versehentliches „Sync Remote -> Local“ hat lokale Änderungen mit alten Server-Dateien überschrieben (mit git revert wiederhergestellt)
-->

## 🔗 Ressourcen
- IM5-Starter-Theme von Lea Moser (FHGR) als Ausgangspunkt
- [Carbon Fields Dokumentation](https://docs.carbonfields.net/)
- [MDN: View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
- [MDN: Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- Schrift [Manrope](https://fonts.google.com/specimen/Manrope) (SIL Open Font License)
- Inspiration für den Cursor: [seqnce.ch](https://seqnce.ch)
- KI-Unterstützung: Claude (Anthropic) für Animationen, Cursor, Favicon und Code-Review
