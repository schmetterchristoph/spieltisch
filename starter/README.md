# Spieltisch.exe

Kleiner Windows-Starter: öffnet die App von GitHub Pages als App-Fenster in Edge (Vollbild beim ersten Antippen, Viereck oben rechts schaltet es aus) (oder Chrome), mit eigenem Browserprofil unter %LOCALAPPDATA%\Spieltisch.

Bauen (Linux/macOS):

    go install github.com/akavel/rsrc@latest
    rsrc -ico app.ico -arch amd64 -o rsrc_windows_amd64.syso
    GOOS=windows GOARCH=amd64 go build -trimpath -ldflags "-H=windowsgui -s -w" -o Spieltisch.exe .
