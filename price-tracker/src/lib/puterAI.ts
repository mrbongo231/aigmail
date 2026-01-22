/**
 * Puter.js AI Integration for Free Grok API Access
 * 
 * Uses the Puter "User-Pays" model - users authenticate with Puter
 * and cover their own AI costs (generous free tier available).
 * 
 * @see https://developer.puter.com/tutorials/free-unlimited-grok-api/
 */

import { ProductResult, UserPreferences } from './types';

// TypeScript declarations for Puter.js global
declare global {
    interface Window {
        puter?: {
            ai: {
                chat: (
                    messages: string | Array<{ role: string; content: string }>,
                    options?: {
                        model?: string;
                        stream?: boolean;
                        temperature?: number;
                        max_tokens?: number;
                        tools?: Array<{
                            type: string;
                            function: {
                                name: string;
                                description: string;
                                parameters: object;
                            };
                        }>;
                    }
                ) => Promise<{
                    message: {
                        content: string;
                        tool_calls?: Array<{
                            id: string;
                            function: {
                                name: string;
                                arguments: string;
                            };
                        }>;
                    };
                }>;
            };
            print: (content: string) => void;
        };
    }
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
 * Check if Puter.js is available
 */
export function isPuterAvailable(): boolean {
    return typeof window !== 'undefined' && !!window.puter?.ai;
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
 * Analyze products using Grok via Puter.js
 */
export async function analyzeWithGrok(
    products: ProductResult[],
    preferences?: UserPreferences,
    model: string = DEFAULT_MODEL
): Promise<string> {
    if (!isPuterAvailable()) {
        throw new Error('Puter.js is not available. Please ensure the script is loaded.');
    }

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
        const response = await window.puter!.ai.chat(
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
        console.error('Grok analysis error:', error);
        throw new Error('Failed to analyze with Grok. Please try again.');
    }
}

/**
 * Simple chat with Grok (for general queries)
 */
export async function chatWithGrok(
    message: string,
    model: string = DEFAULT_MODEL
): Promise<string> {
    if (!isPuterAvailable()) {
        throw new Error('Puter.js is not available.');
    }

    const response = await window.puter!.ai.chat(message, { model });
    return response.message.content;
}

/**
 * Generate local analysis fallback (when Puter is unavailable)
 */
export function generateLocalAnalysis(
    products: ProductResult[],
    priority: string = 'best_value'
): string {
    const top = products[0];

    if (!top) {
        return 'No products found. Try a different search term.';
    }

    const savings = top.originalPrice ? (top.originalPrice - top.price).toFixed(2) : null;

    return `## Top Pick: ${top.title}

**$${top.price.toFixed(2)}** from ${top.source}

${top.rating ? `**${top.rating}/5** from ${top.reviewCount?.toLocaleString()} reviews` : ''}
${savings ? `**Save $${savings}** from original price` : ''}
${top.freeShipping ? '**Free shipping** included' : ''}
${top.returnsAccepted ? '**Returns accepted**' : ''}

### Why this is the ${priority === 'cheapest' ? 'cheapest' : priority === 'highest_rated' ? 'highest rated' : priority === 'fastest_shipping' ? 'fastest to arrive' : 'best value'}:
${priority === 'cheapest' ? 'Lowest price available across all retailers.' : ''}
${priority === 'highest_rated' ? 'Best customer ratings and reviews.' : ''}
${priority === 'fastest_shipping' ? `Arrives in just ${top.deliveryDays || 'a few'} days.` : ''}
${priority === 'best_value' ? 'Great balance of price, quality, and seller reliability.' : ''}

---
*Found ${products.length} results • Enable Puter.js for AI-powered analysis*`;
}
