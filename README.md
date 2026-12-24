# Todo-Glücksrad

Glücksrad für Todos als Web-App (PWA): Liste einfügen, drehen, eine Aufgabe ziehen. Gedacht für [Things](https://culturedcode.com/things/), funktioniert mit jeder Liste.

**App:** https://blkrk4000.github.io/todo-gluecksrad/

## Bedienung

- Todos in Things markieren, Cmd+C, im Textfeld Cmd+V (eine Zeile ist ein Todo)
- Drehen per Knopf, Klick aufs Rad oder Leertaste; jedes Todo hat die gleiche Chance
- Gezogenes Todo vom Rad nehmen oder Titel kopieren
- Hell/Dunkel folgt dem System, offline nutzbar, installierbar

## Direkt aus Things

`things-makro.applescript` öffnet das Rad mit den markierten Todos, z. B. über Keyboard Maestro (Aktion "Execute an AppleScript"). Die App liest dafür `#t=<Titel>` aus der Adresse.

## Datenschutz

Die Todos bleiben im Browser (localStorage). Der Adressteil nach `#` wird nicht an den Server übertragen.

## Technik

Eine statische Seite, kein Build. Veröffentlichung über GitHub Pages per Actions-Workflow bei jedem Push auf `main`. Bei jeder Änderung die Version in `package.json`, `sw.js` und `index.html` hochzählen.

Entwickelt mit Claude.

## Lizenz

MIT. Schriften Lilita One und Figtree: SIL Open Font License (siehe `fonts/`).
