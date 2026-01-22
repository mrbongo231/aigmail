'use client';

import { UserPreferences } from '@/lib/types';
import { Sparkles, DollarSign, Star, Zap, Truck, RotateCcw } from 'lucide-react';

interface PreferencesPanelProps {
    preferences: UserPreferences;
    onChange: (preferences: UserPreferences) => void;
}

export default function PreferencesPanel({ preferences, onChange }: PreferencesPanelProps) {
    const priorities = [
        { value: 'best_value', label: 'Best Value', icon: Sparkles, description: 'Balance of price & quality' },
        { value: 'cheapest', label: 'Cheapest', icon: DollarSign, description: 'Lowest price first' },
        { value: 'highest_rated', label: 'Top Rated', icon: Star, description: 'Best reviews' },
        { value: 'fastest_shipping', label: 'Fastest', icon: Zap, description: 'Quick delivery' },
    ];

    return (
        <div className="w-full max-w-3xl mx-auto mt-6">
            {/* Priority selector */}
            <div className="flex flex-wrap gap-2 justify-center">
                {priorities.map((p) => {
                    const Icon = p.icon;
                    return (
                        <button
                            key={p.value}
                            onClick={() => onChange({ ...preferences, priority: p.value as UserPreferences['priority'] })}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${preferences.priority === p.value
                                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
                                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700/50'
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            {p.label}
                        </button>
                    );
                })}
            </div>

            {/* Additional filters */}
            <div className="flex flex-wrap gap-3 justify-center mt-4">
                <label className="flex items-center gap-2 px-4 py-2 bg-gray-800/30 rounded-lg cursor-pointer hover:bg-gray-800/50 transition-colors">
                    <input
                        type="checkbox"
                        checked={preferences.requireFreeShipping}
                        onChange={(e) => onChange({ ...preferences, requireFreeShipping: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500 focus:ring-offset-gray-900"
                    />
                    <Truck className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-300">Free Shipping Only</span>
                </label>

                <label className="flex items-center gap-2 px-4 py-2 bg-gray-800/30 rounded-lg cursor-pointer hover:bg-gray-800/50 transition-colors">
                    <input
                        type="checkbox"
                        checked={preferences.requireReturns}
                        onChange={(e) => onChange({ ...preferences, requireReturns: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500 focus:ring-offset-gray-900"
                    />
                    <RotateCcw className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-300">Returns Accepted</span>
                </label>

                <div className="flex items-center gap-2 px-4 py-2 bg-gray-800/30 rounded-lg">
                    <span className="text-sm text-gray-400">Max:</span>
                    <input
                        type="number"
                        value={preferences.maxPrice || ''}
                        onChange={(e) => onChange({
                            ...preferences,
                            maxPrice: e.target.value ? parseFloat(e.target.value) : undefined
                        })}
                        placeholder="No limit"
                        className="w-24 px-2 py-1 bg-gray-700/50 border border-gray-600 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                    />
                </div>
            </div>
        </div>
    );
}
