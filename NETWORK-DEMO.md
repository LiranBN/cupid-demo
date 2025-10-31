# 🌐 Network Demo - Two Computers Setup

## Quick Setup for Demo (Chrome with Insecure Origins)

### On Server Computer (10.100.102.223):

1. **Start the servers:**

   ```bash
   npm run dev
   npm run signaling
   ```

2. **Note the Network URL:**
   - The dev server will show: `Network: http://10.100.102.223:3000`

### On Both Computers:

**Start Chrome with special flag to allow camera on HTTP:**

```bash
# Windows - Create shortcut or run:
"C:\Program Files\Google\Chrome\Application\chrome.exe" --unsafely-treat-insecure-origin-as-secure="http://10.100.102.223:3000" --user-data-dir=C:\temp\chrome-dev-profile

# Or use the batch file:
run-chrome-insecure.bat
```

### Then:

1. **Computer 1 (Server):**

   - Open Chrome (with flag)
   - Go to: `http://10.100.102.223:3000/demo`
   - Select "User 1" → "Start Chat"
   - Allow camera access

2. **Computer 2 (Client):**

   - Open Chrome (with flag)
   - Go to: `http://10.100.102.223:3000/demo`
   - Select "User 2" → "Start Chat"
   - Allow camera access

3. **Both users should now see each other!** ✅

---

## Alternative: Firefox with Security Override

Firefox allows you to temporarily allow camera access on insecure origins:

1. Open Firefox
2. Type in address bar: `about:config`
3. Accept the risk
4. Search for: `media.devices.insecure.enabled`
5. Set to `true`
6. Search for: `media.getusermedia.insecure.enabled`
7. Set to `true`
8. Now you can access: `http://10.100.102.223:3000/demo`

---

## Production Solution: HTTPS with Valid Certificates

For a real production deployment, you would need:

1. **Domain name** (e.g., cupid-demo.com)
2. **Valid SSL certificate** (Let's Encrypt)
3. **HTTPS server** on port 443
4. **WSS signaling** on secure WebSocket

But for local network demo, the Chrome flag method works perfectly! 🚀
