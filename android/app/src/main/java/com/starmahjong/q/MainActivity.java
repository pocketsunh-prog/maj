package com.starmahjong.q;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

/**
 * 明星三缺一・Q雀麻將館 — Android WebView 外殼
 *
 * 遊戲的 2D Q版介面、離線四人牌局、大牌心願、獎勵與存檔都打包在 assets（android/web）。
 * 本 Activity 只負責：全螢幕 WebView、硬體返回鍵、SharedPreferences 本機存檔、
 * 震動、剪貼簿、結束 App。需要連線好友房時，WebView 會直接以 fetch/WebSocket 連到
 * 玩家輸入的雀館伺服器。
 */
public class MainActivity extends Activity {
    private static final String TAG = "QMahjong";
    private static final String PREFS = "q_mahjong_save";
    private static final String KEY_SAVE = "save";

    private WebView webView;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Window window = getWindow();
        window.setStatusBarColor(Color.rgb(9, 63, 54));
        window.setNavigationBarColor(Color.rgb(6, 34, 30));
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(10, 60, 52));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setLoadWithOverviewMode(false);
        s.setUseWideViewPort(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            // 好友連線房可以連到區網的 http://…:8080 與 ws://…:8080
            s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        }

        // 只讓本機資產在 WebView 內開啟；外部連結不離開 App。
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                String url = request.getUrl() == null ? "" : request.getUrl().toString();
                return !url.startsWith("file:///android_asset/");
            }
        });
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage message) {
                Log.d(TAG, message.message() + " @" + message.sourceId() + ":" + message.lineNumber());
                return true;
            }
        });
        webView.addJavascriptInterface(new QBridge(this), "QAndroid");
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            WebView.setWebContentsDebuggingEnabled(true);
        }

        setContentView(webView);
        if (savedInstanceState == null || webView.restoreState(savedInstanceState) == null) {
            webView.loadUrl("file:///android_asset/index.html");
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        if (webView != null) webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    protected void onPause() {
        if (webView != null) webView.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.removeJavascriptInterface("QAndroid");
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private void nativeBack() {
        super.onBackPressed();
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        // 交給 JS 決定：先關彈窗／返回雀館；在首頁才真正離開 App。
        webView.evaluateJavascript(
                "(function(){try{return window.__androidBack ? !!window.__androidBack() : false;}catch(e){return false;}})()",
                value -> {
                    if (!"true".equals(value)) nativeBack();
                });
    }

    /** 提供給網頁 JS 的本機能力。所有存檔只寫入本 App 的私有 SharedPreferences。 */
    private static final class QBridge {
        private final Context context;

        QBridge(Context context) {
            this.context = context.getApplicationContext();
        }

        @JavascriptInterface
        public String loadSave() {
            return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY_SAVE, null);
        }

        @JavascriptInterface
        public void saveGame(String json) {
            if (json == null) return;
            context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(KEY_SAVE, json).apply();
        }

        @JavascriptInterface
        public void vibrate(int ms) {
            try {
                Vibrator v = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
                if (v == null || !v.hasVibrator()) return;
                int duration = Math.max(1, Math.min(80, ms));
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    v.vibrate(VibrationEffect.createOneShot(duration, VibrationEffect.DEFAULT_AMPLITUDE));
                } else {
                    v.vibrate(duration);
                }
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void copyText(String text) {
            try {
                ClipboardManager cm = (ClipboardManager) context.getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("Q雀麻將館", text == null ? "" : text));
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void finishApp() {
            if (context instanceof Activity) {
                ((Activity) context).runOnUiThread(() -> ((Activity) context).finish());
            } else {
                Log.d(TAG, "finishApp requested");
            }
        }

        @JavascriptInterface
        public String platform() {
            return "android";
        }
    }
}
