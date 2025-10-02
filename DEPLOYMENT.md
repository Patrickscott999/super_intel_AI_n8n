# Deploying to Netlify

This guide will walk you through deploying your Super Intelligent AI chatbot to Netlify.

## Prerequisites

- GitHub account
- Netlify account (free tier works great!)
- OpenAI API key

## Step-by-Step Deployment

### 1. Initialize Git Repository (if not already done)

```bash
git init
git add .
git commit -m "Initial commit - Super Intelligent AI Chatbot"
```

### 2. Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository (e.g., `super-intelligent-ai`)
3. Don't initialize with README (we already have one)
4. Copy the repository URL

### 3. Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/super-intelligent-ai.git
git branch -M main
git push -u origin main
```

### 4. Deploy to Netlify

#### Option A: Using Netlify UI (Recommended for beginners)

1. **Go to Netlify**
   - Visit [https://app.netlify.com](https://app.netlify.com)
   - Sign in or create an account

2. **Import Project**
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Authorize Netlify to access your GitHub account
   - Select your repository

3. **Configure Build Settings**
   - Build command: `npm run build` (should auto-detect)
   - Publish directory: `.next` (should auto-detect)
   - Click "Show advanced" → "New variable"

4. **Add Environment Variable**
   - Key: `OPENAI_API_KEY`
   - Value: Your OpenAI API key (starts with `sk-`)
   - Click "Deploy site"

5. **Wait for Deployment**
   - Netlify will build and deploy your site
   - Once done, you'll get a URL like: `https://your-site-name.netlify.app`

#### Option B: Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize Netlify site
netlify init

# Set environment variable
netlify env:set OPENAI_API_KEY sk-your-api-key-here

# Deploy
netlify deploy --prod
```

### 5. Get Your Deployment URL

After deployment completes, you'll receive a URL like:
```
https://super-intelligent-ai-xyz123.netlify.app
```

### 6. Configure n8n Webhook

Now that your chatbot is deployed, you can use it with n8n:

1. **Copy your Netlify URL**

2. **In n8n, create a workflow:**
   - Add a **Webhook** node (trigger)
   - Add an **HTTP Request** node
   - Configure HTTP Request:
     - Method: `POST`
     - URL: `https://your-netlify-url.netlify.app/api/chat`
     - Body Content Type: `JSON`
     - Body:
       ```json
       {
         "message": "{{ $json.body.message }}",
         "conversationHistory": []
       }
       ```

3. **Test your webhook:**
   - Send a POST request to your n8n webhook URL with:
     ```json
     {
       "message": "Hello, AI!"
     }
     ```

## Environment Variables

Make sure to set these in Netlify:

| Variable | Description | Example |
|----------|-------------|---------|
| `OPENAI_API_KEY` | Your OpenAI API key | `sk-proj-...` |

## Custom Domain (Optional)

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Follow the instructions to configure DNS

## Updating Your Deployment

Every time you push to your `main` branch, Netlify will automatically rebuild and deploy:

```bash
git add .
git commit -m "Update chatbot"
git push
```

## Monitoring & Logs

- **Build logs**: Netlify Dashboard → Deploys → Click on a deploy
- **Function logs**: Netlify Dashboard → Functions → Click on a function
- **Analytics**: Available on Netlify's Analytics tab

## Troubleshooting

### Build Fails

**Check the build logs** in Netlify dashboard:
- Ensure all dependencies are in `package.json`
- Verify Node version compatibility (we use Node 18)

### API Route Not Working

1. Check that `@netlify/plugin-nextjs` is installed
2. Verify environment variable is set correctly
3. Check function logs for errors

### OpenAI API Errors

- **401 Unauthorized**: Check your API key is correct
- **429 Rate Limited**: You've exceeded OpenAI's rate limits
- **500 Server Error**: Check Netlify function logs

## Cost Considerations

- **Netlify**: Free tier includes:
  - 300 build minutes/month
  - 100GB bandwidth
  - Serverless functions

- **OpenAI API**: Pay per token usage
  - GPT-4o costs vary by usage
  - Monitor usage at [OpenAI Usage Dashboard](https://platform.openai.com/usage)

## Security Best Practices

✅ **DO:**
- Keep your OpenAI API key in Netlify environment variables
- Enable Netlify's built-in DDoS protection
- Monitor API usage regularly
- Consider adding rate limiting for production

❌ **DON'T:**
- Commit `.env.local` to Git
- Share your API keys publicly
- Deploy without HTTPS (Netlify provides it automatically)

## Next Steps

Once deployed:
1. ✅ Test the chatbot at your Netlify URL
2. ✅ Set up the n8n webhook integration
3. ✅ Monitor usage and costs
4. ✅ Consider adding authentication for production use

---

**Your deployment URL will be:**
`https://[your-site-name].netlify.app`

Use this URL in your n8n webhook configuration!
