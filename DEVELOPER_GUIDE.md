# DebugMe - Quick Reference Guide for Developers

## 🎯 Voice-First Meeting Interface

### Understanding the Flow

```
User Journey:
Dashboard → Setup (collect info) → Meeting (voice interaction)
```

### Key Components

#### 1. **Video Panel** (`components/video-panel.tsx`)
- **AI Video States:**
  - `isSpeaking = false` → plays `idle.mp4`
  - `isSpeaking = true` → plays `talking.mp4`
- **User Camera:**
  - Auto-requests permission on mount
  - Displays live webcam feed
  - Mirrored for natural viewing

#### 2. **Meeting Room** (`components/meeting-room.tsx`)
- **State Management:**
  ```typescript
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  ```
- **Layout:**
  - Editor closed: Video = 100%
  - Editor open: Video = 40%, Editor = 60%

#### 3. **Code Editor** (`components/code-editor.tsx`)
- Toggle visibility via "Open Code Editor" button
- Slides in from right with smooth animation
- Monaco-like interface with syntax highlighting

#### 4. **Live Transcript** (`components/live-transcript.tsx`)
- Read-only (no input)
- Shows AI speech only
- Floating, minimizable panel

#### 5. **Interview Context** (`context/InterviewContext.tsx`)
- Global state for interview data
- Available throughout app via `useInterview()` hook

---

## 📋 Using the Context API

### Setup Page (Collecting Data)
```typescript
import { useInterview } from "@/context/InterviewContext"

const { updateInterviewData } = useInterview()

// Save data
updateInterviewData({
  candidateName: "John Doe",
  jobRole: "Senior Engineer",
  company: "Google",
  // ... other fields
})
```

### Meeting Page (Reading Data)
```typescript
import { useInterview } from "@/context/InterviewContext"

const { interviewData } = useInterview()

// Access data
<h1>{interviewData.jobRole} Interview</h1>
<p>{interviewData.company}</p>
```

---

## 🎬 Video Integration Checklist

### Required Files
```
public/
  videos/
    ├── idle.mp4    (AI not speaking)
    └── talking.mp4 (AI speaking)
```

### Testing Video Switching
1. Open meeting interface
2. Click "Toggle AI Speaking (Dev)" button
3. Observe video switching between idle/talking

### Production Integration
When connecting to real AI:
```typescript
// In video-panel.tsx
// Remove the dev button
// Connect isSpeaking to your AI service

const [isSpeaking, setIsSpeaking] = useState(false)

// Example: Listen to AI voice events
useEffect(() => {
  aiService.on('startSpeaking', () => setIsSpeaking(true))
  aiService.on('stopSpeaking', () => setIsSpeaking(false))
}, [])
```

---

## 🎤 Voice Interaction Flow

### User Flow
```
1. User enters meeting
2. Browser requests camera permission
3. User's webcam displays in small panel
4. AI avatar displays in main panel
5. User speaks (mic active via controls)
6. AI responds → talking.mp4 plays
7. Live transcript shows AI speech
8. User can open code editor when needed
```

### NO Text Chat
- User CANNOT type messages
- Interaction is voice-only
- Transcript is read-only

---

## 🛠️ Development Commands

### Run Development Server
```bash
npm run dev
# or
pnpm dev
```

### Check for Errors
```bash
npm run lint
```

### Build for Production
```bash
npm run build
```

---

## 🎨 Styling Notes

### Tailwind Classes Used
- `backdrop-blur-xl` - Glassmorphism effects
- `transition-all duration-300` - Smooth animations
- `translate-x-full` - Slide-in/out animations
- `bg-card/30` - Semi-transparent backgrounds

### Dark Mode
- All components support dark mode
- Uses CSS variables from `globals.css`
- Automatically switches with system preference

---

## 📱 Responsive Behavior

### Desktop (lg+)
- Video panel: 40% width (editor closed) or 40% (editor open)
- Editor: 60% width when open
- Sidebar: Always visible

### Mobile/Tablet
- Video panel: Full width
- Editor: Full screen overlay when opened
- Sidebar: Collapsible

---

## 🔧 Common Customizations

### Change AI Avatar Name
```typescript
// components/video-panel.tsx, line ~75
<p className="text-sm font-medium">Sarah Chen</p>
// Change to your AI's name
```

### Adjust Editor Width
```typescript
// components/meeting-room.tsx, line ~51
${isEditorOpen ? 'w-[60%]' : 'w-0'}
// Change 60% to your preferred width
```

### Modify Video Aspect Ratio
```typescript
// components/video-panel.tsx
className="... object-cover"
// Options: object-cover, object-contain, object-fill
```

---

## 🐛 Troubleshooting

### Video Not Playing
- Check video files exist in `/public/videos/`
- Verify video format is MP4
- Check browser console for errors
- Some browsers block autoplay without user interaction

### Camera Not Working
- Ensure HTTPS (required for getUserMedia)
- Check browser permissions
- Test in Chrome first (best support)
- See error message in video panel

### Context Data Not Persisting
- Verify InterviewProvider wraps app in layout.tsx
- Check useInterview() called within provider
- Data resets on page refresh (not persisted to storage)

### Editor Not Sliding
- Check isEditorOpen state
- Verify transition classes applied
- Ensure overflow-hidden on parent

---

## 🚀 Next Steps After Phase 1

1. **Add Real AI Integration**
   - Connect speech-to-text
   - Implement text-to-speech
   - Add AI response logic

2. **Database Integration**
   - Save interview sessions
   - Store transcripts
   - Track analytics

3. **Enhanced Features**
   - Screen recording
   - Code execution
   - Real-time collaboration

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI Components](https://www.radix-ui.com/)
- [WebRTC API (Camera)](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)

---

**Last Updated:** December 16, 2025  
**Version:** 1.0.0 (Phase 1 Complete)
