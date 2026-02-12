# Quick Start Guide

## Prerequisites
- Node.js v16+ installed
- npm installed
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## Setup (5 minutes)

### 1. Configure API Key
Edit `backend/.env` and add your Gemini API key:
```env
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
NODE_ENV=development
```

### 2. Start Backend
```bash
cd backend
npm start
```

You should see:
```
🚀 AI UI Generator API running on http://localhost:3000
📝 Health check: http://localhost:3000/health
```

### 3. Start Frontend (new terminal)
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v7.3.1  ready in 288 ms
➜  Local:   http://localhost:5173/
```

### 4. Open Browser
Navigate to: **http://localhost:5173**

## Usage Examples

### Example 1: Dashboard
```
Create a dashboard with a navbar titled "Analytics Dashboard" and two cards showing user statistics
```

### Example 2: User Profile
```
Build a user profile page with a sidebar for navigation, a navbar at the top, and a card containing user information
```

### Example 3: Data Display
```
Create a page with a data table showing sales information and a bar chart above it
```

### Example 4: Modification
After generating a UI, try:
```
Add a modal with a form for adding new users
```

```
Make it more minimal and modern
```

```
Add a sidebar with menu items
```

## Troubleshooting

### Backend won't start
- Check if port 3000 is available
- Verify Gemini API key is set in `.env`
- Run `npm install` in backend directory

### Frontend won't start
- Check if port 5173 is available
- Run `npm install` in frontend directory
- Clear browser cache

### UI not generating
- Check backend console for errors
- Verify Gemini API key is valid
- Check network tab in browser DevTools

### Live preview not rendering
- Check browser console for errors
- Verify generated code doesn't have syntax errors
- Try refreshing the page

## Features to Test

✅ **Generate New UI** - Describe a UI and click "Generate"  
✅ **Modify Existing** - Request changes after generation  
✅ **View Code** - See the generated React code  
✅ **Live Preview** - Watch UI render in real-time  
✅ **Version History** - View past versions  
✅ **Rollback** - Return to previous version  
✅ **Explanations** - Read AI's design decisions  

## Safety Features

The system will **reject**:
- ❌ Inline styles
- ❌ Custom CSS classes
- ❌ Unauthorized components
- ❌ External libraries (except recharts)

The system will **accept**:
- ✅ Only 8 pre-defined components
- ✅ Valid component props
- ✅ Deterministic layouts

## Next Steps

1. **Test thoroughly** - Try various UI descriptions
2. **Record demo video** - Show generation and modification
3. **Deploy** - Follow deployment guide in README.md
4. **Submit** - Send repo link, deployed URL, and video

Enjoy building UIs with AI! 🚀
