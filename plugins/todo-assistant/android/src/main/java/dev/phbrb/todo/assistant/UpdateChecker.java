package dev.phbrb.todo.assistant;

import android.content.Context;
import android.util.Log;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * Downloads the latest web build (webapp.zip) from GitHub Pages when its VERSION
 * is newer than the locally served copy, and swaps filesDir/web atomically.
 * Falls back silently to the last downloaded copy when offline.
 */
public class UpdateChecker {
    private static final String TAG = "UpdateChecker";
    private static final String BASE = "https://phbrb.github.io/TODO/";
    private static final Pattern VERSION_RE = Pattern.compile("const VERSION = \"([^\"]+)\"");

    public static void checkAndUpdate(Context context, Runnable onUpdated) {
        new Thread(() -> {
            try {
                byte[] constantsBytes = fetch(BASE + "game-constants.js");
                if (constantsBytes == null) return;
                Matcher m = VERSION_RE.matcher(new String(constantsBytes));
                if (!m.find()) return;
                String remote = m.group(1);
                File root = new File(context.getFilesDir(), "web");
                File localConstants = new File(root, "game-constants.js");
                String local = null;
                if (localConstants.exists()) {
                    Matcher lm = VERSION_RE.matcher(readFile(localConstants));
                    if (lm.find()) local = lm.group(1);
                }
                if (remote.equals(local)) return;
                Log.i(TAG, "web update available: " + local + " -> " + remote);
                byte[] zipBytes = fetch(BASE + "webapp.zip");
                if (zipBytes == null) return;
                File tmp = new File(context.getFilesDir(), "web.new");
                deleteRecursively(tmp);
                tmp.mkdirs();
                try (ZipInputStream zis = new ZipInputStream(new ByteArrayInputStream(zipBytes))) {
                    ZipEntry entry;
                    while ((entry = zis.getNextEntry()) != null) {
                        File f = new File(tmp, entry.getName());
                        if (!f.getCanonicalPath().startsWith(tmp.getCanonicalPath() + File.separator)) continue;
                        if (!entry.isDirectory()) {
                            f.getParentFile().mkdirs();
                            try (FileOutputStream fos = new FileOutputStream(f)) {
                                copy(zis, fos);
                            }
                        }
                    }
                }
                if (!new File(tmp, "index.html").exists()) {
                    deleteRecursively(tmp);
                    return;
                }
                deleteRecursively(root);
                if (!tmp.renameTo(root)) {
                    Log.e(TAG, "swap failed");
                    return;
                }
                Log.i(TAG, "web app updated to " + remote);
                if (onUpdated != null) onUpdated.run();
            } catch (Exception e) {
                Log.e(TAG, "update failed", e);
            }
        }).start();
    }

    private static byte[] fetch(String url) {
        try {
            HttpURLConnection conn = (HttpURLConnection) new URL(url).openConnection();
            conn.setConnectTimeout(8000);
            conn.setReadTimeout(30000);
            try (InputStream in = conn.getInputStream()) {
                return readAll(in);
            }
        } catch (Exception e) {
            Log.e(TAG, "fetch failed: " + url, e);
            return null;
        }
    }

    private static byte[] readAll(InputStream in) throws Exception {
        java.io.ByteArrayOutputStream bos = new java.io.ByteArrayOutputStream();
        copy(in, bos);
        return bos.toByteArray();
    }

    private static void copy(InputStream in, java.io.OutputStream out) throws java.io.IOException {
        byte[] buf = new byte[65536];
        int n;
        while ((n = in.read(buf)) != -1) out.write(buf, 0, n);
    }

    private static String readFile(File f) throws Exception {
        try (InputStream in = new java.io.FileInputStream(f)) {
            return new String(readAll(in));
        }
    }

    private static void deleteRecursively(File f) {
        if (!f.exists()) return;
        File[] children = f.listFiles();
        if (children != null) for (File c : children) deleteRecursively(c);
        f.delete();
    }
}
