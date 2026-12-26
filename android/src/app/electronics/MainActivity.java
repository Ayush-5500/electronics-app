package app.electronics;

import android.app.Activity;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** Shows the page packed inside the app, passes the Back button to it, and matches the system bars to dark or light. */
public class MainActivity extends Activity {
    private WebView web;
    private boolean left; // closed with Back, so the next start plays the opening again

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        show();
    }

    private void show() {
        web = new WebView(this);
        web.setBackgroundColor(0xFF080D0B);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER); // the page has its own bounce
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setTextZoom(100);
        web.addJavascriptInterface(this, "Phone");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return true; }
            /** If Android kills the page to free memory, build a new one instead of closing the app. */
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                Log.w("Electronics", "page process gone, rebuilding");
                if (v == web && !isFinishing()) { show(); v.destroy(); }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    @JavascriptInterface public String get(String key) { return getSharedPreferences("page", MODE_PRIVATE).getString(key, null); }
    /** Returns only when it is safely on the phone. */
    @JavascriptInterface public boolean keep(String key, String json) { return getSharedPreferences("page", MODE_PRIVATE).edit().putString(key, json).commit(); }

    @JavascriptInterface public void theme(final boolean light) {
        runOnUiThread(() -> {
            int c = light ? 0xFFE9EFEC : 0xFF080D0B;
            getWindow().setStatusBarColor(c);
            getWindow().setNavigationBarColor(c);
            getWindow().getDecorView().setBackgroundColor(c);
            getWindow().getDecorView().setSystemUiVisibility(light ? View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0);
        });
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("back()", went -> { if (!"true".equals(went)) { left = true; moveTaskToBack(true); } });
    }

    @Override protected void onStop() { if (left) web.evaluateJavascript("intro(true)", null); super.onStop(); }
    @Override protected void onStart() { super.onStart(); if (left) { left = false; web.evaluateJavascript("intro()", null); } }
    @Override protected void onPause() { web.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
