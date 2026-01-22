'use client';

import { useState, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import PreferencesPanel from '@/components/PreferencesPanel';
import ResultsGrid from '@/components/ResultsGrid';
import { ProductResult, UserPreferences } from '@/lib/types';
import { analyzeWithGrok, generateLocalAnalysis, isPuterAvailable } from '@/lib/puterAI';
import { Search, Bot, Store, Zap } from 'lucide-react';

export default function Home() {
  const [preferences, setPreferences] = useState<UserPreferences>({
    priority: 'best_value',
    requireFreeShipping: false,
    requireReturns: false,
  });
  const [products, setProducts] = useState<ProductResult[]>([]);
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [puterReady, setPuterReady] = useState(false);

  // Check for Puter.js availability after mount
  useEffect(() => {
    const checkPuter = () => {
      if (isPuterAvailable()) {
        setPuterReady(true);
      }
    };

    // Check immediately and after a delay (script may still be loading)
    checkPuter();
    const timer = setTimeout(checkPuter, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setHasSearched(true);

    try {
      // Step 1: Fetch products from server-side API
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, preferences }),
      });

      if (!response.ok) throw new Error('Search failed');

      const data = await response.json();
      setProducts(data.products);

      // Step 2: Use Puter.js Grok for AI analysis (client-side, free!)
      if (isPuterAvailable() && data.products.length > 0) {
        try {
          const grokAnalysis = await analyzeWithGrok(data.products, preferences);
          setAnalysis(grokAnalysis);
        } catch (aiError) {
          console.warn('Grok analysis failed, using fallback:', aiError);
          setAnalysis(generateLocalAnalysis(data.products, preferences.priority));
        }
      } else {
        // Fallback to local analysis
        setAnalysis(generateLocalAnalysis(data.products, preferences.priority));
      }
    } catch (error) {
      console.error('Search error:', error);
      setProducts([]);
      setAnalysis('Failed to search. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header */}
      <header className="pt-16 pb-8 px-4">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-4">
            Smart Price Finder
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            AI-powered price comparison across multiple retailers.
            Find the best deals instantly.
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {/* Preferences */}
        <PreferencesPanel preferences={preferences} onChange={setPreferences} />
      </header>

      {/* Results */}
      {hasSearched && (
        <ResultsGrid
          products={products}
          analysis={analysis}
          isLoading={isLoading}
        />
      )}

      {/* Empty state */}
      {!hasSearched && (
        <div className="text-center py-20 px-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl mb-6 border border-purple-500/20">
            <Search className="w-10 h-10 text-purple-400" />
          </div>
          <h2 className="text-2xl font-semibold text-white mb-3">
            Start Your Search
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Enter a product name above to compare prices across Amazon, eBay, Best Buy, and more.
          </p>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
            <div className="p-6 bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gray-700/30">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-xl flex items-center justify-center mb-4 mx-auto border border-purple-500/20">
                <Bot className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">AI-Powered</h3>
              <p className="text-sm text-gray-400">Smart recommendations based on your preferences</p>
            </div>
            <div className="p-6 bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gray-700/30">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-xl flex items-center justify-center mb-4 mx-auto border border-blue-500/20">
                <Store className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Multi-Source</h3>
              <p className="text-sm text-gray-400">Compare prices from dozens of retailers</p>
            </div>
            <div className="p-6 bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gray-700/30">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-xl flex items-center justify-center mb-4 mx-auto border border-green-500/20">
                <Zap className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Real-Time</h3>
              <p className="text-sm text-gray-400">Always up-to-date pricing information</p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-8 mt-16 border-t border-gray-800/50">
        <div className="text-center text-gray-500 text-sm">
          <p>Built with Next.js • AI powered by Grok via Puter.js • Deploy on Vercel</p>
        </div>
      </footer>
    </main>
  );
}
