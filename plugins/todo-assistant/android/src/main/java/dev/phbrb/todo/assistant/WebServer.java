package dev.phbrb.todo.assistant;

import android.content.Context;
import android.util.Log;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

import fi.iki.elonen.NanoHTTPD;

/**
 * Serves the web app from filesDir/web on a fixed localhost port so the WebView
 * origin (and therefore its localStorage) stays constant across hot updates.
 * The APK-bundled assets are only the first-run seed; UpdateChecker replaces
 * filesDir/web with the latest build downloaded from GitHub Pages.
 */
public class WebServer extends NanoHTTPD {
    public static final int PORT = 8787;
    private static final String TAG = "WebServer";
    private static WebServer instance;
    private File root;

    public WebServer() {
        super(PORT);
    }

    public static synchronized void start(Context context) {
        if (instance != null && instance.wasStarted()) return;
        instance = new WebServer();
        instance.root = new File(context.getFilesDir(), "web");
        if (!new File(instance.root, "index.html").exists()) {
            instance.seedFromAssets(context, instance.root);
        }
        try {
            instance.start(SOCKET_READ_TIMEOUT, false);
            Log.i(TAG, "serving " + instance.root + " on localhost:" + PORT);
        } catch (IOException e) {
            Log.e(TAG, "failed to start local server", e);
        }
    }

    private void seedFromAssets(Context context, File dest) {
        copyAssetDir(context, "public", dest);
    }

    private void copyAssetDir(Context context, String assetDir, File dest) {
        try {
            dest.mkdirs();
            String[] names = context.getAssets().list(assetDir);
            if (names == null) return;
            for (String name : names) {
                String assetPath = assetDir + "/" + name;
                File out = new File(dest, name);
                String[] children = context.getAssets().list(assetPath);
                if (children != null && children.length > 0) {
                    copyAssetDir(context, assetPath, out);
                } else {
                    try (InputStream in = context.getAssets().open(assetPath);
                         FileOutputStream fos = new FileOutputStream(out)) {
                        copy(in, fos);
                    }
                }
            }
        } catch (IOException e) {
            Log.e(TAG, "seed from assets failed", e);
        }
    }

    @Override
    public Response serve(IHTTPSession session) {
        String path = session.getUri().replaceFirst("^/", "");
        if (path.isEmpty()) path = "index.html";
        if (path.contains("..")) return newFixedLengthResponse(Response.Status.FORBIDDEN, "text/plain", "forbidden");
        File f = new File(root, path);
        if (!f.exists() || f.isDirectory()) {
            return newFixedLengthResponse(Response.Status.NOT_FOUND, "text/plain", "not found");
        }
        String mime = mimeFor(f.getName());
        try {
            return newFixedLengthResponse(Response.Status.OK, mime, f.toURI().toURL().openStream(), f.length());
        } catch (IOException e) {
            return newFixedLengthResponse(Response.Status.INTERNAL_ERROR, "text/plain", "io error");
        }
    }

    private static void copy(InputStream in, FileOutputStream out) throws IOException {
        byte[] buf = new byte[65536];
        int n;
        while ((n = in.read(buf)) != -1) out.write(buf, 0, n);
    }

    private static String mimeFor(String name) {
        if (name.endsWith(".html")) return "text/html";
        if (name.endsWith(".js")) return "text/javascript";
        if (name.endsWith(".css")) return "text/css";
        if (name.endsWith(".json")) return "application/json";
        if (name.endsWith(".png")) return "image/png";
        if (name.endsWith(".jpg") || name.endsWith(".jpeg")) return "image/jpeg";
        if (name.endsWith(".svg")) return "image/svg+xml";
        if (name.endsWith(".ico")) return "image/x-icon";
        if (name.endsWith(".woff2")) return "font/woff2";
        if (name.endsWith(".webmanifest")) return "application/manifest+json";
        return "application/octet-stream";
    }
}
