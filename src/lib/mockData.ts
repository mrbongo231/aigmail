import { ProductResult } from './types';

// Realistic mock product data for testing without API keys
export const mockProducts: Record<string, ProductResult[]> = {
    'airpods': [
        {
            id: '1',
            title: 'Apple AirPods Pro (2nd Generation) with MagSafe Case (USB-C)',
            price: 189.99,
            originalPrice: 249.00,
            currency: 'USD',
            source: 'Amazon',
            sourceIcon: '',
            link: 'https://amazon.com',
            image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&h=300&fit=crop',
            rating: 4.7,
            reviewCount: 156789,
            shipping: 'Free Prime Delivery',
            freeShipping: true,
            deliveryDays: 1,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
        {
            id: '2',
            title: 'Apple AirPods Pro 2 - Active Noise Cancellation',
            price: 194.99,
            originalPrice: 249.00,
            currency: 'USD',
            source: 'Costco',
            sourceIcon: '',
            link: 'https://costco.com',
            image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&h=300&fit=crop',
            rating: 4.8,
            reviewCount: 8923,
            shipping: 'Free Shipping',
            freeShipping: true,
            deliveryDays: 3,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
        {
            id: '3',
            title: 'Apple AirPods Pro (2nd Gen) - Authorized Reseller',
            price: 199.99,
            originalPrice: 249.00,
            currency: 'USD',
            source: 'Best Buy',
            sourceIcon: '',
            link: 'https://bestbuy.com',
            image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&h=300&fit=crop',
            rating: 4.6,
            reviewCount: 45678,
            shipping: 'Free Shipping or Pickup',
            freeShipping: true,
            deliveryDays: 2,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
        {
            id: '4',
            title: 'AirPods Pro 2nd Generation - Open Box',
            price: 159.99,
            currency: 'USD',
            source: 'eBay',
            sourceIcon: '',
            link: 'https://ebay.com',
            image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&h=300&fit=crop',
            rating: 4.3,
            reviewCount: 234,
            shipping: '$5.99 Shipping',
            freeShipping: false,
            deliveryDays: 5,
            returnsAccepted: true,
            condition: 'refurbished',
            inStock: true,
        },
        {
            id: '5',
            title: 'Apple AirPods Pro Gen 2 with AppleCare+',
            price: 229.00,
            currency: 'USD',
            source: 'Apple Store',
            sourceIcon: '',
            link: 'https://apple.com',
            image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&h=300&fit=crop',
            rating: 4.9,
            reviewCount: 89234,
            shipping: 'Free Delivery',
            freeShipping: true,
            deliveryDays: 2,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
    ],
    'keyboard': [
        {
            id: '10',
            title: 'Logitech MX Keys S Wireless Keyboard',
            price: 99.99,
            originalPrice: 119.99,
            currency: 'USD',
            source: 'Amazon',
            sourceIcon: '',
            link: 'https://amazon.com',
            image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop',
            rating: 4.6,
            reviewCount: 23456,
            shipping: 'Free Prime Delivery',
            freeShipping: true,
            deliveryDays: 1,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
        {
            id: '11',
            title: 'Keychron K2 Wireless Mechanical Keyboard',
            price: 89.00,
            currency: 'USD',
            source: 'Keychron',
            sourceIcon: '',
            link: 'https://keychron.com',
            image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop',
            rating: 4.5,
            reviewCount: 5678,
            shipping: 'Free Shipping',
            freeShipping: true,
            deliveryDays: 5,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
        {
            id: '12',
            title: 'Apple Magic Keyboard with Touch ID',
            price: 179.00,
            currency: 'USD',
            source: 'Apple Store',
            sourceIcon: '',
            link: 'https://apple.com',
            image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop',
            rating: 4.7,
            reviewCount: 12345,
            shipping: 'Free Delivery',
            freeShipping: true,
            deliveryDays: 2,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
    ],
    'monitor': [
        {
            id: '20',
            title: 'LG UltraGear 27" QHD Gaming Monitor 165Hz',
            price: 249.99,
            originalPrice: 349.99,
            currency: 'USD',
            source: 'Amazon',
            sourceIcon: '',
            link: 'https://amazon.com',
            image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=300&fit=crop',
            rating: 4.5,
            reviewCount: 8765,
            shipping: 'Free Prime Delivery',
            freeShipping: true,
            deliveryDays: 2,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
        {
            id: '21',
            title: 'Samsung Odyssey G5 27" Curved Gaming Monitor',
            price: 229.99,
            originalPrice: 299.99,
            currency: 'USD',
            source: 'Best Buy',
            sourceIcon: '',
            link: 'https://bestbuy.com',
            image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=300&fit=crop',
            rating: 4.4,
            reviewCount: 4532,
            shipping: 'Free Shipping',
            freeShipping: true,
            deliveryDays: 3,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
        {
            id: '22',
            title: 'Dell S2722DGM 27" Curved QHD Monitor',
            price: 219.99,
            originalPrice: 279.99,
            currency: 'USD',
            source: 'Dell',
            sourceIcon: '',
            link: 'https://dell.com',
            image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=300&fit=crop',
            rating: 4.6,
            reviewCount: 6789,
            shipping: 'Free Shipping',
            freeShipping: true,
            deliveryDays: 4,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
    ],
    'headphones': [
        {
            id: '30',
            title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
            price: 328.00,
            originalPrice: 399.99,
            currency: 'USD',
            source: 'Amazon',
            sourceIcon: '',
            link: 'https://amazon.com',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
            rating: 4.7,
            reviewCount: 45678,
            shipping: 'Free Prime Delivery',
            freeShipping: true,
            deliveryDays: 1,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
        {
            id: '31',
            title: 'Bose QuietComfort Ultra Headphones',
            price: 379.00,
            originalPrice: 429.00,
            currency: 'USD',
            source: 'Bose',
            sourceIcon: '',
            link: 'https://bose.com',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
            rating: 4.6,
            reviewCount: 12345,
            shipping: 'Free Shipping',
            freeShipping: true,
            deliveryDays: 3,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
        {
            id: '32',
            title: 'Apple AirPods Max - Space Gray',
            price: 449.00,
            originalPrice: 549.00,
            currency: 'USD',
            source: 'Apple Store',
            sourceIcon: '',
            link: 'https://apple.com',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
            rating: 4.5,
            reviewCount: 23456,
            shipping: 'Free Delivery',
            freeShipping: true,
            deliveryDays: 2,
            returnsAccepted: true,
            condition: 'new',
            inStock: true,
        },
    ],
};

// Function to search mock products
export function searchMockProducts(query: string): ProductResult[] {
    const normalizedQuery = query.toLowerCase();

    // Check for exact category matches
    for (const [category, products] of Object.entries(mockProducts)) {
        if (normalizedQuery.includes(category)) {
            return products;
        }
    }

    // Return airpods as default demo data
    return mockProducts['airpods'];
}

// Generate AI-style analysis for mock data
export function generateMockAnalysis(products: ProductResult[], priority: string): string {
    const sorted = [...products].sort((a, b) => {
        switch (priority) {
            case 'cheapest':
                return a.price - b.price;
            case 'highest_rated':
                return (b.rating || 0) - (a.rating || 0);
            case 'fastest_shipping':
                return (a.deliveryDays || 99) - (b.deliveryDays || 99);
            default: // best_value
                const aValue = (a.rating || 4) / a.price * 100;
                const bValue = (b.rating || 4) / b.price * 100;
                return bValue - aValue;
        }
    });

    const top = sorted[0];
    const savings = top.originalPrice ? top.originalPrice - top.price : 0;

    return `## Top Recommendation: ${top.source}

**${top.title}** at **$${top.price.toFixed(2)}**

### Why I recommend this:
${priority === 'cheapest' ? `- **Lowest price** available at $${top.price.toFixed(2)}` : ''}
${priority === 'highest_rated' ? `- **Highest rated** with ${top.rating}/5 stars from ${top.reviewCount?.toLocaleString()} reviews` : ''}
${priority === 'fastest_shipping' ? `- **Fastest delivery** - arrives in ${top.deliveryDays} day(s)` : ''}
${priority === 'best_value' ? `- **Best value** - great balance of price, quality, and service` : ''}
${savings > 0 ? `- **Save $${savings.toFixed(2)}** from original price` : ''}
${top.freeShipping ? '- **Free shipping** included' : ''}
${top.returnsAccepted ? '- **Easy returns** accepted' : ''}

### Other options to consider:
${sorted.slice(1, 3).map((p, i) => `${i + 2}. **${p.source}** - $${p.price.toFixed(2)} ${p.rating ? `(${p.rating}/5)` : ''}`).join('\n')}

---
*Prices compared across ${products.length} retailers • Updated just now*`;
}
