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
Nach jeder Änderung `roulette3d.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`. Nur Spielgeld, im Menü mit 18+ gekennzeichnet und im Eltern-Bereich ausblendbar.

## Kneipen-Automat Trio (3D)

Liegt in `automat/automat3d.js` und wird erst beim Antippen geladen. Quellcode in `automat/src`, Bauen mit `cd automat && npm install && npm run build`. `npm test` prüft Gewinnplan, Ausspielungen und Rückzahlung.
Nach jeder Änderung `automat3d.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`. Nur Spielgeld, 18+, im Eltern-Bereich ausblendbar. Name, Sonne, Schriftzug und Töne sind eigene Entwürfe.

## Purzelwelt 3D

Eigene 3D-Klötzchenwelt für 1 bis 4 Kinder mit fünf Spielen: Hindernislauf (3 Strecken), Sternenjagd, Bröselboden, Farbalarm und Bauinsel (3 Speicherplätze im Browser). Jedes Kind bekommt ein eigenes, zu ihm gedrehtes Bild. Liegt in `purzelwelt/purzelwelt.js` und wird erst beim Antippen geladen. Quellcode in `purzelwelt/src` (`worlds.js` Strecken und Inseln, `physics.js`, `bots.js` Computer-Gegner, `figures.js` Figuren und Hüte, `view.js` 3D-Bild, `main.js` Ablauf und Bedienung, `audio.js` Töne), Bauen mit `cd purzelwelt && npm install && npm run build`. `npm test` prüft, dass jede Strecke schaffbar ist.
Nach jeder Änderung `purzelwelt.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`. Name, Figuren, Welten, Töne und Musik sind eigene Entwürfe.
