# 💕 ספיד דייט - אפליקציית הכרויות עם שיחות וידאו

אפליקציית ספיד דייט מודרנית הבנויה עם Next.js ו-TypeScript, המאפשרת למשתמשים לפגוש אנשים חדשים דרך שיחות וידאו קצרות ולהחליט אם הם מעוניינים להמשיך את ההכרות.

## ✨ תכונות

- **דף התחברות** - רישום פשוט עם פרטים בסיסיים
- **דף חיפוש** - מנגנון התאמה חכם למציאת פרטנרים פוטנציאליים
- **שיחת וידאו** - שיחות וידאו זמן-אמת עם טיימר של 5 דקות
- **החלטת מצ'** - בחירה אם להמשיך את ההכרות או לחפש מישהו אחר
- **ממשק בעברית** - תמיכה מלאה בעברית וחוויית משתמש מותאמת
- **WebRTC P2P** - שיתוף וידאו אמיתי בין שני מחשבים

## 🚀 התחלה מהירה

### דרישות מוקדמות

- Node.js 18.0 ומעלה
- npm או yarn

### התקנה והרצה

```bash
npm install
```

## � Demo Instructions - Two Users Video Chat

### Running the Demo (Same Computer - Two Tabs)

**This is the easiest way to test the video chat between two users:**

1. **Start the servers:**

   ```bash
   # Terminal 1 - Start the web app
   npm run dev

   # Terminal 2 - Start the signaling server
   npm run signaling
   ```

2. **Open TWO tabs in the SAME browser** (Chrome or Firefox):

   - **Tab 1**: Go to `http://localhost:3000/demo`

     - Select "User 1"
     - Click "Start Chat"

   - **Tab 2**: Open another tab at `http://localhost:3000/demo`
     - Select "User 2"
     - Click "Start Chat"

3. **Allow camera access** when prompted by the browser

4. **You should now see:**
   - Each tab shows its own video (local)
   - Each tab shows the other tab's video (remote)
   - Two users can see each other! ✅

### Important Notes

- ✅ **Use localhost** - Camera works on `localhost` even with HTTP
- ✅ **Same browser** - Open both tabs in Chrome OR Firefox (not both)
- ❌ **Different browsers** - Don't use Chrome + Firefox simultaneously (camera conflict)
- ⚠️ **VS Code Simple Browser** - Does NOT support camera, use regular browser

### Running Demo on Two Different Computers

**For a real demo with two separate computers on the same network:**

#### Quick Setup:

1. **On Server Computer:**

   ```bash
   npm run dev        # Port 3000
   npm run signaling  # Port 8888
   ```

   Note the Network IP shown (e.g., `http://10.100.102.223:3000`)

2. **On BOTH Computers - Start Chrome with special flag:**

   **Option A: Use batch file (Windows):**

   - Edit `run-chrome-insecure.bat` with your IP
   - Double-click to run

   **Option B: Manual command:**

   ```bash
   chrome.exe --unsafely-treat-insecure-origin-as-secure="http://YOUR_IP:3000" --user-data-dir=C:\temp\chrome-demo
   ```

3. **Run Demo:**
   - **Computer 1:** `http://YOUR_IP:3000/demo` → User 1 → Start Chat
   - **Computer 2:** `http://YOUR_IP:3000/demo` → User 2 → Start Chat
   - **Both users see each other!** ✅

**Alternative - Firefox:**

- `about:config` → Set `media.devices.insecure.enabled` to `true`
- `about:config` → Set `media.getusermedia.insecure.enabled` to `true`

📖 **See `NETWORK-DEMO.md` for detailed instructions**

**Note:** This is for demo/development. Production requires HTTPS with valid certificates.

### Troubleshooting

**Camera Error: "NotReadableError - Camera is being used by another app"**

- Close other browsers or apps using the camera
- Use two tabs in the SAME browser instead

**Camera Error: "MediaDevices API not supported"**

- Make sure you're using a regular browser (Chrome/Firefox/Edge)
- VS Code Simple Browser does NOT support camera
- Use `http://localhost:3000` (not network IP in HTTP mode)

**"Users can't see each other"**

- Make sure both users are in the chat page at the same time
- Check that signaling server is running (`npm run signaling`)
- Check browser console for connection errors

**Signaling Server Issues**

- Port 8888 already in use: Kill the process or restart computer
- Connection refused: Make sure signaling server is running

## 🛠️ טכנולוגיות

- **Next.js 15** - React framework עם App Router
- **TypeScript** - טיפוסים סטטיים לבטיחות קוד
- **Tailwind CSS** - עיצוב מודרני ורספונסיבי
- **WebRTC API** - שיחות וידאו peer-to-peer
- **WebSocket** - שרת סימון לתיאום WebRTC
- **STUN Servers** - לחציית NAT וחומות אש

## 🛠️ טכנולוגיות

- **Next.js 15** - React framework עם App Router
- **TypeScript** - טיפוסים סטטיים לבטיחות קוד
- **Tailwind CSS** - עיצוב מודרני ורספונסיבי
- **WebRTC API** - שיחות וידאו (באמצעות Camera API)

## 📱 מבנה האפליקציה

```
src/app/
├── page.tsx          # עמוד בית עם הפניה
├── login/page.tsx    # דף התחברות ורישום
├── search/page.tsx   # דף חיפוש והתאמה
├── chat/page.tsx     # דף שיחת וידאו
└── decision/page.tsx # דף בחירת מצ'
```

## 🎯 זרימת המשתמש

1. **התחברות** - המשתמש ממלא פרטים בסיסיים (שם, גיל, מגדר, תחומי עניין)
2. **חיפוש** - המערכת מחפשת התאמה מתאימה על בסיס העדפות
3. **שיחת וידאו** - שיחת וידאו של 5 דקות עם ההתאמה
4. **החלטה** - בחירה אם להמשיך את ההכרות או לחפש מישהו אחר

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 🔁 Running the demo signaling server (optional)

For LAN demo (see-demo across two machines), run the lightweight signaling server included in `server/signaling.js`.

Install the optional dependency and run:

```powershell
npm install ws --no-audit --no-fund
npm run signaling
```

Signaling listens on port 8888 by default. Start the server on one machine accessible to both demo participants, then open the site on both machines, choose different demo users and the page will try to establish a WebRTC connection.
