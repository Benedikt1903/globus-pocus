# Globus Pocus

Ein Geo-Ratespiel fürs Handy: Ein Ort wird genannt, du setzt einen Pin auf der Weltkarte, und je näher du dran bist, desto mehr Punkte bekommst du.

**Spielen:** https://benedikt1903.github.io/globus-pocus/

## Was das Spiel kann

- 493 Orte: alle Hauptstädte, 100 bekannte Städte und 200 Wahrzeichen, jeweils mit Foto
- Allein spielen oder mit bis zu 8 Freunden in einer Lobby (Code oder Einladungslink, alle raten gleichzeitig)
- Profile mit Name und PIN, Pin-Farbe, „Meine Spiele“ mit Historie und Bilanz gegen Freunde
- Emojis an die Mitspieler während einer Lobby-Runde
- Lässt sich als App auf den Home-Bildschirm legen

## Aufbau

- `index.html` – das ganze Spiel (HTML, CSS und JavaScript in einer Datei)
- `bilder.json` – das Foto zu jedem Ort mit Fotograf und Lizenz
- `manifest.webmanifest`, `icons/` – Name und Icon für den Home-Bildschirm
- `bilder/` – Auswahlseite, auf der die Fotos ausgesucht wurden
- Backend: [Supabase](https://supabase.com/) (Login, Datenbank, Echtzeit für die Lobby)

© 2026 Benjamin Ressel

## Datenquellen

- Ländergrenzen, Seen und Flüsse: [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei)
- Gelände- und Satellitenkarte: © Esri und Partner
- Fotos: Wikimedia Commons und Flickr, freie Lizenzen ohne „NC“; Fotograf und Lizenz stehen im Spiel beim Foto
- Kartenbibliothek: [Leaflet](https://leafletjs.com/)
