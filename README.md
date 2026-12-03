# Attendance Scanner (monday.com)

A phone web app: scan each student's QR code and it ticks their checkbox on your monday.com board.

**Flow:** Connect → choose board (university) → choose or create a lecture (checkbox column) → scan → Exit → list + total.

## What each QR code must contain
Just the student's **monday.com item ID** (a long number, e.g. `1234567890`).
Each row in your board is an item. To find an ID: open the item in monday.com, the number is at the end of the URL (`.../pulses/1234567890`).

## Setup (about 15 minutes, no coding)

### 1. Get your monday.com API token
1. In monday.com, click your profile picture (bottom-left or top-right) → **Developers**.
2. Open **My access tokens** (or Developer Center → API token) → **Show** → copy it.
3. Keep it private: it gives access to your account.

### 2. Put the app online with GitHub (free)
Camera access on iPhone only works on a secure (https) website, and GitHub Pages gives you one.
1. Go to github.com → **New repository** → name it `attendance-scanner` → set to **Public** → **Create**.
2. Click **uploading an existing file**, drag in `index.html` and `README.md`, then **Commit changes**.
3. Go to **Settings → Pages**. Under *Branch* choose `main` and folder `/ (root)`, then **Save**.
4. After ~1 minute your app is live at: `https://YOUR-GITHUB-NAME.github.io/attendance-scanner/`

(VS Code is optional. If you like, open the folder in VS Code to edit `index.html`, then commit and push.)

### 3. Use it on your iPhone
1. Open the link in **Safari**.
2. Paste your token → **Connect** → pick the board → pick or create a lecture.
3. Tap **Start scanning** and allow the camera.
4. Optional: Share button → **Add to Home Screen** to get an app icon.

## Putting the QR code PDFs into monday.com

On the "Student QR codes" page you can create one PDF per student and add it to the student's row (in a **File** column).

**Option A – Download a ZIP (no setup).** Tap **Download all PDFs (ZIP)**, unzip it, and drag each PDF into the right row in monday.com.

**Option B – Automatic upload (one-time setup, free, ~10 minutes).** monday.com blocks files sent straight from a web page, so a small relay forwards them. It stores nothing.
1. Create a free account at cloudflare.com.
2. In the dashboard open **Workers & Pages** → **Create** → **Create Worker**. Name it `monday-relay` and click **Deploy**.
3. Click **Edit code**, delete everything, paste the content of `relay-worker.js`, then click **Deploy**.
4. Copy the address of your worker (looks like `https://monday-relay.your-name.workers.dev`).
5. In the app, paste it in **Upload relay address** (it is remembered), then tap **Upload PDFs to monday.com**.

Optional hardening: in `relay-worker.js`, replace `"*"` by your GitHub Pages address (e.g. `"https://your-name.github.io"`) so only your app can use the relay.
The relay is your own, so your token only passes through your own Cloudflare account on its way to monday.com.

## Messages while scanning
| Message | Meaning |
|---|---|
| **Checked ✓** (green) | Box ticked in monday.com |
| **Already checked** (orange) | Box was already ticked |
| **Unexistent** (red) | ID not found in the selected board |

## Notes
- **Connection method:** the app uses a personal API token instead of a full login system. It is stored only on the phone and sent only to monday.com. Each professor uses their own token. A real "create account" system would need a server, which can be added later.
- The list of scanned students is saved on the phone per lecture. The truth always stays in monday.com.
- If a student scans fine but the box doesn't change, check that the lecture column is a **Checkbox** column.
