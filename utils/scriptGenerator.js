import axios from 'axios';

export async function generateVideoScript(websiteData) {
  try {
    const scriptProvider = process.env.SCRIPT_PROVIDER || 'grok';

    if (scriptProvider === 'grok' && process.env.GROK_API_KEY) {
      return await generateWithGrok(websiteData);
    } else if (scriptProvider === 'openai' && process.env.OPENAI_API_KEY) {
      return await generateWithOpenAI(websiteData);
    } else {
      // Return a template script if no API key is available
      return generateTemplateScript(websiteData);
    }
  } catch (error) {
    console.error('Error generating script with API:', error.message);
    return generateTemplateScript(websiteData);
  }
}

async function generateWithGrok(websiteData) {
  try {
    if (!process.env.GROK_API_KEY) {
      throw new Error('GROK_API_KEY not configured');
    }

    const prompt = `
You are a professional video script writer for SaaS products. Create a compelling 60-second promo video script based on the following website information.

Website: ${websiteData.url}
Title: ${websiteData.title}
Description: ${websiteData.description}
Features: ${websiteData.features.join(', ')}
Main Headings: ${websiteData.headings.join(', ')}

Create a script with:
1. An engaging hook (5-10 seconds)
2. Problem statement (10-15 seconds)
3. Solution/Features (20-30 seconds)
4. Call to Action (5-10 seconds)

Format the script with [SCENE] labels and include visual suggestions. Make it exciting and persuasive for a SaaS audience.
`;

    const response = await axios.post('https://api.x.ai/v1/chat/completions', {
      model: 'grok-2',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1024,
      temperature: 0.7
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.GROK_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    const script = response.data.choices[0]?.message?.content || '';
    console.log('Script generated using Grok');
    return script;
  } catch (error) {
    console.error('Error with Grok API:', error.message);
    throw error;
  }
}

async function generateWithOpenAI(websiteData) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY not configured');
    }

    const { default: OpenAI } = await import('openai');
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const prompt = `
You are a professional video script writer for SaaS products. Create a compelling 60-second promo video script based on the following website information.

Website: ${websiteData.url}
Title: ${websiteData.title}
Description: ${websiteData.description}
Features: ${websiteData.features.join(', ')}
Main Headings: ${websiteData.headings.join(', ')}

Create a script with:
1. An engaging hook (5-10 seconds)
2. Problem statement (10-15 seconds)
3. Solution/Features (20-30 seconds)
4. Call to Action (5-10 seconds)

Format the script with [SCENE] labels and include visual suggestions. Make it exciting and persuasive for a SaaS audience.
`;

    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    const script = response.content[0].type === 'text' ? response.content[0].text : '';
    console.log('Script generated using OpenAI');
    return script;
  } catch (error) {
    console.error('Error with OpenAI API:', error.message);
    throw error;
  }
}

function generateTemplateScript(websiteData) {
  const features = websiteData.features.slice(0, 3).join('\n• ');
  const cta = websiteData.ctas[0] || 'Try it now';

  return `
SAAS PROMO VIDEO SCRIPT - 60 SECONDS
====================================

[SCENE 1: Hook - 0-5 seconds]
VOICEOVER: "Struggling with ${websiteData.description.split('.')[0].toLowerCase()}?"
VISUAL: Bold text on vibrant background

[SCENE 2: Problem - 5-15 seconds]
VOICEOVER: "Most ${websiteData.title.toLowerCase()} solutions are complicated and expensive."
VISUAL: Show frustration imagery, clock ticking

[SCENE 3: Solution - 15-45 seconds]
VOICEOVER: "Meet ${websiteData.title}. The easiest way to:"
VISUAL: Show key features one by one

Features:
• ${features || 'Streamline your workflow'}
• Save time and resources
• Increase productivity

[SCENE 4: CTA - 45-60 seconds]
VOICEOVER: "Join thousands of happy users. ${cta} today and get started in minutes."
VISUAL: Logo animation, button highlight
FINAL: "${websiteData.title} - ${cta}"

KEY MESSAGES:
- Easy to use
- Saves time
- Trusted by teams
- Start free today
`;
}
