# AI UI Generator

An AI-powered UI generation system that converts natural language descriptions into working React code using a deterministic component library and Google Gemini API.

## 🎯 Overview

This project implements a Claude-style UI generator with strict safety constraints and deterministic outputs. It features a three-stage AI pipeline (Planner → Generator → Explainer) that ensures reproducible, safe UI generation.

## ✨ Features

- **Natural Language to UI**: Describe your UI in plain English and get working React code
- **Iterative Modifications**: Modify existing UIs through conversation
- **Live Preview**: See your UI rendered in real-time
- **Version Control**: Rollback to previous versions
- **Safety First**: Strict validation prevents unsafe code generation
- **Deterministic**: Uses only 8 pre-defined components for consistent results

## 🏗️ Architecture

### Three-Stage AI Pipeline

1. **Planner Agent**
   - Interprets user intent
   - Outputs structured JSON plan
   - Selects components and layout

2. **Generator Agent**
   - Converts plan to React code
   - Uses only approved components
   - Enforces safety constraints

3. **Explainer Agent**
   - Explains design decisions
   - Provides plain English rationale
   - Highlights changes made

### Fixed Component Library

The system uses exactly 8 pre-defined components:
- `Button` - Primary/secondary action buttons
- `Card` - Container with optional title
- `Input` - Form input fields
- `Table` - Data tables with headers
- `Modal` - Overlay dialogs
- `Sidebar` - Navigation sidebar
- `Navbar` - Top navigation bar
- `Chart` - Bar/line/pie charts (using recharts)

**Safety Constraints:**
- ❌ No inline styles
- ❌ No custom CSS classes
- ❌ No new components
- ❌ No external libraries (except recharts for charts)
- ✅ Only pre-approved components
- ✅ Deterministic styling

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Ryze
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure environment variables**
   
   Create `backend/.env` file:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   NODE_ENV=development
   ```

### Running Locally

1. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```
   Backend will run on `http://localhost:3000`

2. **Start the frontend dev server** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

3. **Open your browser**
   Navigate to `http://localhost:5173`

## 📖 Usage

### Generating a New UI

1. Enter a natural language description in the chat panel:
   ```
   "Create a dashboard with a navbar and two cards showing user stats"
   ```

2. The AI will:
   - Plan the layout and component structure
   - Generate React code using only approved components
   - Explain the design decisions
   - Render a live preview

### Modifying Existing UI

1. After generating a UI, request modifications:
   ```
   "Add a sidebar with navigation items"
   "Make it more minimal"
   "Add a data table showing user information"
   ```

2. The AI will:
   - Preserve existing structure
   - Apply incremental changes
   - Explain what was modified

### Rolling Back

- View version history in the left panel
- Click "Rollback" on any previous version
- The UI will revert to that state

## 🔧 API Documentation

### POST /api/generate

Generate a new UI from natural language intent.

**Request:**
```json
{
  "intent": "Create a dashboard with navbar and cards",
  "sessionId": "optional-session-id"
}
```

**Response:**
```json
{
  "sessionId": "uuid",
  "versionId": "uuid",
  "code": "React JSX code",
  "explanation": "Plain English explanation",
  "plan": { /* JSON plan */ }
}
```

### POST /api/modify

Modify existing UI.

**Request:**
```json
{
  "intent": "Add a sidebar",
  "sessionId": "uuid",
  "currentCode": "existing code",
  "currentPlan": { /* existing plan */ }
}
```

### POST /api/rollback

Rollback to a previous version.

**Request:**
```json
{
  "sessionId": "uuid",
  "versionId": "uuid"
}
```

### GET /api/history/:sessionId

Get version history for a session.

## 🛡️ Safety & Validation

The system includes multiple layers of safety validation:

1. **Plan Validation**
   - Checks component whitelist
   - Validates JSON structure
   - Ensures layout types are valid

2. **Code Validation**
   - Scans for forbidden patterns (inline styles, custom CSS)
   - Validates component usage
   - Blocks unauthorized imports

3. **Sanitization**
   - Removes script tags
   - Cleans potentially dangerous code
   - Ensures safe rendering

## 🧠 Agent Design & Prompts

### Planner Prompt

The Planner uses a strict system prompt that:
- Lists all 8 allowed components
- Enforces JSON-only output
- Supports both "full" (new) and "delta" (modify) modes
- Includes component prop specifications

### Generator Prompt

The Generator prompt includes:
- Strict rules against inline styles and custom CSS
- Component definitions with allowed props
- Instructions for preserving existing code structure
- JSX-only output requirements

### Explainer Prompt

The Explainer prompt ensures:
- Plain English explanations
- Focus on design decisions
- No technical jargon
- Concise 2-4 sentence outputs

## 📁 Project Structure

```
Ryze/
├── backend/
│   ├── src/
│   │   ├── agents/          # AI agent implementations
│   │   │   ├── planner.js
│   │   │   ├── generator.js
│   │   │   └── explainer.js
│   │   ├── services/        # Core services
│   │   │   ├── gemini.js    # Gemini API integration
│   │   │   └── validator.js # Safety validation
│   │   ├── routes/
│   │   │   └── ui.routes.js # API endpoints
│   │   ├── utils/
│   │   │   └── prompts.js   # LLM prompts
│   │   └── server.js        # Express app
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Fixed component library
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Table.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Chart.jsx
│   │   ├── ui/              # Main UI panels
│   │   │   ├── ChatPanel.jsx
│   │   │   ├── CodeEditor.jsx
│   │   │   ├── LivePreview.jsx
│   │   │   └── VersionHistory.jsx
│   │   ├── services/
│   │   │   └── api.js       # Backend API calls
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## ⚠️ Known Limitations

- **No Authentication**: Single-user, local sessions only
- **In-Memory Storage**: Version history lost on server restart
- **Limited Components**: Only 8 pre-defined components available
- **No Persistence**: No database integration
- **Single Session**: One user at a time
- **Basic Error Handling**: Limited retry logic

## 🚀 Future Improvements

- [ ] Database persistence (MongoDB/PostgreSQL)
- [ ] Multi-user support with authentication
- [ ] Expanded component library
- [ ] Streaming AI responses
- [ ] Diff view for code changes
- [ ] Export to CodeSandbox/StackBlitz
- [ ] Component prop validation schema
- [ ] Undo/redo functionality
- [ ] Dark mode
- [ ] Mobile responsive improvements

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Axios, Recharts, React Syntax Highlighter
- **Backend**: Node.js, Express, Google Gemini API
- **Styling**: Vanilla CSS (no frameworks)
- **Validation**: Custom safety layer

## 📝 License

MIT

## 👤 Author

Built for Ryze AI Internship Assignment

---

**Note**: This is a demonstration project built for an internship assignment. It showcases AI agent orchestration, deterministic code generation, and trustworthy AI design principles.
