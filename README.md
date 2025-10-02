# Super Intelligent AI Chatbot 🤖

An advanced AI chatbot powered by OpenAI's GPT-4 with **Structured Outputs**, featuring a beautiful glassmorphic UI with animated gradient background.

## ✨ Features

### 🎯 Core Capabilities
- **Structured Outputs** - Guaranteed JSON schema adherence using Zod validation
- **Sentiment Analysis** - Automatically detects positive, neutral, or negative sentiment
- **Intent Detection** - Identifies the purpose behind user messages
- **Confidence Scoring** - Provides confidence levels for AI responses (0-1 scale)
- **Smart Suggestions** - Offers relevant follow-up actions
- **Rich Metadata** - Tracks conversation topics, complexity, and follow-up requirements

### 🎨 UI/UX Features
- **Glassmorphism Design** - Modern frosted glass aesthetic with backdrop blur
- **Animated Gradient Background** - Smooth, mesmerizing CSS-only gradient animation
- **Responsive Chat Interface** - Beautiful, mobile-friendly chat UI
- **Real-time Typing Indicators** - Visual feedback while AI is thinking
- **Metadata Toggle** - Show/hide detailed structured output insights
- **Smooth Animations** - Polished micro-interactions throughout

### 🔒 Technical Features
- **Type-Safe** - Full TypeScript implementation
- **Next.js 14** - Server-side API routes for secure API key handling
- **Conversation Context** - Maintains chat history for coherent conversations
- **Error Handling** - Graceful error messages and retry logic
- **Accessibility** - ARIA labels and keyboard navigation support

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone or navigate to the project directory**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure your OpenAI API key**

   Create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=sk-your-actual-openai-api-key-here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Structured Output Schema

The AI returns responses in the following structured format:

```typescript
{
  response: string              // Main AI response
  sentiment: "positive" | "neutral" | "negative"
  intent: string                // Detected user intent
  confidence: number            // 0-1 confidence score
  suggested_actions: string[]   // Array of follow-up suggestions
  metadata: {
    topic: string               // Conversation topic
    complexity: "simple" | "moderate" | "complex"
    requires_followup: boolean  // Whether follow-up is needed
  }
}
```

### Example Response
```json
{
  "response": "I'd be happy to help you learn about machine learning!",
  "sentiment": "positive",
  "intent": "learning_request",
  "confidence": 0.95,
  "suggested_actions": [
    "Start with Python basics",
    "Explore scikit-learn library",
    "Try a beginner ML tutorial"
  ],
  "metadata": {
    "topic": "machine learning education",
    "complexity": "moderate",
    "requires_followup": true
  }
}
```

## 🎨 Customization

### Change Color Scheme

Edit `app/globals.css` to modify the gradient colors:

```css
.animated-gradient {
  background: linear-gradient(
    -45deg,
    #667eea 0%,    /* Change these colors */
    #764ba2 25%,
    #f093fb 50%,
    #4facfe 75%,
    #667eea 100%
  );
}
```

### Modify AI Behavior

Edit `app/api/chat/route.ts` to customize:
- System prompt
- Model selection (currently `gpt-4o-2024-08-06`)
- Temperature (creativity level)
- Max tokens (response length)

### Adjust Structured Output Schema

Edit the `AIResponseSchema` in `app/api/chat/route.ts`:

```typescript
const AIResponseSchema = z.object({
  // Add or modify fields here
  response: z.string(),
  // ... your custom fields
});
```

## 🏗️ Project Structure

```
Super_Intelligent_AI/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # OpenAI API integration
│   ├── components/
│   │   ├── ChatBot.tsx            # Main chat component
│   │   └── WebhookForm.tsx        # (Legacy - can be removed)
│   ├── globals.css                # Glassmorphism styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Home page
├── .env.example                   # Environment template
├── .env.local                     # Your API keys (gitignored)
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **AI**: OpenAI GPT-4 with Structured Outputs
- **Validation**: Zod schemas
- **Styling**: Custom CSS with Glassmorphism
- **API**: Next.js API Routes (Server-side)

## 🧪 How Structured Outputs Work

This project uses OpenAI's **Structured Outputs** feature, which guarantees that the AI response matches your Zod schema:

1. **Define Schema** - Create a Zod schema for your desired output
2. **Convert to JSON Schema** - Use `zodResponseFormat()` helper
3. **Parse Response** - Use `beta.chat.completions.parse()` method
4. **Get Typed Data** - Access `completion.choices[0].message.parsed`

Benefits:
- ✅ **100% schema adherence** - No more malformed JSON
- ✅ **Type safety** - Full TypeScript support
- ✅ **Validation** - Automatic Zod validation
- ✅ **Reliability** - Production-ready structured data

## 📝 API Endpoints

### POST `/api/chat`

Send a message to the AI and get a structured response.

**Request Body:**
```json
{
  "message": "Your message here",
  "conversationHistory": [
    { "role": "user", "content": "Previous message" },
    { "role": "assistant", "content": "Previous response" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "response": "AI response",
    "sentiment": "positive",
    "intent": "question",
    "confidence": 0.92,
    "suggested_actions": ["action1", "action2"],
    "metadata": { ... }
  },
  "usage": {
    "prompt_tokens": 150,
    "completion_tokens": 75,
    "total_tokens": 225
  }
}
```

## 🌐 Deployment

### Quick Deploy to Netlify (Recommended)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

**See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.**

#### Quick Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/super-intelligent-ai.git
   git push -u origin main
   ```

2. **Deploy on Netlify**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Add environment variable: `OPENAI_API_KEY` = `sk-your-key-here`
   - Click "Deploy site"

3. **Get Your URL**
   - After deployment: `https://your-site-name.netlify.app`
   - Use this URL in your n8n webhook!

### Other Platforms

Works with any Node.js hosting platform:
- Vercel
- Railway
- Render
- AWS/GCP/Azure

**Important**: Always set `OPENAI_API_KEY` as an environment variable!

## ⚠️ Security Notes

- ✅ **API keys are server-side only** - Never exposed to client
- ✅ **No CORS issues** - API routes are same-origin
- ✅ **Rate limiting** - OpenAI handles rate limits
- ⚠️ **Consider adding authentication** - For production use

## 📚 Resources

- [OpenAI Structured Outputs Docs](https://platform.openai.com/docs/guides/structured-outputs)
- [OpenAI Node.js SDK](https://github.com/openai/openai-node)
- [Zod Documentation](https://zod.dev)
- [Next.js Documentation](https://nextjs.org/docs)

## 🤝 Contributing

Feel free to submit issues or pull requests!

## 📄 License

MIT License - feel free to use this project however you'd like!

## 🆘 Troubleshooting

### "Invalid API Key" Error
- Verify your `.env.local` file exists
- Check that your API key starts with `sk-`
- Restart the dev server after adding the key

### Structured Output Not Working
- Ensure you're using `gpt-4o-2024-08-06` or newer
- Check that Zod schema is valid
- Look for errors in server console

### Styling Issues
- Clear browser cache
- Check that `globals.css` is imported in `layout.tsx`
- Verify browser supports `backdrop-filter`

---

**Built with ❤️ using OpenAI's latest Structured Outputs technology**
