package za.lessonladder.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Bitmap;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/* Lesson Ladder for Android: opens the live app, so every update to the website reaches the app straight away.
   Progress is saved online, and the app keeps working offline from its cache. */
public class MainActivity extends Activity {
  private static final String HOME = "https://nyarimasiya-cyber.github.io/lesson-ladder/";
  private static final String SITE = "https://nyarimasiya-cyber.github.io/lesson-ladder";
  private static final int PICK_FILE = 41;
  private WebView web;
  private ValueCallback<Uri[]> fileCallback;

  @Override protected void onCreate(Bundle saved) {
    super.onCreate(saved);
    web = new WebView(this);
    setContentView(web);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setAllowFileAccess(false);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setCacheMode(isOnline() ? WebSettings.LOAD_DEFAULT : WebSettings.LOAD_CACHE_ELSE_NETWORK);
    s.setUserAgentString(s.getUserAgentString() + " LessonLadderApp/1");

    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        String url = r.getUrl().toString();
        if (url.startsWith(SITE) || url.contains("firebaseapp.com") || url.contains("googleapis.com")) return false;
        openOutside(r.getUrl());   // WhatsApp, email and other links open in their own apps
        return true;
      }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
        if (r.isForMainFrame() && !isOnline()) {
          v.loadData("<html><body style='font-family:sans-serif;padding:40px;text-align:center;background:#eef1f4;color:#0f5c4a'>"
            + "<h2>No internet connection</h2><p>Connect to Wi-Fi or mobile data, then tap below.</p>"
            + "<p><a href='" + HOME + "' style='background:#0f5c4a;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none'>Try again</a></p></body></html>",
            "text/html", "utf-8");
        }
      }
    });

    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (fileCallback != null) fileCallback.onReceiveValue(null);
        fileCallback = cb;
        try { startActivityForResult(p.createIntent(), PICK_FILE); }
        catch (ActivityNotFoundException e) { fileCallback = null; return false; }
        return true;
      }
    });

    if (saved != null) web.restoreState(saved); else web.loadUrl(HOME);
  }

  @Override protected void onActivityResult(int req, int res, Intent data) {
    if (req == PICK_FILE && fileCallback != null) {
      fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data));
      fileCallback = null;
    } else super.onActivityResult(req, res, data);
  }

  @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

  @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }

  private void openOutside(Uri uri) {
    try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (ActivityNotFoundException ignored) { }
  }

  private boolean isOnline() {
    ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
    NetworkInfo n = cm == null ? null : cm.getActiveNetworkInfo();
    return n != null && n.isConnected();
  }
}
