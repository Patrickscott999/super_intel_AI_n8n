# n8n Workflow Setup Guide

This guide will help you set up an n8n workflow to handle the Super Intelligent AI chatbot backend with OpenAI structured outputs.

## 🎯 Overview

The frontend sends messages to your Next.js API, which forwards them to n8n. Your n8n workflow processes the message with OpenAI and returns structured outputs.

## 📋 n8n Workflow Structure

### 1. Webhook Trigger Node

**Node**: Webhook
- **HTTP Method**: POST
- **Path**: `/webhook/test` (or your custom path)
- **Response Mode**: "Respond to Webhook"
- **Response Data**: "Last Node"

**Incoming Data Format**:
```json
{
  "message": "User's message here",
  "conversationHistory": [
    { "role": "user", "content": "Previous message" },
    { "role": "assistant", "content": "Previous response" }
  ]
}
```

### 2. OpenAI Node (with Structured Output)

**Node**: OpenAI
- **Resource**: Chat
- **Operation**: Message a Model
- **Model**: `gpt-4o-2024-08-06` (required for structured outputs)

**Messages Configuration**:

**System Message**:
```
You are a super intelligent AI assistant with advanced reasoning capabilities.
You provide thoughtful, accurate, and helpful responses to user queries.
Analyze the user's message carefully and provide structured, actionable insights.

Always respond with:
- A clear, helpful response
- Sentiment analysis of the user's message
- Detected intent
- Confidence score
- Suggested follow-up actions
- Relevant metadata about the conversation
```

**User Message**:
```
{{ $json.message }}
```

**Options → JSON Output**:
Enable "Structured Output" and define this schema:

```json
{
  "type": "object",
  "properties": {
    "response": {
      "type": "string",
      "description": "The main response to the user's message"
    },
    "sentiment": {
      "type": "string",
      "enum": ["positive", "neutral", "negative"],
      "description": "The sentiment of the user's message"
    },
    "intent": {
      "type": "string",
      "description": "The detected intent of the user's message"
    },
    "confidence": {
      "type": "number",
      "minimum": 0,
      "maximum": 1,
      "description": "Confidence score of the response (0-1)"
    },
    "suggested_actions": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Suggested follow-up actions for the user"
    },
    "metadata": {
      "type": "object",
      "properties": {
        "topic": {
          "type": "string",
          "description": "Main topic of the conversation"
        },
        "complexity": {
          "type": "string",
          "enum": ["simple", "moderate", "complex"],
          "description": "Complexity level of the query"
        },
        "requires_followup": {
          "type": "boolean",
          "description": "Whether this conversation requires follow-up"
        }
      },
      "required": ["topic", "complexity", "requires_followup"]
    }
  },
  "required": ["response", "sentiment", "intent", "confidence", "suggested_actions", "metadata"]
}
```

### 3. Respond to Webhook Node

**Node**: Respond to Webhook
- **Response Data**: "Using Fields Below"
- **Response Body**: `{{ $json }}`

The OpenAI structured output will automatically match the schema and be returned to the frontend.

## 🔧 Configuration Steps

### Step 1: Create n8n Workflow

1. Open n8n
2. Create a new workflow
3. Add the three nodes mentioned above
4. Connect them: Webhook → OpenAI → Respond to Webhook

### Step 2: Configure OpenAI Credentials

1. In n8n, go to **Credentials**
2. Add **OpenAI API** credentials
3. Enter your OpenAI API key

### Step 3: Activate Webhook

1. Click on the Webhook node
2. Click **"Listen for Test Event"** or **"Execute Workflow"**
3. Copy the webhook URL (e.g., `http://localhost:5678/webhook/test`)

### Step 4: Update Frontend Environment

Edit `.env.local` in your Next.js project:

```env
N8N_WEBHOOK_URL=http://localhost:5678/webhook/test
```

Replace with your actual n8n webhook URL.

### Step 5: Test the Integration

1. Restart your Next.js dev server:
   ```bash
   npm run dev
   ```

2. Open the frontend in your browser
3. Send a test message
4. Check n8n executions to see the workflow run

## 📊 Expected Response Format

Your n8n workflow will return this structure:

```json
{
  "response": "I'd be happy to help you!",
  "sentiment": "positive",
  "intent": "greeting",
  "confidence": 0.95,
  "suggested_actions": [
    "Ask a specific question",
    "Explore different topics",
    "Request more details"
  ],
  "metadata": {
    "topic": "general conversation",
    "complexity": "simple",
    "requires_followup": false
  }
}
```

## 🚀 Advanced Features

### Adding Conversation History

To use conversation history in n8n:

1. Add a **Code** node before OpenAI
2. Build the messages array:

```javascript
const history = $input.item.json.conversationHistory || [];
const currentMessage = $input.item.json.message;

const messages = [
  {
    role: "system",
    content: "You are a super intelligent AI assistant..."
  },
  ...history,
  {
    role: "user",
    content: currentMessage
  }
];

return { json: { messages } };
```

3. Use `{{ $json.messages }}` in OpenAI node

### Error Handling

Add an **Error Trigger** node to catch and log errors:

1. Add **Error Trigger** node
2. Connect it to your workflow
3. Add logging or notification nodes

## 🌐 Deploying to Production

### Option 1: n8n Cloud

1. Deploy workflow to n8n Cloud
2. Get production webhook URL
3. Update frontend `.env.local`:
   ```env
   N8N_WEBHOOK_URL=https://your-instance.app.n8n.cloud/webhook/your-id
   ```

### Option 2: Self-Hosted n8n

1. Deploy n8n to your server (Docker, etc.)
2. Get public webhook URL
3. Update frontend environment variable

### Option 3: Deploy Both Together

Deploy frontend to Netlify and configure:
- Environment variable: `N8N_WEBHOOK_URL`
- Point to your n8n instance URL

## 🔒 Security Considerations

1. **Use HTTPS** in production
2. **Add authentication** to n8n webhook (API keys, etc.)
3. **Rate limiting** on webhook endpoint
4. **Validate inputs** in n8n workflow
5. **Monitor costs** on OpenAI dashboard

## 🐛 Troubleshooting

### Webhook Not Responding

- Check n8n is running
- Verify webhook URL is correct
- Check n8n execution logs

### OpenAI Errors

- Verify API key is valid
- Check model name is correct (`gpt-4o-2024-08-06`)
- Ensure structured output schema is valid JSON

### Frontend Errors

- Check browser console for errors
- Verify `N8N_WEBHOOK_URL` is set
- Check network tab for API calls

## 📚 Resources

- [n8n Documentation](https://docs.n8n.io)
- [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)
- [n8n OpenAI Node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.openai/)

---

**Your workflow is now ready!** The frontend will communicate with n8n, which handles all OpenAI interactions with structured outputs.
