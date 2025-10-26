# ChatUIX

**Interactive UI Generation Chatbot**

ChatUIX is a Next.js-based chatbot application that generates interactive UI components directly within the chat interface. Users can interact with the bot to create forms, tables, charts, buttons, and cards inline, enabling dynamic task completion and data visualization without leaving the conversation.

## Live Demo

🚀 **[View Live Application](https://agentic-33f7c8c6.vercel.app)**

## Features

### Core Capabilities
- **Chat Interface**: Real-time conversational interface with message history
- **Dynamic UI Generation**: Generates interactive components based on user requests
- **Event Handling**: Captures and processes user interactions with generated components
- **Demo Mode**: Works without OpenAI API key using intelligent pattern matching

### Supported UI Components

1. **Forms**: Multi-field forms with various input types (text, email, password, select, textarea)
2. **Tables**: Data tables with customizable columns and rows
3. **Charts**: Interactive bar and line charts using Recharts
4. **Buttons**: Action buttons with different variants (primary, secondary, danger)
5. **Cards**: Information cards with actions

## Technology Stack

- **Framework**: Next.js 16.0.0 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **LLM Integration**: OpenAI API (optional)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- (Optional) OpenAI API key for LLM-powered responses

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Design-Arena-Gens/agentic-33f7c8c6.git
cd agentic-33f7c8c6
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Configure OpenAI API key:
```bash
cp .env.example .env.local
# Edit .env.local and add your OpenAI API key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Usage

### Demo Mode (No API Key Required)

The application works out of the box without an OpenAI API key. It uses intelligent pattern matching to generate appropriate UI components based on user requests.

**Try these commands:**
- "Create a form for user registration"
- "Show me a data table"
- "Display a chart"
- "Generate some buttons"
- "Create a card"

### With OpenAI API Key

For more sophisticated responses, add your OpenAI API key to `.env.local`:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

The application will use GPT-4o-mini to generate contextually appropriate UI components based on natural language requests.

## Architecture

### Component Structure

```
app/
├── api/
│   └── chat/
│       └── route.ts          # API endpoint for chat processing
├── globals.css               # Global styles
├── layout.tsx                # Root layout
└── page.tsx                  # Main page

components/
├── ChatInterface.tsx         # Main chat interface component
├── DynamicUIRenderer.tsx     # Renders dynamic UI components
└── MessageBubble.tsx         # Individual message display
```

### How It Works

1. **User Input**: User types a message in the chat interface
2. **API Processing**: Message is sent to `/api/chat` endpoint
3. **Response Generation**: 
   - With API key: OpenAI generates structured response with UI component spec
   - Without API key: Pattern matching generates appropriate component
4. **UI Rendering**: `DynamicUIRenderer` interprets component spec and renders interactive UI
5. **Event Handling**: User interactions trigger new API calls with event context

### UI Component Specification Format

Components are specified using JSON objects:

```typescript
// Form Example
{
  type: "form",
  id: "registration-form",
  title: "User Registration",
  submitLabel: "Register",
  fields: [
    { name: "email", label: "Email", type: "email", required: true }
  ]
}

// Chart Example
{
  type: "chart",
  title: "Monthly Sales",
  chartType: "bar",
  xKey: "month",
  dataKeys: ["sales", "revenue"],
  colors: ["#3B82F6", "#10B981"],
  data: [...]
}
```

## Deployment

### Vercel (Recommended)

The application is optimized for Vercel deployment:

```bash
vercel deploy --prod
```

### Environment Variables

For production deployment, set the following environment variable in your Vercel project settings:

- `OPENAI_API_KEY`: Your OpenAI API key (optional)

## Development

### Project Structure

- `/app`: Next.js App Router pages and API routes
- `/components`: React components
- `/public`: Static assets

### Key Files

- `app/api/chat/route.ts`: Chat API endpoint with LLM integration and demo mode
- `components/DynamicUIRenderer.tsx`: Dynamic UI component renderer
- `components/ChatInterface.tsx`: Main chat interface with state management

## Contributing

This is a proof-of-concept project demonstrating inline UI generation within chat interfaces. Contributions and improvements are welcome.

## License

MIT License

## Acknowledgments

Built with Next.js, React, Tailwind CSS, and OpenAI API.

---

**Project Repository**: [https://github.com/Design-Arena-Gens/agentic-33f7c8c6](https://github.com/Design-Arena-Gens/agentic-33f7c8c6)

**Live Demo**: [https://agentic-33f7c8c6.vercel.app](https://agentic-33f7c8c6.vercel.app)
