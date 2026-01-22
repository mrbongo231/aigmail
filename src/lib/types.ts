// User preferences for sorting and filtering
export interface UserPreferences {
  priority: 'cheapest' | 'best_value' | 'fastest_shipping' | 'highest_rated';
  maxPrice?: number;
  requireFreeShipping: boolean;
  requireReturns: boolean;
}

// Product result from price APIs
export interface ProductResult {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  currency: string;
  source: string;
  sourceIcon?: string;
  link: string;
  image: string;
  rating?: number;
  reviewCount?: number;
  shipping?: string;
  freeShipping: boolean;
  deliveryDays?: number;
  returnsAccepted: boolean;
  condition: 'new' | 'refurbished' | 'used';
  inStock: boolean;
}

// AI Agent response
export interface AgentResponse {
  recommendations: ProductResult[];
  analysis: string;
  topPick?: ProductResult;
  savingsInfo?: string;
}

// Search state
export interface SearchState {
  query: string;
  isLoading: boolean;
  results: ProductResult[];
  agentAnalysis?: string;
  error?: string;
}
