'use client';

import { ProductResult } from '@/lib/types';
import ProductCard from './ProductCard';
import { Bot, Loader2, SearchX } from 'lucide-react';

interface ResultsGridProps {
    products: ProductResult[];
    analysis?: string;
    isLoading: boolean;
}

export default function ResultsGrid({ products, analysis, isLoading }: ResultsGridProps) {
    if (isLoading) {
        return <LoadingSkeleton />;
    }

    if (products.length === 0) {
        return (
            <div className="w-full max-w-7xl mx-auto mt-10 px-4">
                <div className="text-center py-20">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-800/50 rounded-2xl mb-6 border border-gray-700/50">
                        <SearchX className="w-10 h-10 text-gray-500" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white mb-3">
                        No Results Found
                    </h2>
                    <p className="text-gray-400 max-w-md mx-auto">
                        We couldn&apos;t find any products matching your criteria. Try adjusting your filters or search for something else.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-7xl mx-auto mt-10 px-4">
            {/* AI Analysis Panel */}
            {analysis && (
                <div className="mb-8 p-6 bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                            <Bot className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-white font-semibold">AI Analysis</span>
                    </div>
                    <div
                        className="prose prose-invert prose-sm max-w-none
              prose-headings:text-white prose-headings:font-semibold
              prose-p:text-gray-300 prose-strong:text-white
              prose-ul:text-gray-300 prose-li:text-gray-300"
                        dangerouslySetInnerHTML={{ __html: formatMarkdown(analysis) }}
                    />
                </div>
            )}

            {/* Results count */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">
                    Found {products.length} results
                </h2>
                <span className="text-sm text-gray-400">
                    Prices updated just now
                </span>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product, index) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        rank={index + 1}
                        isTopPick={index === 0}
                    />
                ))}
            </div>
        </div>
    );
}

function LoadingSkeleton() {
    return (
        <div className="w-full max-w-7xl mx-auto mt-10 px-4">
            {/* Analysis skeleton */}
            <div className="mb-8 p-6 bg-gray-900/50 rounded-2xl border border-gray-700/50">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                        <Loader2 className="w-5 h-5 text-white animate-spin" />
                    </div>
                    <span className="text-white font-semibold">AI Analyzing...</span>
                </div>
                <div className="space-y-3 animate-pulse">
                    <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-700 rounded w-5/6"></div>
                </div>
            </div>

            {/* Grid skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="bg-gray-900/50 rounded-2xl border border-gray-700/50 p-4 animate-pulse">
                        <div className="aspect-square bg-gray-700 rounded-xl mb-4"></div>
                        <div className="h-4 bg-gray-700 rounded w-1/3 mb-2"></div>
                        <div className="h-5 bg-gray-700 rounded w-full mb-2"></div>
                        <div className="h-5 bg-gray-700 rounded w-2/3 mb-3"></div>
                        <div className="h-6 bg-gray-700 rounded w-1/3"></div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Simple markdown to HTML converter
function formatMarkdown(text: string): string {
    return text
        .replace(/^## (.*$)/gim, '<h2 class="text-lg font-semibold mt-4 mb-2">$1</h2>')
        .replace(/^### (.*$)/gim, '<h3 class="text-base font-medium mt-3 mb-1">$1</h3>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/^- (.*$)/gim, '<li>$1</li>')
        .replace(/(<li>[\s\S]*<\/li>)/, '<ul class="list-disc pl-5 my-2">$1</ul>')
        .replace(/\n/g, '<br/>');
}
