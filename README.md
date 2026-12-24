# Spieltisch

Spielesammlung für den Touch-Spieltisch der Kinder.

Adresse: https://schmetterchristoph.github.io/spieltisch/

Einmal in Edge oder Chrome öffnen und im Startmenü oben links auf **⬇ Installieren** tippen. Die installierte App lädt bei jedem Start mit Internet die neueste Version von hier und läuft ohne Internet aus dem Zwischenspeicher weiter.

## Flipper 3D

Drei Tische: Kirmesnacht, Villa Schauderstein und Billard-König (Regeln in `rules.js`, Spielfelder in `layout.js`, Aussehen in `paint.js` und `themes.js`). Der 3D-Flipper liegt in `flipper/flipper3d.js` und wird erst beim Antippen geladen. Quellcode in `flipper/src`, Bauen mit `cd flipper && npm install && npm run build`, Physiktest mit `npm test`.
Nach jeder Änderung die Versionsnummer `flipper3d.js?v=…` in `Spieltisch.html` und `sw.js` erhöhen, ebenso `C` in `sw.js`.
Verwendet [three.js](https://threejs.org) (MIT-Lizenz).
