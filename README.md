# Wo zum Globus?

*(früher „Globus Pocus“)* – Ein Ort. Ein Pin. Wie knapp liegst du daneben?

Ein Geo-Ratespiel fürs Handy: Ein Ort wird genannt, du setzt einen Pin auf der Weltkarte, und je näher du dran bist, desto mehr Punkte bekommst du.

**Spielen:** https://benedikt1903.github.io/globus-pocus/

## Was das Spiel kann

- Hunderte Orte: alle Hauptstädte, 100 bekannte Städte und 200 Wahrzeichen, jeweils mit Foto
- Länder-Modus: 194 Länder mit Flagge („Länder“: Name + Flagge, „Nur Flagge“: nur die Flagge) – Treffer ist irgendwo im Land
- Duelle gegen Freunde (zeitversetzt) und Einladungen in die Live-Lobby
- Allein spielen oder mit bis zu 8 Freunden in einer Lobby (Code oder Einladungslink, alle raten gleichzeitig)
- Profile mit Name und PIN, Pin-Farbe, „Meine Spiele“ mit Historie und Bilanz gegen Freunde
- Emojis an die Mitspieler während einer Lobby-Runde
- Push-Nachrichten bei Herausforderungen, Ergebnissen und Einladungen
- Lässt sich als App auf den Home-Bildschirm legen; Android-App über den Play Store in Vorbereitung

## Aufbau

- `index.html` – das ganze Spiel (HTML, CSS und JavaScript in einer Datei)
- `bilder.json` – das Foto zu jedem Ort mit Fotograf und Lizenz
- `laender.json` – vereinfachte Ländergrenzen für die Wertung im Länder-Modus
- `flaggen/` – Flaggen der Länder
- `toene.js` – die Geräusche (im Browser erzeugt)
- `manifest.webmanifest`, `icons/` – Name und Icon für den Home-Bildschirm
- `bilder/` – Auswahlseite, auf der die Fotos ausgesucht wurden
- Backend: [Supabase](https://supabase.com/) (Login, Datenbank, Echtzeit für die Lobby)

© 2026 Benjamin Ressel

## Datenquellen

- Ländergrenzen, Seen und Flüsse: [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei)
- Gelände- und Satellitenkarte: © Esri und Partner
- Fotos: Wikimedia Commons und Flickr, freie Lizenzen ohne „NC“; Fotograf und Lizenz stehen im Spiel beim Foto
- Kartenbibliothek: [Leaflet](https://leafletjs.com/)
- Flaggen: [flag-icons](https://github.com/lipis/flag-icons) (MIT-Lizenz, siehe `flaggen/LICENSE`); Ländergrenzen für die Wertung aus [sane-topojson](https://github.com/etpinard/sane-topojson) (Natural Earth)
