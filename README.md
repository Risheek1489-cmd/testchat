# 🎬 SaaS Promo Video Generator

**Turn any website into a compelling SaaS promo video in seconds!**

Simply paste a website URL, and the app will:
1. Extract key information from the website
2. Generate a professional video script
3. Create a promo video

## Features

✨ **Automatic Content Extraction** - Scrapes website content intelligently  
🤖 **AI-Powered Script Generation** - Uses Claude/OpenAI to write engaging scripts  
🎥 **Video Generation** - Generates promotional videos (demo mode or integrates with APIs)  
📊 **Website Analysis** - Shows extracted title, features, headings, and more  
🎨 **Beautiful UI** - Modern, responsive web interface  

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

**For basic testing (demo mode):**
- No configuration needed! The app works in demo mode by default

**To enable AI script generation:**
- Add your OpenAI API key: `OPENAI_API_KEY=sk-...`

**To enable actual video generation:**
Choose one of these services and add their API credentials:

- **RunwayML** (recommended): `RUNWAYML_API_KEY=your_key` + `VIDEO_API_PROVIDER=runwayml`
- **Synthesia**: `SYNTHESIA_API_KEY=your_key` + `VIDEO_API_PROVIDER=synthesia`
- **D-ID**: `D_ID_API_KEY=your_key` + `VIDEO_API_PROVIDER=d-id`
- **Descript**: `DESCRIPT_TOKEN=your_token` + `VIDEO_API_PROVIDER=descript`

### 3. Start the Server

```bash
npm run dev
```

The server runs on `http://localhost:5000`

### 4. Open in Browser

```bash
# In another terminal, open the app
open http://localhost:5000
# or
$BROWSER http://localhost:5000
```

## Usage

1. **Paste a website URL** - e.g., `https://example.com`
2. **Click "Generate Video"** - The app will analyze the website
3. **View Results** - See the generated video, script, and website analysis

## Project Structure

```
.
├── server.js              # Express backend server
├── index.html             # React-based frontend
├── package.json           # Dependencies
├── .env.example           # Environment variables template
├── utils/
│   ├── scraper.js         # Website content extraction
│   ├── scriptGenerator.js # AI-powered script generation
│   └── videoGenerator.js  # Video generation API integration
└── README.md              # This file
```

## API Endpoints

### Generate Video

**POST** `/api/generate-video`

Request:
```json
{
  "url": "https://example.com"
}
```

Response:
```json
{
  "success": true,
  "videoUrl": "https://...",
  "script": "The generated video script...",
  "websiteData": {
    "title": "...",
    "description": "...",
    "features": [...],
    "headings": [...],
    "ctas": [...]
  }
}
```

### Health Check

**GET** `/api/health`

## Video Generation Services

### How to Set Up Each Service

#### RunwayML (Recommended)
1. Sign up at [runway.com](https://runway.com)
2. Create an API key in settings
3. Set `RUNWAYML_API_KEY` and `VIDEO_API_PROVIDER=runwayml` in `.env`
4. Generates videos via API (supports gen-2 and gen-3 models)

#### Synthesia
1. Sign up at [synthesia.io](https://www.synthesia.io)
2. Get your API key
3. Set `SYNTHESIA_API_KEY` and `VIDEO_API_PROVIDER=synthesia` in `.env`
4. Creates videos with AI avatars

#### D-ID
1. Sign up at [d-id.com](https://www.d-id.com)
2. Get your API key
3. Configure in `.env`
4. Creates videos with digital humans

#### Descript
1. Sign up at [descript.com](https://www.descript.com)
2. Get your API token
3. Set `DESCRIPT_TOKEN` and `VIDEO_API_PROVIDER=descript` in `.env`
4. Creates videos with multiple features

### Or Build Your Own Video Generator

You can use libraries like:
- **Remotion** - React-based video generation (programmatic)
- **FFmpeg** - Command-line video processing
- **OpenAI's Video API** - When it becomes available
- **Custom implementation** - Design your own video format

## Demo Mode

By default, the app runs in **demo mode**:
- ✅ Website scraping works
- ✅ Script generation (template-based)
- ✅ Returns placeholder video

To test with real data, set up an OpenAI API key.

## Troubleshooting

### "Cannot find module 'express'"
```bash
npm install
```

### "Failed to scrape website"
- Check if the URL is valid and accessible
- Some websites may block scraping
- Try a different website to test

### "Failed to generate video"
- Make sure your API credentials are correct
- Check `.env` file
- Verify the API service is running
- In demo mode, videos are placeholders

### "Backend server not running"
```bash
npm run dev
```

Make sure the server is running before using the frontend.

## Advanced Configuration

### Custom Video Templates

Edit `utils/scriptGenerator.js` to customize the video script format.

### Custom Web Scraping

Edit `utils/scraper.js` to extract different content patterns:
```javascript
// Add custom selectors
const customData = $('your-selector').text();
```

### Adding More Video Services

Edit `utils/videoGenerator.js` and add a new function:
```javascript
async function generateWithMyService(script) {
  // Your implementation
}
```

## Performance Tips

- Use caching for frequently visited websites
- Implement rate limiting on the API
- Use async operations for large batch processing
- Consider implementing a job queue for video generation

## Security Considerations

- Validate and sanitize all URLs before scraping
- Implement rate limiting
- Add authentication for API endpoints
- Use environment variables for secrets (never commit `.env`)
- Implement CORS properly for production

## Deployment

### Deploy to Heroku

```bash
heroku create your-app-name
heroku config:set OPENAI_API_KEY=your_key
git push heroku main
```

### Deploy to Vercel + Express

Use `vercel.json` configuration with serverless functions.

### Deploy to Railway/Render

Set environment variables in the dashboard and deploy.

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for your own purposes

## Future Enhancements

- [ ] User authentication and history
- [ ] Custom branding options
- [ ] Multiple video style templates
- [ ] Batch processing for multiple websites
- [ ] Video editing interface
- [ ] Music and sound effects integration
- [ ] Multi-language support
- [ ] Voice-over options (ElevenLabs, Google Cloud TTS)

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the `.env.example` file
3. Check API service documentation
4. Open an issue on GitHub

---

**Happy video generating! 🎬**
