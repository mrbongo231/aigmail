/**
 * Server-side Puter.js AI Integration for Vercel/Node.js
 * 
 * Uses Puter's Node.js support (beta) for serverless functions.
 * Requires PUTER_AUTH_TOKEN in environment variables.
 * 
 * @see https://docs.puter.com/supported-platforms/#-strong-node-js-strong-
 */

import { ProductResult, UserPreferences } from './types';

// Dynamic import to avoid issues with client-side bundling
let puterInstance: any = null;

async function getPuter() {
    if (puterInstance) return puterInstance;

    const authToken = process.env.PUTER_AUTH_TOKEN;
    if (!authToken) {
        throw new Error('PUTER_AUTH_TOKEN is required for server-side Puter.js');
    }

    // Use the CJS init for Node.js environment
    const { init } = await import('@heyputer/puter.js/src/init.cjs');
    puterInstance = init(authToken);
    return puterInstance;
}

// Available Grok models via Puter.js
export const GROK_MODELS = {
    GROK_4_1_FAST: 'x-ai/grok-4.1-fast',
    GROK_4_FAST: 'x-ai/grok-4-fast',
    GROK_4: 'x-ai/grok-4',
    GROK_3_MINI_FAST: 'x-ai/grok-3-mini-fast',
    GROK_3_FAST: 'x-ai/grok-3-fast',
    GROK_3: 'x-ai/grok-3',
    GROK_2: 'x-ai/grok-2',
} as const;

const DEFAULT_MODEL = GROK_MODELS.GROK_4_1_FAST;

/**
 * Check if Puter auth token is configured
 */
export function isPuterServerConfigured(): boolean {
    return !!process.env.PUTER_AUTH_TOKEN;
}

/**
 * System prompt for product analysis
 */
const ANALYSIS_PROMPT = `You are a smart shopping assistant AI. Analyze these product search results and provide:

1. **Top Pick** - The best overall choice with clear reasoning
2. **Budget Option** - Best value for money if different from top pick  
3. **Premium Option** - Best quality/features if available

Format your response in markdown with:
- Clear headings and bullet points
- Price comparisons
- Pros/cons for each recommendation
- Any warnings about suspicious deals

Be concise but helpful. Focus on helping the user make a decision.`;

/**
 * Analyze products using Grok via Puter.js (server-side)
 */
export async function analyzeWithGrokServer(
    products: ProductResult[],
    preferences?: UserPreferences,
    model: string = DEFAULT_MODEL
): Promise<string> {
    const puter = await getPuter();

    const userMessage = `
User preferences: ${JSON.stringify(preferences || {})}

Here are ${products.length} product results to analyze:

${products.slice(0, 10).map((p, i) => `
${i + 1}. **${p.title}**
   - Price: $${p.price.toFixed(2)}${p.originalPrice ? ` (was $${p.originalPrice.toFixed(2)})` : ''}
   - Seller: ${p.source}
   - Rating: ${p.rating ? `${p.rating}/5 (${p.reviewCount} reviews)` : 'N/A'}
   - Shipping: ${p.freeShipping ? 'Free' : 'Paid'}${p.deliveryDays ? `, ${p.deliveryDays} days` : ''}
   - Returns: ${p.returnsAccepted ? 'Yes' : 'Unknown'}
   - Condition: ${p.condition || 'New'}
`).join('\n')}

Please analyze and recommend the best options.`;

    try {
        const response = await puter.ai.chat(
            [
                { role: 'system', content: ANALYSIS_PROMPT },
                { role: 'user', content: userMessage }
            ],
            {
                model,
                temperature: 0.7,
                max_tokens: 1000
            }
        );

        return response.message.content;
    } catch (error) {
        console.error('Grok server analysis error:', error);
        throw new Error('Failed to analyze with Grok. Please try again.');
    }
}

/**
 * Simple chat with Grok (server-side)
 */
export async function chatWithGrokServer(
    message: string,
    systemPrompt?: string,
    model: string = DEFAULT_MODEL
): Promise<string> {
    const puter = await getPuter();

    const messages = systemPrompt
        ? [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message }
        ]
        : message;

    const response = await puter.ai.chat(messages, { model });
    return response.message.content;
}

/**
 * Chat with tool calling support (server-side)
 */
export async function chatWithToolsServer(
    messages: Array<{ role: string; content: string }>,
    tools?: Array<{
        type: string;
        function: {
            name: string;
            description: string;
            parameters: object;
        };
    }>,
    model: string = DEFAULT_MODEL
): Promise<{
    content: string;
    tool_calls?: Array<{
        id: string;
        function: {
            name: string;
            arguments: string;
        };
    }>;
}> {
    const puter = await getPuter();

    const response = await puter.ai.chat(messages, {
        model,
        tools,
        temperature: 0.7,
    });

    return {
        content: response.message.content,
        tool_calls: response.message.tool_calls,
    };
}
