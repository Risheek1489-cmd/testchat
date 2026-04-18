# 🚀 QUICK START GUIDE

## Step 1: Start the Server

```bash
npm run dev
```

You should see:
```
Server running on http://localhost:5000
API endpoint: POST /api/generate-video
```

## Step 2: Open the App

In a **new terminal**, open your browser:

```bash
# On Linux/WSL
$BROWSER http://localhost:5000

# Or manually open: http://localhost:5000
```

## Step 3: Generate Your First Video

1. Paste a website URL (e.g., `https://github.com` or any SaaS website)
2. Click "Generate Video"
3. Watch it analyze the website and generate a script

## Example URLs to Try

- `https://github.com`
- `https://www.notion.so`
- `https://www.slack.com`
- `https://www.figma.com`
- Any website you want!

## What You'll Get

✅ **Website Analysis** - Title, description, features extracted  
✅ **Video Script** - AI-generated promotional script  
✅ **Video Preview** - Generated video (demo placeholder initially)  

## Next Steps

### To Enable AI Script Writing
1. Get an OpenAI API key from [platform.openai.com](https://platform.openai.com)
2. Edit `.env` and add: `OPENAI_API_KEY=sk-your-key`
3. Restart the server: `npm run dev`

### To Enable Real Video Generation
Choose a service:
- **RunwayML** - Best for quality
- **Synthesia** - Best for avatars
- **D-ID** - Affordable option
- **Descript** - All-in-one

Get an API key, add to `.env`, and set `VIDEO_API_PROVIDER=service_name`

## Troubleshooting

**Port already in use?**
```bash
# Change port in .env
PORT=5001
```

**Website won't scrape?**
- Some websites block scraping (it's okay, the demo still works)
- Try another website
- Check the terminal for errors

**Script generation failing?**
- Make sure you have OpenAI API key
- Check `.env` file
- Restart the server after changing `.env`

## Project Structure

```
/workspaces/testchat/
├── server.js           ← Backend (Express)
├── index.html          ← Frontend (Web UI)
├── package.json        ← Dependencies
├── .env                ← Configuration
├── utils/
│   ├── scraper.js      ← Website scraping
│   ├── scriptGenerator.js
│   └── videoGenerator.js
└── README.md           ← Full documentation
```

---

**Questions? Check README.md for detailed setup and API configuration!**
