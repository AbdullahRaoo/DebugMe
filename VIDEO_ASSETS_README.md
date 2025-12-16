# Video Assets Required

## AI Interviewer Video Files

The Meeting Interface requires two video files to be placed in the `/public/videos/` directory:

### 1. `idle.mp4`
- **Description**: The AI interviewer in a neutral, idle state (not speaking)
- **Specifications**:
  - Format: MP4 (H.264 codec recommended)
  - Aspect Ratio: 16:9 or 1:1 (square)
  - Resolution: 1280x720 or higher
  - Duration: 10-30 seconds (will loop)
  - File size: < 5MB recommended
  
- **Content**: 
  - AI avatar sitting calmly
  - Minimal movement (breathing, blinking)
  - No mouth movement

### 2. `talking.mp4`
- **Description**: The AI interviewer actively speaking
- **Specifications**:
  - Format: MP4 (H.264 codec recommended)
  - Aspect Ratio: 16:9 or 1:1 (square)
  - Resolution: 1280x720 or higher
  - Duration: 10-30 seconds (will loop)
  - File size: < 5MB recommended
  
- **Content**:
  - AI avatar with animated mouth movements
  - Hand gestures (optional)
  - Engaged facial expressions

## File Structure
```
public/
  videos/
    idle.mp4      ← Place here
    talking.mp4   ← Place here
```

## Video Switching Logic
The system automatically switches between these videos based on the `isSpeaking` state:
- When AI is **not speaking**: `idle.mp4` plays
- When AI **is speaking**: `talking.mp4` plays

## Temporary Development Note
For testing without actual video files:
- Create a temporary solid color video
- Or use the dev toggle button added to VideoPanel to test the switching logic
- The component will gracefully handle missing videos with a fallback message
