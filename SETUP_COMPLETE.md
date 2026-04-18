# 🎬 SaaS Promo Video Generator - Complete Setup

## What I Built For You

A full-stack web application that generates SaaS promotional videos from website URLs. The app:

1. **Accepts a website URL** from users
2. **Scrapes and analyzes** the website content (title, features, descriptions)
3. **Generates a video script** using AI
4. **Creates a promo video** (with API integration options)
5. **Displays results** with website analysis and generated content

---

## 🗂 Project Files Created

```
/workspaces/testchat/
├── 📄 server.js              Main backend (Express.js)
├── 🌐 index.html             Complete frontend UI
├── 📦 package.json           Node.js dependencies
├── ⚙️  .env                   Configuration file (created)
├── 📋 .env.example           Template for env vars
├── 📖 README.md              Full documentation
├── 🚀 QUICK_START.md         Quick reference guide
├── 🛠️  start.sh               Easy startup script
├── utilities/
│   ├── scraper.js            Website content extraction
│   ├── scriptGenerator.js    AI script creation
│   └── videoGenerator.js     Video API integration
└── Other files...
```

---

## ⚡ How to Start (3 Steps)

### Option 1: Using the Start Script (Easiest)
```bash
cd /workspaces/testchat
./start.sh
```

### Option 2: Manual Start
```bash
cd /workspaces/testchat
npm run dev
```

### Step 2: Open in Browser
Open: **http://localhost:5000**

### Step 3: Paste a URL & Generate
Example URLs to try:
- `https://github.com`
- `https://www.slack.com`
- `https://www.figma.com`
- Any website URL!

---

## 🎯 Core Features

### Website Scraping
- Extracts title, description, headings
- Identifies key features and CTAs
- Handles multiple website types
- Graceful error handling

### AI Script Generation
- Creates professional 60-second video scripts
- Sections: Hook → Problem → Solution → CTA
- Visual suggestions included
- Fallback template if API unavailable

### Video Generation
- **Demo mode** - Works without setup
- **RunwayML** - Gen-2/Gen-3 video creation
- **Synthesia** - AI avatar videos
- **D-ID** - Digital human videos
- **Descript** - Complete video platform
- Extensible for custom implementations

### Beautiful UI
- Responsive design (mobile + desktop)
- Real-time loading indicators
- Easy copy-to-clipboard functions
- Website analysis display
- Generated script preview

---

## 🔧 Configuration

### 1. Basic Setup (Demo Mode - Works Now!)
No configuration needed! The app works immediately in demo mode.

### 2. Add AI Script Writing
Get OpenAI API at [platform.openai.com](https://platform.openai.com)

Edit `.env`:
```
OPENAI_API_KEY=sk-your-api-key-here
```

### 3. Add Real Video Generation
Choose one service and add credentials to `.env`:

**RunwayML (Recommended)**
```
VIDEO_API_PROVIDER=runwayml
RUNWAYML_API_KEY=your_key_here
```

**Synthesia**
```
VIDEO_API_PROVIDER=synthesia
SYNTHESIA_API_KEY=your_key_here
```

**D-ID**
```
VIDEO_API_PROVIDER=d-id
D_ID_API_KEY=your_key_here
```

**Descript**
```
VIDEO_API_PROVIDER=descript
DESCRIPT_TOKEN=your_token_here
```

After changing `.env`, restart the server:
```bash
npm run dev
```

---

## 📡 API Endpoint

### Generate Video
**POST** `/api/generate-video`

```json
Request:
{
  "url": "https://example.com"
}

Response:
{
  "success": true,
  "videoUrl": "https://...",
  "script": "Generated video script...",
  "websiteData": {
    "title": "Website Title",
    "description": "...",
    "features": ["Feature 1", "Feature 2"],
    "headings": ["Heading 1", "Heading 2"],
    "ctas": ["Button Text"]
  }
}
```

---

## 🧪 Testing Without APIs

Everything works in **demo mode** without any API keys:

```bash
# Just run this:
npm run dev

# Open browser:
# http://localhost:5000

# Paste any URL and click Generate!
```

The app will:
- ✅ Scrape the website
- ✅ Generate a template script
- ✅ Return a demo video placeholder

---

## 🚀 Next Steps to Enhance

### Priority 1: Add OpenAI
- Get free API credits at [platform.openai.com](https://platform.openai.com)
- Add key to `.env`
- Restart server
- Now you have AI-written scripts!

### Priority 2: Add Video Generation
- Choose a service (RunwayML recommended)
- Sign up and get API key
- Add to `.env`
- Set `VIDEO_API_PROVIDER`
- Restart
- Now you generate real videos!

### Priority 3: Deploy
- Deploy backend to Railway, Heroku, or Render
- Deploy frontend to Vercel or Netlify
- Update API endpoint in frontend

### Priority 4: Features to Add
- User authentication (Firebase, Auth0)
- Save/manage videos
- Custom video styles
- Batch processing
- Voice-over options (ElevenLabs)
- Music library integration

---

## 🐛 Troubleshooting

**"Port 5000 already in use"**
```bash
# Change in .env:
PORT=5001
```

**"Website won't scrape"**
- Some sites block scrapers (GitHub, etc.)
- Try another website to test
- Check terminal for detailed error

**"Scripts not generating"**
- Add OpenAI API key to `.env`
- Restart: `npm run dev`
- Check API key is valid

**"Videos not generating"**
- Add video API credentials to `.env`
- Set correct `VIDEO_API_PROVIDER`
- Restart server
- Check API service is running

**Can't reach http://localhost:5000**
```bash
# Verify server is running:
npm run dev

# Check server output for "Server running on..."
```

---

## 📚 Useful Resources

- **OpenAI API Docs**: https://platform.openai.com/docs
- **RunwayML**: https://runway.com/api
- **Synthesia**: https://www.synthesia.io/api
- **Express.js**: https://expressjs.com
- **Cheerio (web scraping)**: https://cheerio.js.org

---

## 💡 Cool Features to Build

1. **Templates** - Multiple video styles (product demo, testimonial, how-to)
2. **Editing** - Let users edit generated scripts before video creation
3. **Analytics** - Track which websites work best
4. **Automation** - Schedule video generation for websites
5. **Library** - Save and manage generated videos
6. **Customization** - Brand colors, logos, music
7. **Collaboration** - Share videos with team
8. **Export** - Download as MP4, share to social media

---

## 📧 Need Help?

Check these files for more info:
- `README.md` - Full documentation
- `QUICK_START.md` - Quick reference
- `.env.example` - Configuration options
- `server.js` - Backend logic
- `utils/*.js` - Individual module docs

---

## 🎬 Ready to Go!

Your SaaS Promo Video Generator is fully set up and ready to use!

**Start the server:**
```bash
npm run dev
```

**Visit:**
```
http://localhost:5000
```

**Paste a website URL and generate your first video!**

Happy video making! 🚀
