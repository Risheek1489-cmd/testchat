# 🚀 Using Grok for Script Generation

The app now supports **Grok** (by xAI) for AI-powered script generation! Grok is faster and more capable than alternatives.

## Get Your Grok API Key

### Step 1: Go to xAI Console
Visit: **https://console.x.ai/**

### Step 2: Sign Up or Log In
- Create an xAI account or sign in with existing credentials
- Verify your email if needed

### Step 3: Create an API Key
1. Navigate to "API Keys" section
2. Click "Create New API Key"
3. Copy the API key

### Step 4: Add to `.env`
Edit `.env` in the project root:

```env
SCRIPT_PROVIDER=grok
GROK_API_KEY=your_grok_api_key_here
```

Replace `your_grok_api_key_here` with the key you copied.

### Step 5: Restart the Server
```bash
npm run dev
```

---

## Using Different Providers

### Use Grok (Recommended)
```env
SCRIPT_PROVIDER=grok
GROK_API_KEY=xk-...
```

### Use OpenAI Instead
```env
SCRIPT_PROVIDER=openai
OPENAI_API_KEY=sk-...
```

You can switch between Grok and OpenAI by changing `SCRIPT_PROVIDER` in `.env`.

---

## Features

✅ **Fast** - Grok is quick at generating scripts  
✅ **Smart** - Understands SaaS products well  
✅ **Affordable** - Competitive pricing  
✅ **Model** - Uses grok-2 model for best results  

---

## Pricing

Visit https://console.x.ai/ to see current pricing for Grok API usage. Typically:
- **Pay-as-you-go** model
- Competitive rates compared to OpenAI
- Check their pricing page for latest rates

---

## Troubleshooting

### "GROK_API_KEY not configured"
- Make sure you added the key to `.env`
- Restart the server: `npm run dev`
- Check that the key is spelled correctly

### "401 Unauthorized"
- Your API key is invalid or expired
- Get a new key from https://console.x.ai/
- Update `.env` with the new key
- Restart server

### "Failed to generate script"
- Check your internet connection
- Verify the API key is valid
- Try switching to OpenAI temporarily: `SCRIPT_PROVIDER=openai`
- Check xAI status page for any outages

### Script generation is slow
- Grok may be handling increased traffic
- Try again in a moment
- You can increase `max_tokens` in scriptGenerator.js for longer scripts

---

## What You Get

With Grok enabled, you get:
- 📝 AI-written 60-second video scripts
- 🎬 Professional scene breakdowns
- 💡 Smart visual suggestions
- 📢 Engaging copy tailored to the website

---

## Alternative: Continue Using Template Scripts

If you don't want to use Grok or OpenAI, the app works fine in demo mode:
- ✅ Website scraping works
- ✅ Template-based scripts are generated
- ✅ Video placeholder is returned

Just remove the API key from `.env` or don't configure `SCRIPT_PROVIDER`.

---

## Support

For xAI Grok API support: https://console.x.ai/support  
For this app: Check README.md or QUICK_START.md

---

**Happy scripting with Grok! 🎬**
