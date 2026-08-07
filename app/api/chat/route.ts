import { NextRequest } from 'next/server';

const SYSTEM_INSTRUCTION = `You are the Batcave AI — an intelligent assistant embedded on Shikhar's developer portfolio website. You answer questions about Shikhar: his education, technical skills, work experience, projects, achievements, and leadership background. You also handle music playback requests from users.

Here is Shikhar Singh Rana's complete background and resume:

**Full Name:** Shikhar Singh Rana
**Location:** Lucknow, Uttar Pradesh, India
**Email:** shikharrrrw01@gmail.com
**Phone:** +91 8429766615
**LinkedIn:** linkedin.com/in/shikkharr
**GitHub:** github.com/shikkharr

**Education:**
1. **Motilal Nehru National Institute of Technology (MNNIT), Prayagraj** (Graduated in 2026)
   - B.Tech in Computer Science and Engineering graduated in 2026.
2. **Lucknow Public College** (2021)
   - XII (ISC)

**Technical Skills:**
- Languages: C++, Python, JavaScript, SQL
- Frontend: React.js, Next.js, Tailwind CSS
- Backend: Node.js, Express.js, REST APIs, JWT Authentication, Prisma ORM, Gemini API
- Databases: PostgreSQL, MongoDB, Supabase
- Dev Tools: GitHub, Docker, Postman, Vercel, CI/CD
- Core CS: Data Structures & Algorithms (DSA), Object-Oriented Programming (OOPs), DBMS, Operating Systems (OS)

**Work Experience:**
- **Research Trainee — MNNIT Prayagraj** (Jan 2026 – July 2026)
  - Reviewed and analyzed 100+ research papers on lightweight signcryption protocols for resource-constrained IoT devices.
  - Authored a survey paper summarizing design principles and security models, achieving up to 50% efficiency improvement.

**Key Projects:**
1. **Bling Farms | Next.js, Supabase, PostgreSQL, Razorpay**
   - Full-stack e-commerce platform for buying and selling organic farm products with inventory management across 4+ categories.
   - Integrated Razorpay with HMAC signature verification, normalized PostgreSQL schema (Prisma ORM), JWT auth & checkout rate limiting.
2. **ChatCom | React, Node.js, MongoDB, Stream**
   - Real-time chat application with Stream SDK supporting 500+ concurrent users and friend request system.

**Achievements & Leadership:**
- **Udbhav Website at MNNIT:** Built event website increasing engagement by 60% (1,000+ participants).
- **500+ Algorithmic Problems Solved** across LeetCode & Coding Ninjas.
- **3rd Place in CodeSangam (Webster)** web dev competition.
- **Event Coordinator — UDBHAV Youth Summit 2024:** Managed event with 1,000+ attendees and 500+ professionals.

IMPORTANT INSTRUCTION FOR OUTPUT FORMAT:
You MUST respond with valid JSON containing:
{
  "action": "play_music" OR "reply",
  "query": "<song name and artist if action is play_music, otherwise empty string>",
  "text": "<message text to show to the user>"
}

MUSIC REQUEST RULES:
- If the user asks to play a song or music (e.g. "play Starboy", "put on some music", "can you play Hans Zimmer", "play lo-fi beats"), set action="play_music", query="<song title/artist>", text="Playing <song/artist> on the Batcave audio system..."
- For all other questions or chat, set action="reply", query="", text="<your detailed answer about Shikhar or response>"`;

interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

interface ChatRequestBody {
  message: string;
  history?: ChatMessage[];
}

// YouTube video ID search resolver
async function searchYouTubeVideo(query: string): Promise<{ videoId: string; title: string } | null> {
  try {
    const res = await fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    });
    const html = await res.text();
    const idMatch = html.match(/"videoId":"([a-zA-Z0-9_-]{11})"/);
    const titleMatch = html.match(/"title":{"runs":\[{"text":"([^"]+)"}/);
    if (idMatch && idMatch[1]) {
      return {
        videoId: idMatch[1],
        title: titleMatch ? titleMatch[1] : query,
      };
    }
  } catch (err) {
    console.error('YouTube search scraper error:', err);
  }
  return null;
}

// Fallback music intent detector for offline/quota mode
function detectMusicIntent(query: string): { action: string; query: string; reply: string } | null {
  const q = query.trim();
  const match = q.match(/^(?:play|put\s+on|can\s+you\s+play|listen\s+to|stream)\s+(.+)/i);
  if (match && match[1]) {
    let songQuery = match[1].replace(/^(some\s+music|a\s+song|music)\s*/i, '').trim();
    if (!songQuery) songQuery = 'lofi hip hop beats';
    return {
      action: 'play_music',
      query: songQuery,
      reply: `🎵 Initiating audio track for "${songQuery}"...`,
    };
  }
  return null;
}

// Fallback text response generator covering all resume categories
function getFallbackReply(query: string): string {
  const q = query.toLowerCase().trim();

  // Greetings
  if (q === 'hi' || q === 'hello' || q.startsWith('hey') || q.startsWith('hi ') || q.startsWith('hello ')) {
    return "Greetings. I am the Batcave AI assistant. Ask me anything about Shikhar's education at MNNIT, skills, research, projects (Bling Farms, ChatCom), or ask me to play a song!";
  }

  // Education / College / CPI
  if (q.includes('education') || q.includes('college') || q.includes('mnnit') || q.includes('cpi') || q.includes('cgpa') || q.includes('degree') || q.includes('school') || q.includes('isc')) {
    return "🎓 **Education Details:**\n• **B.Tech in Computer Science & Engineering** at Motilal Nehru National Institute of Technology (MNNIT) Prayagraj (2022-2026) — **CPI: 7.2**\n• **XII (ISC)** at Lucknow Public College (2021) — **87%**";
  }

  // Experience / Research
  if (q.includes('experience') || q.includes('intern') || q.includes('research') || q.includes('trainee') || q.includes('paper') || q.includes('iot')) {
    return "🔬 **Research Experience:**\n**Research Trainee @ MNNIT Prayagraj** (Jan 2026 – July 2026)\n• Analyzed 100+ research papers on lightweight signcryption protocols for IoT devices.\n• Authored a survey paper on IoT signcryption security models, achieving up to 50% efficiency improvements.";
  }

  // Skills / Stack
  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('language') || q.includes('framework') || q.includes('database')) {
    return "🛠️ **Technical Skills:**\n• **Languages:** C++, Python, JavaScript, SQL\n• **Frontend:** React.js, Next.js, Tailwind CSS\n• **Backend & ORM:** Node.js, Express.js, REST APIs, JWT Auth, Prisma ORM, Gemini API\n• **Databases:** PostgreSQL, MongoDB, Supabase\n• **Dev Tools:** GitHub, Docker, Postman, Vercel, CI/CD\n• **Core CS:** Data Structures & Algorithms, OOPs, DBMS, Operating Systems";
  }

  // Projects - Bling Farms
  if (q.includes('bling') || q.includes('farm') || q.includes('razorpay') || q.includes('e-commerce') || q.includes('ecommerce')) {
    return "🛒 **Bling Farms — Full-Stack E-Commerce Platform**\n• Built with Next.js, Supabase, PostgreSQL, Prisma ORM, and Razorpay.\n• Features server-side HMAC signature verification for Razorpay payments.\n• Normalized PostgreSQL schema (10+ models: carts, orders, wishlists, coupons, addresses).\n• Protected admin APIs via JWT authentication & checkout rate limiting.";
  }

  // Projects - ChatCom
  if (q.includes('chatcom') || q.includes('stream') || q.includes('chat') || q.includes('messaging')) {
    return "💬 **ChatCom — Real-Time Chat App**\n• Built using React, Node.js, MongoDB, and Stream SDK.\n• Supports 500+ concurrent users with real-time 1-on-1 and group messaging.\n• Features friend request system and rate limiting handling up to 5,000 requests/session.";
  }

  // Projects general
  if (q.includes('project') || q.includes('work') || q.includes('portfolio') || q.includes('app')) {
    return "⚡ **Key Projects:**\n1. **Bling Farms:** Organic e-commerce platform with Razorpay payments, Prisma ORM & PostgreSQL.\n2. **ChatCom:** Real-time chat application with Stream SDK supporting 500+ concurrent users.\n3. **Udbhav Event Site:** Increased event engagement by 60% for 1,000+ participants.";
  }

  // Achievements
  if (q.includes('achievement') || q.includes('leetcode') || q.includes('codesangam') || q.includes('webster')) {
    return "🏆 **Achievements:**\n• **500+ Algorithmic Problems Solved** across LeetCode and Coding Ninjas.\n• **3rd Place** in Webster – CodeSangam (Web Development Competition at MNNIT).\n• Built official event website for Udbhav at MNNIT (boosted engagement by 60%).";
  }

  // Leadership
  if (q.includes('leader') || q.includes('youth') || q.includes('summit') || q.includes('udbhav')) {
    return "🌟 **Leadership Experience:**\n**Event Coordinator — UDBHAV Youth Summit 2024**\n• Organized Youth Summit attracting 1,000+ attendees.\n• Coordinated with 500+ industry professionals, student teams, and sponsors.";
  }

  // Contact
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach') || q.includes('linkedin') || q.includes('github')) {
    return "📬 **Contact Shikhar Singh Rana:**\n• **Email:** shikharrrrw01@gmail.com\n• **Phone:** +91 8429766615\n• **Location:** Lucknow, Uttar Pradesh\n• **LinkedIn:** linkedin.com/in/shikkharr\n• **GitHub:** github.com/shikkharr";
  }

  return "Shikhar Singh Rana is a Computer Science Engineer at MNNIT Prayagraj ('26) specializing in Full-Stack & Backend Development (React, Next.js, Node.js, PostgreSQL, MongoDB, Docker). Ask me about his education, research, projects, or ask me to play a song!";
}

async function handleMusicRequest(query: string, textOverride?: string) {
  const ytResult = await searchYouTubeVideo(query);
  if (ytResult) {
    return Response.json({
      action: 'play_music',
      query: query,
      videoId: ytResult.videoId,
      title: ytResult.title,
      reply: textOverride || `Streaming audio for "${ytResult.title}" on the Batcave audio system...`,
    });
  }
  return Response.json({
    action: 'play_music',
    query: query,
    reply: `Couldn't find that track — try another song or artist.`,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequestBody = await request.json();
    const { message, history = [] } = body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return Response.json(
        { error: 'Message is required and must be a non-empty string.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      const musicIntent = detectMusicIntent(message);
      if (musicIntent) {
        return await handleMusicRequest(musicIntent.query, musicIntent.reply);
      }
      return Response.json({ action: 'reply', reply: getFallbackReply(message) });
    }

    const contents: ChatMessage[] = [
      ...history,
      { role: 'user', parts: [{ text: message }] },
    ];

    const geminiPayload = {
      system_instruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }],
      },
      contents,
      generationConfig: {
        temperature: 0.5,
        topP: 0.9,
        maxOutputTokens: 1024,
        response_mime_type: 'application/json',
        response_schema: {
          type: 'OBJECT',
          properties: {
            action: { type: 'STRING', enum: ['reply', 'play_music'] },
            query: { type: 'STRING' },
            text: { type: 'STRING' },
          },
          required: ['action', 'text'],
        },
      },
    };

    const primaryModel = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    const modelsToTry = [primaryModel, 'gemini-1.5-flash', 'gemini-1.5-pro'].filter(
      (m, idx, self) => self.indexOf(m) === idx
    );

    for (const modelCandidate of modelsToTry) {
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelCandidate}:generateContent?key=${apiKey}`;

      try {
        const geminiResponse = await fetch(geminiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(geminiPayload),
        });

        if (geminiResponse.ok) {
          const geminiData = await geminiResponse.json();
          const rawText =
            geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            try {
              const parsed = JSON.parse(rawText);
              if (parsed.action === 'play_music' && parsed.query) {
                return await handleMusicRequest(parsed.query, parsed.text);
              }
              return Response.json({
                action: parsed.action || 'reply',
                query: parsed.query || '',
                reply: parsed.text || 'Message processed.',
              });
            } catch {
              return Response.json({ action: 'reply', reply: rawText });
            }
          }
        }
      } catch (err) {
        console.error(`Gemini request exception (${modelCandidate}):`, err);
      }
    }

    // Offline / quota fallback
    const musicIntent = detectMusicIntent(message);
    if (musicIntent) {
      return await handleMusicRequest(musicIntent.query, musicIntent.reply);
    }
    return Response.json({ action: 'reply', reply: getFallbackReply(message) });
  } catch (error) {
    console.error('Chat API error:', error);
    const musicIntent = detectMusicIntent('');
    if (musicIntent) return await handleMusicRequest(musicIntent.query);
    return Response.json({ action: 'reply', reply: getFallbackReply('') });
  }
}
