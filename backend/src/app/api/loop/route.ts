import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/session';
import { supabaseAdmin } from '@/lib/db/client';
import { redis } from '@/lib/redis/client';
import { env } from '@/lib/env';
import { buildLoopSystemPrompt } from '@/lib/loop/prompt';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const runtime = 'edge';

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

export async function POST(req: Request) {
  try {
    const session = await requireAuth();
    const { message, screen, tripId, history } = await req.json();

    let trip = null;
    if (tripId) {
      const { data } = await supabaseAdmin
        .from('trips')
        .select('*, stops(*), expenses(*), checklist_items(*)')
        .eq('id', tripId)
        .single();
      trip = data;
    }

    const redisKey = `loop:history:${session.user.id}:${tripId || 'global'}`;
    const cachedHistory = await redis.get(redisKey) as any[] || [];
    
    // Convert history for Gemini format: 'user' or 'model'
    const formattedHistory = [
      ...cachedHistory,
      ...(history || [])
    ].slice(-10).map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text || m.content }]
    }));

    const systemPrompt = buildLoopSystemPrompt(screen, trip, session.user?.name || 'Traveler');

    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-pro',
      systemInstruction: systemPrompt
    });

    const chat = model.startChat({
      history: formattedHistory,
    });

    const result = await chat.sendMessageStream(message);

    const stream = new ReadableStream({
      async start(controller) {
        let fullResponse = '';
        for await (const chunk of result.stream) {
          const chunkText = chunk.text();
          fullResponse += chunkText;
          controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ text: chunkText })}\n\n`));
        }
        
        // Save history after completion
        const updatedHistory = [
          ...formattedHistory,
          { role: 'user', parts: [{ text: message }] },
          { role: 'model', parts: [{ text: fullResponse }] }
        ];
        await redis.setex(redisKey, 86400, JSON.stringify(updatedHistory));
        
        controller.close();
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'X-Accel-Buffering': 'no',
      },
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
