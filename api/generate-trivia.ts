/**
 * Vercel Serverless Function (Node.js Runtime)
 * This function runs on the server, not in the browser.
 * It securely calls the Google Gemini API using the API_KEY environment variable.
 * We use a streaming approach to avoid Vercel's 10-second timeout on the Hobby plan.
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

// A robust helper to safely stringify any error object.
function serializeError(data: unknown): string {
  try {
    if (data instanceof Error) {
      const simplifiedError = {
        name: data.name,
        message: data.message,
        stack: data.stack?.substring(0, 2000),
      };
      return JSON.stringify(simplifiedError, null, 2);
    }
    const dataStr = JSON.stringify(data, null, 2);
    return dataStr.substring(0, 2000);
  } catch (e) {
    if (data instanceof Error) {
      return `Could not stringify error: ${data.name} - ${data.message}`;
    }
    return 'Could not stringify the provided data.';
  }
}

const timeout = (ms: number, message: string) => 
  new Promise((_, reject) => 
    setTimeout(() => reject(new Error(message)), ms)
  );


export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY environment variable is not set.");
    return res.status(500).json({ error: 'API key is not configured on the server' });
  }
  
  try {
    const difficultyQuery = req.query.difficulty;
    const categoryQuery = req.query.category;

    const difficulty = Array.isArray(difficultyQuery) ? difficultyQuery[0] : difficultyQuery || 'Medium';
    let category = Array.isArray(categoryQuery) ? categoryQuery[0] : categoryQuery;

    // Sanitize and validate category input to make it more robust.
    if (category) {
      category = category.trim();
      // Limit length to prevent prompt injection / abuse.
      if (category.length > 50) {
        category = category.substring(0, 50);
      }
      // Basic sanitization to remove characters that could break JSON.
      category = category.replace(/[<>{}]/g, ''); 
    }
    
    const ai = new GoogleGenAI({ apiKey });

    const triviaQuestionSchema = {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING, description: "The trivia question text." },
        options: {
          type: Type.OBJECT,
          properties: {
            A: { type: Type.STRING },
            B: { type: Type.STRING },
            C: { type: Type.STRING },
            D: { type: Type.STRING },
          },
          required: ["A", "B", "C", "D"]
        },
        correctAnswer: { type: Type.STRING, description: "Must be 'A', 'B', 'C', or 'D'." }
      },
      required: ["question", "options", "correctAnswer"]
    };
    
    const topicPrompt = category && category.toLowerCase() !== 'random'
      ? `on the topic of "${category}"`
      : 'on any random topic like science, history, pop culture, or geography';

    const robustPrompt = `Create one trivia question ${topicPrompt}. The difficulty should be ${difficulty}. If the requested topic is ambiguous, too broad, or could be unsafe, please choose a related, safe, and interesting sub-topic instead. For example, if the topic is "World War 2", a good sub-topic could be "The Battle of Britain".`;

    const getStreamAndFirstChunk = async () => {
        const stream = await ai.models.generateContentStream({
          model: "gemini-2.5-flash",
          contents: robustPrompt,
          config: {
            systemInstruction: "You are an expert trivia question generator. Your sole purpose is to create a trivia question in the specified JSON format. Do not include any extra text, commentary, or markdown formatting like ```json.",
            responseMimeType: "application/json",
            responseSchema: triviaQuestionSchema,
          },
        });
        const streamIterator = stream[Symbol.asyncIterator]();
        const firstChunk = await streamIterator.next();
        return { firstChunk, streamIterator };
    };

    // Race the entire process of getting the stream and the first chunk against a 9-second timeout.
    // This prevents Vercel platform timeouts if Gemini is slow to initialize or send the first byte.
    const { firstChunk, streamIterator } = await Promise.race([
        getStreamAndFirstChunk(),
        timeout(9000, 'Gemini API took too long to generate a response.')
    ]) as { firstChunk: IteratorResult<GenerateContentResponse>, streamIterator: AsyncIterator<GenerateContentResponse>};


    // If we get here, the timeout didn't happen.
    // We can safely send headers because we have something to write.
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    // Vercel-specific header to prevent buffering and ensure immediate streaming.
    res.setHeader('X-Accel-Buffering', 'no');

    if (firstChunk.done) {
        // Stream ended unexpectedly after 0 chunks.
        res.write('{}'); // Send empty but valid JSON
        res.end();
        return;
    }

    const firstChunkText = firstChunk.value.text;
    if (firstChunkText) {
        res.write(firstChunkText);
    }

    // Stream the rest of the content
    for await (const chunk of { [Symbol.asyncIterator]: () => streamIterator }) {
        const text = chunk.text;
        if (text) {
            res.write(text);
        }
    }
        
    res.end();

  } catch (error) {
    console.error("Detailed error in serverless function:", serializeError(error));
    
    // If headers have been sent, the stream has already started.
    // We can't send a 500 status code, so we just log and end.
    // The client will fail to parse the incomplete JSON and should retry.
    if (res.headersSent) {
      console.error("Error occurred mid-stream. Closing connection.");
      res.end();
      return;
    }

    // If the stream hasn't started, we can send a proper error response.
    const errorMessage = error instanceof Error ? error.message : 'An unexpected server error occurred.';
    res.status(500).json({ error: `Failed to generate trivia: ${errorMessage}` });
  }
}