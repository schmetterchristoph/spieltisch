#!/bin/sh
# Baut download/Spielzeit.apk. Einmalig: apt-get install aapt apksigner zipalign dalvik-exchange libandroid-23-java
# Der Signierschlüssel gehört NICHT ins Repo. Aufruf: SCHLUESSEL=/pfad/spielzeit.keystore PASSWORT_DATEI=/pfad/passwort.txt sh bauen.sh
# Updates lassen sich nur mit demselben Schlüssel installieren. Bei jeder neuen APK versionCode im Manifest erhöhen.
set -e
cd "$(dirname "$0")"; H=$PWD; R=$H/../..; J=/usr/lib/android-sdk/platforms/android-23/android.jar; B=$(mktemp -d); trap 'rm -rf "$B"' EXIT
mkdir -p "$B/k" "$B/a/handy" "$B/a/zeit" "$B/d"
cp "$R/handy/index.html" "$B/a/handy/"; cp "$R/zeit/zeit.js" "$B/a/zeit/"
javac -nowarn --release 8 -encoding UTF-8 -cp "$J" -d "$B/k" $(find src -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output="$B/d/classes.dex" "$B/k"
aapt package -f -M AndroidManifest.xml -S res -A "$B/a" -I "$J" -F "$B/1.apk" "$B/d"
zipalign -f 4 "$B/1.apk" "$B/2.apk"
apksigner sign --ks "$SCHLUESSEL" --ks-pass "file:$PASSWORT_DATEI" --out "$R/download/Spielzeit.apk" "$B/2.apk"
rm -f "$R/download/Spielzeit.apk.idsig"
apksigner verify --verbose "$R/download/Spielzeit.apk" | head -5
