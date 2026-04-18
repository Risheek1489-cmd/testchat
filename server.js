import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { scrapeWebsite } from './utils/scraper.js';
import { generateVideoScript } from './utils/scriptGenerator.js';
import { generateVideoWithAPI } from './utils/videoGenerator.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files (index.html, etc)

// Route to generate promo video
app.post('/api/generate-video', async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Step 1: Scrape website content
    console.log('Scraping website:', url);
    const websiteData = await scrapeWebsite(url);
    
    // Step 2: Generate video script using Claude/OpenAI
    console.log('Generating video script...');
    const script = await generateVideoScript(websiteData);
    
    // Step 3: Generate video using video API
    console.log('Generating video...');
    const videoData = await generateVideoWithAPI(script);
    
    res.json({
      success: true,
      videoUrl: videoData.videoUrl,
      script: script,
      websiteData: websiteData
    });
  } catch (error) {
    console.error('Error generating video:', error);
    res.status(500).json({ 
      error: 'Failed to generate video',
      details: error.message 
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Serve index.html for root path
app.get('/', (req, res) => {
  res.sendFile(new URL('./index.html', import.meta.url).pathname);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('API endpoint: POST /api/generate-video');
});
