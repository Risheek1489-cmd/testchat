import axios from 'axios';
import * as cheerio from 'cheerio';

export async function scrapeWebsite(url) {
  try {
    // Validate and format URL
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }

    // Fetch website content
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });

    const html = response.data;
    const $ = cheerio.load(html);

    // Extract key information
    const title = $('title').text() || $('h1').first().text() || 'No title found';
    const description = $('meta[name="description"]').attr('content') || 
                       $('meta[property="og:description"]').attr('content') ||
                       $('p').first().text() ||
                       'No description found';

    // Extract main headings and sections
    const headings = [];
    $('h1, h2, h3').slice(0, 5).each((i, elem) => {
      headings.push($(elem).text());
    });

    // Extract features/benefits (look for common patterns)
    const features = [];
    $('li').slice(0, 8).each((i, elem) => {
      const text = $(elem).text().trim();
      if (text && text.length > 10) {
        features.push(text);
      }
    });

    // Extract CTA buttons
    const ctas = [];
    $('button, a[class*="btn"], a[class*="cta"]').slice(0, 3).each((i, elem) => {
      const text = $(elem).text().trim();
      if (text && text.length < 50) {
        ctas.push(text);
      }
    });

    // Extract any images
    const images = [];
    $('img').slice(0, 3).each((i, elem) => {
      const src = $(elem).attr('src');
      const alt = $(elem).attr('alt');
      if (src) {
        images.push({ src: src.startsWith('http') ? src : new URL(src, url).href, alt: alt || 'Image' });
      }
    });

    const websiteData = {
      url,
      title: title.trim(),
      description: description.trim().substring(0, 300),
      headings: headings.map(h => h.trim()).filter(h => h),
      features: features.map(f => f.trim()).filter(f => f),
      ctas: [...new Set(ctas)],
      images: images,
      textContent: $('body').text().substring(0, 1000).trim()
    };

    console.log('Website data extracted:', {
      url: websiteData.url,
      title: websiteData.title,
      featuresCount: websiteData.features.length
    });

    return websiteData;
  } catch (error) {
    throw new Error(`Failed to scrape website: ${error.message}`);
  }
}
