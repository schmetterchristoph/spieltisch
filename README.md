# Spieltisch

Spielesammlung für den Touch-Spieltisch der Kinder.

Adresse: https://schmetterchristoph.github.io/spieltisch/

Einmal in Edge oder Chrome öffnen und im Startmenü oben links auf **⬇ Installieren** tippen. Die installierte App lädt bei jedem Start mit Internet die neueste Version von hier und läuft ohne Internet aus dem Zwischenspeicher weiter.

## Flipper 3D

Drei Tische: Kirmesnacht, Villa Schauderstein und Billard-König (Regeln in `rules.js`, Spielfelder in `layout.js`, Aussehen in `paint.js` und `themes.js`). Der 3D-Flipper liegt in `flipper/flipper3d.js` und wird erst beim Antippen geladen. Quellcode in `flipper/src`, Bauen mit `cd flipper && npm install && npm run build`, Physiktest mit `npm test`.
Nach jeder Änderung die Versionsnummer `flipper3d.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`.
Verwendet [three.js](https://threejs.org) (MIT-Lizenz).

## Roulette 3D

Liegt in `roulette/roulette3d.js` und wird erst beim Antippen geladen. Quellcode in `roulette/src`, Bauen mit `cd roulette && npm install && npm run build`. `npm test` prüft alle Auszahlungen und ob die Kugel fair fällt.
Der ruhende Tisch wird in voller Bildschirmauflösung (bis 4K) in Kacheln berechnet und gespeichert; neu gezeichnet werden nur der Kessel und geänderte Plätze. Die bewegte Nahaufnahme hat fünf Schärfestufen, die sich an der Grafikleistung ausrichten.
Nach jeder Änderung `roulette3d.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`. Nur Spielgeld, im Menü mit 18+ gekennzeichnet und im Eltern-Bereich ausblendbar.

## Kneipen-Automat Trio (3D)

Liegt in `automat/automat3d.js` und wird erst beim Antippen geladen. Quellcode in `automat/src`, Bauen mit `cd automat && npm install && npm run build`. `npm test` prüft Gewinnplan, Ausspielungen und Rückzahlung.
Nach jeder Änderung `automat3d.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`. Nur Spielgeld, 18+, im Eltern-Bereich ausblendbar. Name, Sonne, Schriftzug und Töne sind eigene Entwürfe.

## Purzelwelt 3D

Eigene 3D-Klötzchenwelt für 1 bis 4 Kinder mit fünf Spielen: Hindernislauf (3 Strecken), Sternenjagd, Bröselboden, Farbalarm und Bauinsel (3 Speicherplätze im Browser). Jedes Kind bekommt ein eigenes, zu ihm gedrehtes Bild. Liegt in `purzelwelt/purzelwelt.js` und wird erst beim Antippen geladen. Quellcode in `purzelwelt/src` (`worlds.js` Strecken und Inseln, `physics.js`, `bots.js` Computer-Gegner, `figures.js` Figuren und Hüte, `view.js` 3D-Bild, `main.js` Ablauf und Bedienung, `audio.js` Töne), Bauen mit `cd purzelwelt && npm install && npm run build`. `npm test` prüft, dass jede Strecke schaffbar ist.
Nach jeder Änderung `purzelwelt.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`. Name, Figuren, Welten, Töne und Musik sind eigene Entwürfe.

## Wolkenflug 3D

Flugsimulator für 1 Spieler (ganzes Bild, jede Tischseite). Eigene Insel mit 45 × 45 km, Bergen, Vulkan, Flüssen, 12 Orten und 4 Flugplätzen; vier eigene Flugzeuge mit Cockpit (Kleinflugzeug, Kunstflugzeug, Geschäftsjet, Verkehrsflugzeug). Freier Flug, Ringe-Rundflug (3 Strecken), Landung üben und Linienflug, vier Tageszeiten, vier Wetterlagen, Steuerung "Einfach" (mit Flughilfe) oder "Echt" (Strömungsabriss, Seitenruder), Autopilot mit automatischer Landung, vier Ansichten. Liegt in `flug/flug.js` und wird erst beim Antippen geladen. Einstellungen und Bestwerte: localStorage `spieltisch.flug`.
Quellcode in `flug/src` (`world.js` Insel, `render.js` und `shaders.js` 3D-Bild, `planes.js` Flugzeuge und Cockpits, `sim.js` Flugphysik und Autopilot, `rings.js` Ringstrecken, `main.js` Ablauf und Bedienung, `audio.js` Töne). Bauen mit `cd flug && npm install && npm run build`; `npm run bake` rechnet die Landschaft neu (`bake/bake.mjs`, etwa 2 Minuten). `npm test` prüft Starts, Kurven, Strömungsabriss, Landungen des Autopiloten und ob alle Ringstrecken fliegbar sind (`node test/flug.mjs spatz` prüft nur ein Flugzeug). Tastatur: Pfeile Knüppel, Umschalt/Strg Schub, F Klappen, G Fahrwerk, B Bremse, C Ansicht, Z Autopilot; Gamepad geht auch.
Die Bildschärfe reicht bis 4K, "Bild: Automatisch" passt sie dem Bildtakt an. Nach jeder Änderung `flug.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`. Flugzeuge, Namen, Landschaft und Töne sind eigene Entwürfe.

## Nitro-Nacht 3D

Autorennen in 3D für 1 oder 2 Spieler (ganzes Bild, gegenüber oder nebeneinander). Straßenrennen auf drei Strecken gegen Computer-Gegner und Drag Race mit Reifen warmfahren, Startampel, Schalten und NOS. Sechs eigene Autos, in der Werkstatt mit Motor, Turbo, NOS, Getriebe, Reifen, Farbe, Felgen, Spoiler, Bodykit, Folie und Neonlicht umbaubar; Geld und Autos bleiben im Browser gespeichert (localStorage `spieltisch.nitro`). Liegt in `nitro/nitro.js` und wird erst beim Antippen geladen. Quellcode in `nitro/src` (`cars.js` Autos, `track.js` Strecken, `world.js` Umgebung, `sim.js` Fahrphysik und Gegner, `render.js` und `shaders.js` 3D-Bild, `main.js` Ablauf und Bedienung, `audio.js` Töne), Bauen mit `cd nitro && npm install && npm run build`. `npm test` prüft, dass alle Strecken fahrbar sind und die Drag-Zeiten stimmen.
Die Bildschärfe reicht bis 4K. "Bild: Automatisch" misst den Bildtakt des Bildschirms und passt die Auflösung an. Nach jeder Änderung `nitro.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`. Autos, Namen, Strecken und Musik sind eigene Entwürfe.

## Spielstände und Neustart

Jedes Spiel wird beim Verlassen, beim Schließen des Fensters und zwischendurch alle paar Sekunden im Browser gespeichert (localStorage `spieltisch.stand.<Spiel>`) und beim nächsten Öffnen fortgesetzt. Der Knopf ↻ neben dem Haus startet neu, wenn man ihn 7 Sekunden hält.

Ein neues Spiel in `Spieltisch.html` braucht dafür eine Zeile `const keep={…}`: `on()` sagt, ob gerade eine Partie läuft, `get()` liefert alle Zustandsvariablen, `set(o)` setzt sie zurück. Optional: `rt:1` für Echtzeitspiele (nach dem Laden erst ▶ antippen), `px:1` wenn Positionen in Pixeln gespeichert sind, `v:1` wenn ↻ über statt neben dem Haus sitzen soll, `L` für die Spielerauswahl. Ändern sich `get` oder `set`, werden alte Stände dieses Spiels automatisch verworfen.

## Spielzeit (Handy-App)

Mit der Android-App „Spielzeit“ (`download/Spielzeit.apk`, Seite `handy/`) begrenzen Eltern die Spielzeit am Tisch: Minuten pro Tag, erlaubte Uhrzeiten, +15/+30 Minuten, sofort sperren. Verbunden wird im Eltern-Bereich des Tischs über „Handy verbinden“ mit einem 12-stelligen Code. Ohne verbundenes Handy ist die Funktion aus und der Tisch baut keine Verbindung auf.

`zeit/zeit.js` enthält Regeln und Verbindung für beide Seiten (Test: `node zeit/test/regeln.js`). Vermittelt wird gleichzeitig über drei öffentliche MQTT-Server (HiveMQ, EMQX, Mosquitto), einer genügt; Kanalname und Schlüssel entstehen aus dem Code, die Server sehen nur verschlüsselten Text (AES-256-GCM). Die Einstellungen (`soll`) tragen eine Fassungsnummer `rev`, die höhere gewinnt. Der Tisch speichert sie in localStorage `spieltisch.zeit` und setzt sie auch ohne Internet durch. Er berichtet nur, solange ein Handy zusieht. ntfy.sh ging nicht, weil der Dienst Nachrichten von Webseiten ablehnt.
Nach einer Änderung an `zeit.js` `?v=…` in `Spieltisch.html`, `handy/index.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`.

Die APK (`handy/android`, Bauen mit `bauen.sh`) zeigt die Seite `handy/` von der Internetadresse und ohne Antwort eine eingebaute Kopie. Änderungen an der Seite brauchen also keine neue APK. Der Signierschlüssel liegt nicht im Repo.
