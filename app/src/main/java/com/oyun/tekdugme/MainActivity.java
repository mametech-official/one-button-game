package com.oyun.tekdugme;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;

public class MainActivity extends Activity {
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        WebView w = new WebView(this);
        w.getSettings().setJavaScriptEnabled(true);
        w.getSettings().setDomStorageEnabled(true);
        w.addJavascriptInterface(this, "Android");
        setContentView(w);
        w.loadUrl("file:///android_asset/index.html");
    }

    @android.webkit.JavascriptInterface
    public void paylas(String m) {
        android.content.Intent i = new android.content.Intent(android.content.Intent.ACTION_SEND);
        i.setType("text/plain");
        i.putExtra(android.content.Intent.EXTRA_TEXT, m);
        startActivity(android.content.Intent.createChooser(i, null));
    }
}
