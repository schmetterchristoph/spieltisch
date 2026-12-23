// Spieltisch-Starter: öffnet die Spieltisch-App (GitHub Pages) als Vollbild-Fenster in Edge oder Chrome.
// Die App selbst kommt immer frisch von der Internetadresse, also kommen Updates automatisch an.
package main

import (
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
	"unsafe"
)

const appURL = "https://schmetterchristoph.github.io/spieltisch/Spieltisch.html"

func browsers() []string {
	var l []string
	for _, env := range []string{"ProgramFiles(x86)", "ProgramFiles", "LOCALAPPDATA"} {
		b := os.Getenv(env)
		if b == "" {
			continue
		}
		l = append(l, filepath.Join(b, `Microsoft\Edge\Application\msedge.exe`), filepath.Join(b, `Google\Chrome\Application\chrome.exe`))
	}
	return l
}

func msg(text string) {
	u := syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW")
	t, _ := syscall.UTF16PtrFromString(text)
	c, _ := syscall.UTF16PtrFromString("Spieltisch")
	u.Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(c)), 0x40)
}

func main() {
	prof := filepath.Join(os.Getenv("LOCALAPPDATA"), "Spieltisch", "Browserprofil")
	os.MkdirAll(prof, 0o755)
	args := []string{"--app=" + appURL, "--start-fullscreen", "--user-data-dir=" + prof, "--no-first-run", "--no-default-browser-check", "--autoplay-policy=no-user-gesture-required", "--disable-pinch", "--overscroll-history-navigation=0"}
	for _, b := range browsers() {
		if _, err := os.Stat(b); err == nil {
			cmd := exec.Command(b, args...)
			if cmd.Start() == nil {
				return
			}
		}
	}
	msg("Microsoft Edge oder Google Chrome wurde nicht gefunden.\nBitte einen der beiden Browser installieren.")
}
