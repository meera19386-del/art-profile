// One-time helper to get a Google OAuth refresh token for Drive uploads.
// 1) In Google Cloud Console (same account as the Drive folder):
//    - Enable Google Drive API
//    - APIs & Services -> Credentials -> Create Credentials -> OAuth client ID
//      Application type: Desktop app
// 2) Run:
//    GOOGLE_CLIENT_ID="..." GOOGLE_CLIENT_SECRET="..." node scripts/google-oauth.mjs
// 3) Open the printed URL, sign in as the Drive owner, approve access.
// 4) Copy the printed refresh token into the Cloudflare Pages secret GOOGLE_REFRESH_TOKEN.
import http from "node:http";
import { exec } from "node:child_process";

const clientId = process.env.GOOGLE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
if (!clientId || !clientSecret) {
  console.error("Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET env vars first.");
  process.exit(1);
}

const port = 53682;
const redirectUri = `http://localhost:${port}/oauth2callback`;
const scope = "https://www.googleapis.com/auth/drive.file";

const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
authUrl.searchParams.set("client_id", clientId);
authUrl.searchParams.set("redirect_uri", redirectUri);
authUrl.searchParams.set("response_type", "code");
authUrl.searchParams.set("scope", scope);
authUrl.searchParams.set("access_type", "offline");
authUrl.searchParams.set("prompt", process.env.GOOGLE_LOGIN_HINT ? "select_account consent" : "consent");
if (process.env.GOOGLE_LOGIN_HINT) {
  authUrl.searchParams.set("login_hint", process.env.GOOGLE_LOGIN_HINT);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, redirectUri);
  if (url.pathname !== "/oauth2callback") {
    res.writeHead(404).end("Not found");
    return;
  }
  const error = url.searchParams.get("error");
  const code = url.searchParams.get("code");
  if (error || !code) {
    res.writeHead(400, { "content-type": "text/html" });
    res.end(`<h1>Authorization failed</h1><p>${error || "No code"}</p>`);
    console.error("Authorization failed:", error || "no code");
    server.close();
    process.exit(1);
  }
  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        grant_type: "authorization_code",
        redirect_uri: redirectUri,
      }),
    });
    const data = await tokenRes.json();
    if (!tokenRes.ok || !data.refresh_token) {
      throw new Error(JSON.stringify(data));
    }
    res.writeHead(200, { "content-type": "text/html" });
    res.end(
      "<h1>Success!</h1><p>You can close this tab and copy the refresh token from the terminal.</p>"
    );
    console.log("\nGOOGLE_REFRESH_TOKEN=" + data.refresh_token);
    console.log("\nNow add these Cloudflare Pages secrets:");
    console.log("  GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN");
    server.close();
  } catch (e) {
    res.writeHead(500, { "content-type": "text/plain" });
    res.end("Token exchange failed: " + e.message);
    console.error("Token exchange failed:", e.message);
    server.close();
    process.exit(1);
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log("\nOpen this URL in your browser (sign in as the Drive owner):\n");
  console.log(authUrl.toString());
  console.log("\nWaiting for Google to redirect back...");
  const cmd =
    process.platform === "win32"
      ? `start "" "${authUrl.toString().replace(/&/g, "^&")}"`
      : process.platform === "darwin"
        ? `open "${authUrl}"`
        : `xdg-open "${authUrl}"`;
  exec(cmd, () => {});
});
