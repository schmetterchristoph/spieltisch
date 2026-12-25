package de.spieltisch.spielzeit;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Zeigt die Seite handy/ des Spieltischs. Sie kommt frisch von der Internetadresse, damit Verbesserungen ohne
 * neue APK ankommen. Klappt das nicht, wird die eingebaute Kopie (assets/) unter derselben Adresse geliefert.
 */
public class MainActivity extends Activity {
    private static final String HOST = "schmetterchristoph.github.io";
    private static final String BASIS = "/spieltisch/";
    private static final String START = "https://" + HOST + BASIS + "handy/index.html";
    private WebView web;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(11, 42, 46));
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setUserAgentString(s.getUserAgentString() + " SpielzeitApp/1");
        web.setWebViewClient(new Seite());
        setContentView(web);
        web.loadUrl(START);
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }

    private class Seite extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            String p = u.getPath();
            if (!"GET".equals(r.getMethod()) || !HOST.equals(u.getHost()) || p == null || !p.startsWith(BASIS)) return null;
            String datei = p.substring(BASIS.length());
            String typ;
            if (datei.equals("handy/index.html")) typ = "text/html";
            else if (datei.equals("zeit/zeit.js")) typ = "text/javascript";
            else return null;
            byte[] inhalt;
            try {
                inhalt = laden(u.toString());
            } catch (IOException e) {
                try {
                    inhalt = lesen(getAssets().open(datei));
                } catch (IOException e2) {
                    return null;
                }
            }
            return new WebResourceResponse(typ, "utf-8", new ByteArrayInputStream(inhalt));
        }

        // Fremde Adressen nie in der App öffnen, sondern im Browser
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, String url) {
            if (url.startsWith("https://" + HOST + BASIS + "handy/")) return false;
            if (url.startsWith("https://")) startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
            return true;
        }
    }

    private static byte[] laden(String url) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        try {
            c.setConnectTimeout(4000);
            c.setReadTimeout(4000);
            c.setInstanceFollowRedirects(false);
            c.setRequestProperty("Cache-Control", "no-cache");
            if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
            return lesen(c.getInputStream());
        } finally {
            c.disconnect();
        }
    }

    private static byte[] lesen(InputStream in) throws IOException {
        try {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] p = new byte[16384];
            int n;
            while ((n = in.read(p)) > 0) o.write(p, 0, n);
            return o.toByteArray();
        } finally {
            in.close();
        }
    }
}
