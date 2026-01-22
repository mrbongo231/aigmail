import { NextResponse } from 'next/server';
import { searchPrices, sortProducts } from '@/lib/priceApis';
import { generateMockAnalysis } from '@/lib/mockData';

export async function POST(req: Request) {
    try {
        const { query, preferences } = await req.json();

        if (!query || typeof query !== 'string') {
            return NextResponse.json(
                { error: 'Query is required' },
                { status: 400 }
            );
        }

        // Search for products
        const products = await searchPrices(query);

        // Sort based on user preferences
        const priority = preferences?.priority || 'best_value';
        const sortedProducts = sortProducts(products, priority);

        // Filter based on preferences
        let filteredProducts = sortedProducts;

        if (preferences?.maxPrice) {
            filteredProducts = filteredProducts.filter(p => p.price <= preferences.maxPrice);
        }

        if (preferences?.requireFreeShipping) {
            filteredProducts = filteredProducts.filter(p => p.freeShipping);
        }

        if (preferences?.requireReturns) {
            filteredProducts = filteredProducts.filter(p => p.returnsAccepted);
        }

        // Generate analysis (mock for now, can be replaced with real AI)
        const analysis = generateMockAnalysis(filteredProducts, priority);

        return NextResponse.json({
            products: filteredProducts,
            analysis,
            totalResults: filteredProducts.length,
        });
    } catch (error) {
        console.error('Search error:', error);
        return NextResponse.json(
            { error: 'Failed to search for products' },
            { status: 500 }
        );
    }
}
