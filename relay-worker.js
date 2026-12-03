// Upload relay for the Attendance Scanner (Cloudflare Worker, free plan).
//
// Why: monday.com does not let a web page send files directly to its upload address
// (browser CORS restriction). This tiny relay receives the file from the app and
// forwards it to monday.com from the server side, where that restriction does not exist.
//
// It stores nothing and logs nothing. Your monday.com token is only passed along
// in the request header to monday.com.

// Optional but recommended: replace "*" with your GitHub Pages address,
// for example "https://your-name.github.io", so only your app can use this relay.
const ALLOWED_ORIGIN = "*";

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN === "*" ? "*" : ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Authorization, API-Version, Content-Type",
      "Access-Control-Max-Age": "86400",
    };
    const json = (obj, status) =>
      new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error_message: "POST only" }, 405);
    if (ALLOWED_ORIGIN !== "*" && origin !== ALLOWED_ORIGIN) return json({ error_message: "Origin not allowed" }, 403);

    const auth = request.headers.get("Authorization");
    if (!auth) return json({ error_message: "Missing Authorization header" }, 401);

    const upstream = await fetch("https://api.monday.com/v2/file", {
      method: "POST",
      headers: {
        "Authorization": auth,
        "API-Version": request.headers.get("API-Version") || "2024-10",
        "Content-Type": request.headers.get("Content-Type") || "",
      },
      body: await request.arrayBuffer(),
    });

    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  },
};
