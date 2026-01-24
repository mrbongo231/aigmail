import { NextResponse } from 'next/server';
import { searchPrices, sortProducts } from '@/lib/priceApis';
import { UserPreferences } from '@/lib/types';
import {
    isPuterServerConfigured,
    chatWithToolsServer,
    chatWithGrokServer,
    GROK_MODELS
} from '@/lib/puterServer';

const SYSTEM_PROMPT = `You are a smart shopping assistant AI agent. Your job is to:
1. Analyze product search results
2. Rank them based on user preferences
3. Explain WHY you recommend each option
4. Be helpful, concise, and actionable

User preferences to consider:
- Price priority (cheapest vs best value)
- Seller reputation (ratings, reviews)
- Shipping speed
- Return policy
- Product condition

Format your response with:
- A clear top recommendation with reasoning
- Alternative options with brief explanations
- Any warnings about deals that seem too good to be true`;

const SEARCH_TOOL = {
    type: 'function',
    function: {
        name: 'search_prices',
        description: 'Search for product prices across multiple retailers',
        parameters: {
            type: 'object',
            properties: {
                query: {
                    type: 'string',
                    description: 'The product to search for'
                }
            },
            required: ['query']
        }
    }
};

// AI Agent endpoint with Puter.js + Grok
export async function POST(req: Request) {
    try {
        const { message, preferences } = await req.json();

        if (!message) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 });
        }

        // Check if Puter is configured for server-side
        if (!isPuterServerConfigured()) {
            return handleLocalProcessing(message, preferences);
        }

        // Step 1: Ask Grok to understand the query and decide on tool use
        const initialResponse = await chatWithToolsServer(
            [
                { role: 'system', content: SYSTEM_PROMPT },
                {
                    role: 'user',
                    content: `User preferences: ${JSON.stringify(preferences || {})}\n\nUser query: "${message}"`
                }
            ],
            [SEARCH_TOOL],
            GROK_MODELS.GROK_4_1_FAST
        );

        // Step 2: If Grok wants to use the search tool, execute it
        if (initialResponse.tool_calls && initialResponse.tool_calls.length > 0) {
            const toolCall = initialResponse.tool_calls[0];
            const args = JSON.parse(toolCall.function.arguments);

            // Execute the price search
            const products = await searchPrices(args.query);
            const priority = preferences?.priority || 'best_value';
            const sortedProducts = sortProducts(products, priority);

            // Step 3: Send results back to Grok for analysis
            const analysisResponse = await chatWithToolsServer(
                [
                    { role: 'system', content: SYSTEM_PROMPT },
                    {
                        role: 'user',
                        content: `User preferences: ${JSON.stringify(preferences || {})}\n\nUser query: "${message}"`
                    },
                    {
                        role: 'assistant',
                        content: initialResponse.content || ''
                    },
                    {
                        role: 'tool',
                        content: JSON.stringify(sortedProducts.slice(0, 10))
                    }
                ],
                undefined,
                GROK_MODELS.GROK_4_1_FAST
            );

            return NextResponse.json({
                products: sortedProducts,
                analysis: analysisResponse.content,
                totalResults: sortedProducts.length,
            });
        }

        // If Grok didn't use tools, return direct response
        return NextResponse.json({
            products: [],
            analysis: initialResponse.content,
            totalResults: 0,
        });

    } catch (error) {
        console.error('Agent error:', error);
        return NextResponse.json(
            { error: 'Agent processing failed' },
            { status: 500 }
        );
    }
}

// Fallback local processing when no AI API is available
async function handleLocalProcessing(query: string, preferences?: UserPreferences) {
    const products = await searchPrices(query);
    const priority = preferences?.priority || 'best_value';
    const sortedProducts = sortProducts(products, priority);

    // Generate simple analysis without AI
    const top = sortedProducts[0];
    let analysis = '';

    if (top) {
        const savings = top.originalPrice ? (top.originalPrice - top.price).toFixed(2) : null;
        analysis = `## 🏆 Top Pick: ${top.title}

**$${top.price.toFixed(2)}** from ${top.source}

${top.rating ? `⭐ ${top.rating}/5 from ${top.reviewCount?.toLocaleString()} reviews` : ''}
${savings ? `💰 Save $${savings} from original price` : ''}
${top.freeShipping ? '🚚 Free shipping' : ''}
${top.returnsAccepted ? '↩️ Returns accepted' : ''}

### Why this is the ${priority === 'cheapest' ? 'cheapest' : priority === 'highest_rated' ? 'highest rated' : priority === 'fastest_shipping' ? 'fastest to arrive' : 'best value'}:
${priority === 'cheapest' ? 'Lowest price available across all retailers.' : ''}
${priority === 'highest_rated' ? 'Best customer ratings and reviews.' : ''}
${priority === 'fastest_shipping' ? `Arrives in just ${top.deliveryDays || 'a few'} days.` : ''}
${priority === 'best_value' ? 'Great balance of price, quality, and seller reliability.' : ''}

---
*Found ${sortedProducts.length} results • Add API keys for AI-powered analysis*`;
    } else {
        analysis = 'No products found. Try a different search term.';
    }

    return NextResponse.json({
        products: sortedProducts,
        analysis,
        totalResults: sortedProducts.length,
    });
}
