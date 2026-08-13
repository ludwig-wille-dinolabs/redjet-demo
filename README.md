# RedJet — Website Demo

Konzept-Demo für RedJet, eine dezentrale Business-Aviation-Plattform. Statische Multi-Page-Website, kein Build-Schritt nötig.

## Struktur

```
/
├── index.html              Startseite (Hero, Für Kunden, Für Piloten, Das Flugzeug)
├── unsere-vision.html
├── unsere-leitlinien.html
├── services.html
├── unsere-expertise.html
├── kontakt.html
├── style.css                gemeinsames Stylesheet
├── script.js                 gemeinsames Script (Nav, Menü, Buchungsformular)
└── assets/                   Bilder (WebP)
```

## Lokal öffnen

Einfach `index.html` per Doppelklick im Browser öffnen — funktioniert ohne Server.
(Für die volle Erfahrung mit korrektem Routing empfiehlt sich trotzdem ein lokaler Server, z. B. `python3 -m http.server` im Projektordner, dann `http://localhost:8000` aufrufen.)

## Deployment auf Render

1. Repository auf GitHub pushen.
2. Auf [render.com](https://render.com) → **New → Static Site**.
3. Repository verbinden, **Build Command** leer lassen, **Publish Directory** auf `.` (Projekt-Root) setzen.
4. Deploy — fertig.

## Bearbeiten in Cursor

Alle Seiten teilen sich `style.css` und `script.js`. Änderungen am Design (Farben, Typografie) zentral in `style.css` unter `:root` (CSS-Variablen oben in der Datei). Neue Unterseiten am einfachsten durch Kopieren einer bestehenden `.html`-Datei und Anpassen von `<main>`-Inhalt, Nav/Menü/Footer sind auf jeder Seite identisch.

## Hinweis

Buchungsformular, Kontaktformular und Warteliste sind funktionale Demos (JavaScript, kein Backend) — es werden keine echten Daten verarbeitet oder Preise berechnet.
