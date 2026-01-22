'use client';

import { ProductResult } from '@/lib/types';
import Image from 'next/image';
import { Trophy, Truck, Zap, RotateCcw, Star, ExternalLink } from 'lucide-react';

interface ProductCardProps {
    product: ProductResult;
    rank?: number;
    isTopPick?: boolean;
}

// Retailer logo URLs (using favicon service as fallback)
const getRetailerLogo = (source: string): string | null => {
    const logos: Record<string, string> = {
        'amazon': 'https://www.google.com/s2/favicons?domain=amazon.com&sz=64',
        'ebay': 'https://www.google.com/s2/favicons?domain=ebay.com&sz=64',
        'walmart': 'https://www.google.com/s2/favicons?domain=walmart.com&sz=64',
        'best buy': 'https://www.google.com/s2/favicons?domain=bestbuy.com&sz=64',
        'target': 'https://www.google.com/s2/favicons?domain=target.com&sz=64',
        'newegg': 'https://www.google.com/s2/favicons?domain=newegg.com&sz=64',
        'b&h': 'https://www.google.com/s2/favicons?domain=bhphoto.com&sz=64',
        'costco': 'https://www.google.com/s2/favicons?domain=costco.com&sz=64',
        'apple': 'https://www.google.com/s2/favicons?domain=apple.com&sz=64',
        'poshmark': 'https://www.google.com/s2/favicons?domain=poshmark.com&sz=64',
        'etsy': 'https://www.google.com/s2/favicons?domain=etsy.com&sz=64',
        'home depot': 'https://www.google.com/s2/favicons?domain=homedepot.com&sz=64',
        'lowes': 'https://www.google.com/s2/favicons?domain=lowes.com&sz=64',
    };

    const sourceLower = source?.toLowerCase() || '';
    for (const [key, url] of Object.entries(logos)) {
        if (sourceLower.includes(key)) {
            return url;
        }
    }
    return null;
};

export default function ProductCard({ product, rank, isTopPick }: ProductCardProps) {
    const savings = product.originalPrice
        ? ((product.originalPrice - product.price) / product.originalPrice * 100).toFixed(0)
        : null;

    const retailerLogo = getRetailerLogo(product.source);

    return (
        <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative block bg-gray-900/50 backdrop-blur-sm rounded-2xl border transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${isTopPick
                ? 'border-purple-500/50 shadow-lg shadow-purple-500/10'
                : 'border-gray-700/50 hover:border-gray-600/50'
                }`}
        >
            {/* Top Pick Badge */}
            {isTopPick && (
                <div className="absolute -top-3 left-4 flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-bold rounded-full shadow-lg">
                    <Trophy className="w-3 h-3" />
                    TOP PICK
                </div>
            )}

            {/* Rank Badge */}
            {rank && !isTopPick && (
                <div className="absolute -top-2 -left-2 w-8 h-8 bg-gray-800 border border-gray-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg">
                    {rank}
                </div>
            )}

            {/* Savings Badge */}
            {savings && parseInt(savings) > 0 && (
                <div className="absolute top-4 right-4 px-2 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-lg border border-green-500/30">
                    -{savings}%
                </div>
            )}

            <div className="p-4">
                {/* Product Image */}
                <div className="relative w-full aspect-square mb-4 rounded-xl overflow-hidden bg-gray-800">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {/* External link indicator */}
                    <div className="absolute bottom-2 right-2 p-2 bg-black/50 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="w-4 h-4 text-white" />
                    </div>
                </div>

                {/* Source */}
                <div className="flex items-center gap-2 mb-2">
                    {retailerLogo ? (
                        <Image
                            src={retailerLogo}
                            alt={product.source}
                            width={20}
                            height={20}
                            className="rounded"
                        />
                    ) : (
                        <div className="w-5 h-5 bg-gray-700 rounded flex items-center justify-center">
                            <span className="text-xs text-gray-400">{product.source?.charAt(0)}</span>
                        </div>
                    )}
                    <span className="text-sm text-gray-400">{product.source}</span>
                    {product.condition !== 'new' && (
                        <span className="px-2 py-0.5 text-xs bg-yellow-500/20 text-yellow-400 rounded-full">
                            {product.condition}
                        </span>
                    )}
                </div>

                {/* Title */}
                <h3 className="text-white font-medium line-clamp-2 mb-3 group-hover:text-purple-300 transition-colors">
                    {product.title}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-bold text-white">
                        ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                            ${product.originalPrice.toFixed(2)}
                        </span>
                    )}
                </div>

                {/* Rating */}
                {product.rating && (
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < Math.floor(product.rating!) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
                                        }`}
                                />
                            ))}
                        </div>
                        <span className="text-sm text-gray-400">
                            {product.rating} ({product.reviewCount?.toLocaleString()})
                        </span>
                    </div>
                )}

                {/* Shipping & Returns */}
                <div className="flex flex-wrap gap-2">
                    {product.freeShipping && (
                        <span className="flex items-center gap-1 px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-lg">
                            <Truck className="w-3 h-3" />
                            Free Shipping
                        </span>
                    )}
                    {product.deliveryDays && product.deliveryDays <= 2 && (
                        <span className="flex items-center gap-1 px-2 py-1 text-xs bg-green-500/20 text-green-400 rounded-lg">
                            <Zap className="w-3 h-3" />
                            Fast Delivery
                        </span>
                    )}
                    {product.returnsAccepted && (
                        <span className="flex items-center gap-1 px-2 py-1 text-xs bg-gray-500/20 text-gray-400 rounded-lg">
                            <RotateCcw className="w-3 h-3" />
                            Returns
                        </span>
                    )}
                </div>
            </div>
        </a>
    );
}
