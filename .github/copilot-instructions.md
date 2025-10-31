# ✅ Speed Dating App with Video Calls - COMPLETED

## Project Status: ✅ WORKING

**Two users can see each other via video chat in real-time!**

## Project Overview

Next.js speed dating application with real-time video chat capabilities using WebRTC.

### Features Implemented

- ✅ User login/registration page (Hebrew)
- ✅ Search page for finding matches
- ✅ Video chat page with WebRTC
- ✅ Match/no-match decision page
- ✅ Demo mode for testing with two users
- ✅ Real-time peer-to-peer video streaming
- ✅ WebSocket signaling server

### Technical Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Video**: WebRTC (getUserMedia, RTCPeerConnection)
- **Signaling**: WebSocket server (ws package)
- **State**: LocalStorage for demo mode
- **Styling**: Hebrew RTL support

### Running the App

**Demo Mode (Two Users on Same Computer):**

```bash
# Terminal 1 - Web app
npm run dev

# Terminal 2 - Signaling server
npm run signaling
```

Then open two tabs in the same browser at `http://localhost:3000/demo`

### Project Structure

- `/src/app/login` - User authentication
- `/src/app/search` - Match search and selection
- `/src/app/chat` - Video chat with WebRTC
- `/src/app/decision` - Match decision flow
- `/src/app/demo` - Demo mode for testing
- `/server/signaling.js` - WebSocket signaling server

### Current Version: 1.3.0

**Status: All core features working successfully!** ✅

### Important Notes

- Use same browser for both tabs (Chrome OR Firefox)
- Camera works on localhost with HTTP
- For network access, HTTPS is required
- See README.md for detailed instructions
