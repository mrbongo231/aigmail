import { ProductResult } from './types';
import { searchMockProducts } from './mockData';

// Main search function - uses real APIs if keys available, otherwise mock data
export async function searchPrices(query: string): Promise<ProductResult[]> {
    const useMock = !process.env.SERP_API_KEY;

    if (useMock) {
        // Simulate network delay for realistic UX
        await new Promise(resolve => setTimeout(resolve, 800));
        return searchMockProducts(query);
    }

    // Real API integration
    const results = await Promise.allSettled([
        searchGoogleShopping(query),
        // Add more sources here
    ]);

    return results
        .filter((r): r is PromiseFulfilledResult<ProductResult[]> => r.status === 'fulfilled')
        .flatMap(r => r.value);
}

// Google Shopping via SerpAPI
async function searchGoogleShopping(query: string): Promise<ProductResult[]> {
    const apiKey = process.env.SERP_API_KEY;
    if (!apiKey) return [];

    try {
        const params = new URLSearchParams({
            engine: 'google_shopping',
            q: query,
            api_key: apiKey,
            hl: 'en',
            gl: 'us',
        });

        const response = await fetch(`https://serpapi.com/search?${params}`);
        if (!response.ok) throw new Error('SerpAPI request failed');

        const data = await response.json();

        return (data.shopping_results || []).map((item: Record<string, unknown>, index: number) => {
            // Try to get direct seller link from various sources
            let directLink = '#';

            // Check if there's a sellers array with direct links
            const sellers = item.sellers as Array<{ link?: string }> | undefined;
            if (sellers && sellers.length > 0 && sellers[0].link) {
                directLink = sellers[0].link;
            }
            // Check for direct_link field
            else if (item.direct_link) {
                directLink = item.direct_link as string;
            }
            // Check for seller_link field  
            else if (item.seller_link) {
                directLink = item.seller_link as string;
            }
            // Extract URL from Google redirect if possible
            else if (item.product_link) {
                const productLink = item.product_link as string;
                // Try to extract actual URL from Google redirect
                const urlMatch = productLink.match(/url=([^&]+)/);
                if (urlMatch) {
                    directLink = decodeURIComponent(urlMatch[1]);
                } else {
                    directLink = productLink;
                }
            }
            // Fallback to link
            else if (item.link) {
                directLink = item.link as string;
            }

            return {
                id: `serp-${index}`,
                title: item.title as string,
                price: parseFloat(String(item.price || item.extracted_price || '0').replace(/[^0-9.]/g, '')),
                originalPrice: item.old_price ? parseFloat(String(item.old_price).replace(/[^0-9.]/g, '')) : undefined,
                currency: 'USD',
                source: item.source as string || 'Google Shopping',
                sourceIcon: getSourceIcon(item.source as string),
                link: directLink,
                image: item.thumbnail as string,
                rating: item.rating as number,
                reviewCount: item.reviews as number,
                shipping: item.delivery as string,
                freeShipping: String(item.delivery || '').toLowerCase().includes('free'),
                returnsAccepted: true,
                condition: 'new' as const,
                inStock: true,
            };
        });
    } catch (error) {
        console.error('Google Shopping search error:', error);
        return [];
    }
}

// Get icon for known retailers
function getSourceIcon(source: string): string {
    const sourceMap: Record<string, string> = {
        'Amazon': '📦',
        'eBay': '🛒',
        'Walmart': '🏪',
        'Best Buy': '💻',
        'Target': '🎯',
        'Newegg': '🖥️',
        'B&H Photo': '📷',
        'Costco': '🏬',
        'Apple': '🍎',
        'Poshmark': '👗',
    };

    for (const [key, icon] of Object.entries(sourceMap)) {
        if (source?.toLowerCase().includes(key.toLowerCase())) {
            return icon;
        }
    }
    return '🔍';
}

// Sort products based on user preference
export function sortProducts(products: ProductResult[], priority: string): ProductResult[] {
    return [...products].sort((a, b) => {
        switch (priority) {
            case 'cheapest':
                return a.price - b.price;
            case 'highest_rated':
                return (b.rating || 0) - (a.rating || 0);
            case 'fastest_shipping':
                return (a.deliveryDays || 99) - (b.deliveryDays || 99);
            case 'best_value':
            default:
                // Value score: rating/price ratio weighted by review count
                const aScore = ((a.rating || 4) * Math.log10((a.reviewCount || 1) + 1)) / a.price;
                const bScore = ((b.rating || 4) * Math.log10((b.reviewCount || 1) + 1)) / b.price;
                return bScore - aScore;
        }
    });
}
