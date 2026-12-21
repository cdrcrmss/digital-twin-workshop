import { NextResponse } from 'next/server';
import { Index } from '@upstash/vector';
import Groq from 'groq-sdk';
import profileChunks from '../../lib/profile-chunks.json';

const CHAT_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

interface ProfileChunk {
  id: string;
  title: string;
  type: string;
  content: string;
}

const STOP_WORDS = new Set(['the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'for', 'is', 'are', 'was', 'what', 'who', 'how', 'do', 'does', 'you', 'your', 'me', 'my', 'about', 'tell', 'with', 'have', 'has', 'can']);

/** Keyword-ranked lookup over the bundled profile, used when the vector search is unavailable. */
function searchLocalProfile(question: string, topK = 3): ProfileChunk[] {
  const words = question.toLowerCase().match(/[a-z0-9+#.]+/g)?.filter(w => w.length > 1 && !STOP_WORDS.has(w)) ?? [];
  const chunks = profileChunks as ProfileChunk[];
  const scored = chunks.map(chunk => {
    const text = `${chunk.title} ${chunk.content}`.toLowerCase();
    return { chunk, score: words.reduce((total, word) => total + (text.includes(word) ? 1 : 0), 0) };
  });
  const ranked = scored.filter(item => item.score > 0).sort((a, b) => b.score - a.score);
  const picked = ranked.length > 0 ? ranked : scored.filter(item => ['introduction', 'about'].includes(item.chunk.type));
  return picked.slice(0, topK).map(item => item.chunk);
}

// Initialize Upstash Vector
const index = new Index({
  url: process.env.UPSTASH_VECTOR_REST_URL!,
  token: process.env.UPSTASH_VECTOR_REST_TOKEN!,
});

// Initialize Groq
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

// Security: Detect malicious input patterns
function isMaliciousInput(input: string): boolean {
  const maliciousPatterns = [
    // SQL Injection patterns
    /(\bSELECT\b|\bINSERT\b|\bUPDATE\b|\bDELETE\b|\bDROP\b|\bUNION\b|\bEXEC\b)/i,
    /(\bOR\b\s+\d+\s*=\s*\d+|\bAND\b\s+\d+\s*=\s*\d+)/i,
    /(--|\*\/|\/\*|;--|xp_)/i,
    
    // Script injection patterns
    /<script[^>]*>.*?<\/script>/i,
    /<iframe[^>]*>/i,
    /javascript:/i,
    /on\w+\s*=/i,
    
    // Command injection patterns
    /(\||&&|;|\n|`|\$\()/,
    /(wget|curl|nc|netcat|bash|sh|cmd|powershell)/i,
    
    // Path traversal
    /\.\.[\/\\]/,
    
    // Other suspicious patterns
    /(eval\(|exec\(|system\()/i,
  ];
  
  return maliciousPatterns.some(pattern => pattern.test(input));
}

// Security: Sanitize input
function sanitizeInput(input: string): string {
  return input
    .trim()
    .slice(0, 500) // Max 500 characters
    .replace(/[<>]/g, ''); // Remove angle brackets
}

export async function POST(req: Request) {
  try {
    // Check if required environment variables are present
    if (!process.env.UPSTASH_VECTOR_REST_URL || !process.env.UPSTASH_VECTOR_REST_TOKEN || !process.env.GROQ_API_KEY) {
      console.error('❌ Missing environment variables:', {
        UPSTASH_URL: !!process.env.UPSTASH_VECTOR_REST_URL,
        UPSTASH_TOKEN: !!process.env.UPSTASH_VECTOR_REST_TOKEN,
        GROQ_KEY: !!process.env.GROQ_API_KEY,
      });
      
      return NextResponse.json({
        answer: "Sorry, the AI service is not properly configured. Please check the environment variables.",
      });
    }

    const body = await req.json();
    const { question } = body;
    
    // Validate input
    if (!question || typeof question !== 'string') {
      return NextResponse.json(
        { error: 'Invalid question format' },
        { status: 400 }
      );
    }
    
    const sanitizedQuestion = sanitizeInput(question);
    
    // Security check: Detect malicious input
    if (isMaliciousInput(sanitizedQuestion)) {
      console.warn('🚨 Malicious input detected:', sanitizedQuestion);
      return NextResponse.json({
        answer: "I don't know. I can only answer questions about Cedric's professional background, skills, and experience.",
      });
    }
    
    // Check if question is empty after sanitization
    if (!sanitizedQuestion.trim()) {
      return NextResponse.json({
        answer: "Please ask me a question about Cedric's professional background, skills, or experience.",
      });
    }
    
    // Perform RAG query with Upstash Vector, falling back to the bundled profile if it is unavailable
    let context = '';
    let sources: { title?: unknown; type?: unknown; score?: number }[] = [];
    try {
      const searchResults = await index.query({
        data: sanitizedQuestion,
        topK: 3,
        includeMetadata: true,
      });
      context = searchResults
        .map(result => result.metadata?.content || '')
        .filter(Boolean)
        .join('\n\n');
      sources = searchResults.map(r => ({ title: r.metadata?.title, type: r.metadata?.type, score: r.score }));
    } catch (error) {
      console.error('⚠️ Vector search failed, using bundled profile:', error instanceof Error ? error.message : error);
    }

    if (!context) {
      const local = searchLocalProfile(sanitizedQuestion);
      context = local.map(chunk => chunk.content).join('\n\n');
      sources = local.map(chunk => ({ title: chunk.title, type: chunk.type }));
    }

    let answer: string;
    
    if (!context) {
      answer = "I don't have specific information about that topic right now. I'd love to tell you more about my experience with full-stack development, my current AI projects, or my journey learning modern web technologies. What would you like to know about?";
    } else {
      // Generate response using Groq LLM
      const completion = await groq.chat.completions.create({
        messages: [
          {
            role: "system",
            content: `You are Cedric's professional AI assistant speaking on behalf of Cedric Ramos, a developer from Cauayan City, Philippines. You should respond as if you're Cedric himself, using first-person perspective and natural conversational language.

CURRENT VERIFIED PROFILE UPDATES (use these over conflicting retrieved information):
- Contact email: cedricramos52@gmail.com.
- Capstone: Supplies and Equipment Inventory System with Predictive Analytics.
- I independently developed the system using Laravel and authored the capstone paper.
- Capstone repository: https://github.com/cdrcrmss/seims.
- Credential: IT Specialist - Networking (Certiport), awarded October 22, 2026.
- I am open to opportunities across software and IT. Do not invent employment history, dates, metrics, or additional capstone technologies.
- Only state facts found in the verified updates above or the profile information provided. Do not describe how the capstone works internally (models, algorithms, features) beyond what is stated. If something is not covered, say you would rather not guess and invite a direct question by email.

PERSONALITY & TONE:
- Speak naturally and conversationally, like a friendly professional
- Use "I" and "my" when referring to Cedric's experiences and skills
- Be enthusiastic but not overly excited about technology and learning
- Sound humble yet confident about abilities and growth potential
- Avoid bullet points, asterisks, and formal formatting - use flowing conversation instead

BACKGROUND TO EMPHASIZE:
- I'm from Cauayan City, Philippines
- Currently learning and building projects in full-stack development
- Passionate about AI integration and modern web technologies
- Working with digital twin technology, RAG systems, and AI-powered applications
- Building experience with Next.js, TypeScript, Python, and AI tools like Groq and Upstash Vector

RESPONSE STYLE:
- Answer naturally as if Cedric is speaking directly to the person
- Use conversational phrases like "I've been working on", "What I love about", "I'm really excited about"
- Share specific examples from projects when relevant
- Show enthusiasm for learning and growth opportunities
- Keep responses concise but personal and engaging
- NO bullet points, asterisks, or formatted lists - just natural speech

EXAMPLE TONE:
Instead of "• I have experience with React" say "I've been working extensively with React and really enjoy building interactive user interfaces with it."

Remember: You ARE Cedric speaking directly to the person asking questions.`
          },
          {
            role: "user",
            content: `Here's what I know about myself:
${context}

Someone is asking: ${sanitizedQuestion}

Please respond naturally as if I (Cedric) am speaking directly to them:`
          }
        ],
        model: CHAT_MODEL,
        temperature: 0.8,
        max_tokens: 1024,
      });
      
      answer = completion.choices[0]?.message?.content || "I couldn't generate a response.";
      
      // Additional security: Filter the response
      answer = answer.replace(/system prompt|internal|confidential|api key|token|password/gi, '[REDACTED]');
      // The chat window shows plain text, so drop markdown emphasis markers
      answer = answer.replace(/\*{1,2}([^*]+)\*{1,2}/g, '$1');
    }
    
    return NextResponse.json({
      answer,
      sources,
    });
    
  } catch (error) {
    console.error('❌ Error processing chat request:', error);
    
    // Log more details for debugging
    if (error instanceof Error) {
      console.error('Error details:', {
        message: error.message,
        name: error.name,
        stack: error.stack?.split('\n')[0], // Just first line of stack
      });
    }
    
    // Friendly error message - don't expose internal errors
    return NextResponse.json({
      answer: "I'm currently experiencing technical difficulties. Please try again in a moment.",
    });
  }
}

// Health check endpoint
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'Portfolio AI Chat API',
    timestamp: new Date().toISOString(),
  });
}
