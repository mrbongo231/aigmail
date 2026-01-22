# 🛒 Smart Price Finder

AI-powered price comparison tool that searches multiple retailers and provides intelligent recommendations based on user preferences.

![Smart Price Finder](https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800)

## ✨ Features

- **🤖 AI-Powered Analysis** - Get smart recommendations explaining WHY each product is top-rated
- **🏪 Multi-Source Search** - Compare prices from Amazon, eBay, Best Buy, Costco, and more
- **⚡ Instant Results** - Real-time price comparison with beautiful UI
- **🎯 Smart Filtering** - Sort by price, ratings, shipping speed, or best value
- **📱 Responsive Design** - Works beautifully on desktop and mobile

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example env file and add your API keys:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# AI API (choose one)
XAI_API_KEY=your_grok_key     # Get from https://console.x.ai
# OR
OPENAI_API_KEY=your_openai_key  # Get from https://platform.openai.com

# Price Data (optional - mock data works without this)
SERP_API_KEY=your_serpapi_key  # Get from https://serpapi.com
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app!

## 🌐 Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/price-tracker)

### Manual Deploy

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `XAI_API_KEY` or `OPENAI_API_KEY`
   - `SERP_API_KEY` (optional)
5. Deploy!

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **AI**: Grok API / OpenAI API
- **Price Data**: SerpAPI (Google Shopping)
- **Deployment**: Vercel

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── search/route.ts    # Price search endpoint
│   │   └── agent/route.ts     # AI agent with tool calling
│   ├── page.tsx               # Main search UI
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Global styles
├── components/
│   ├── SearchBar.tsx          # Search input
│   ├── PreferencesPanel.tsx   # Filters & sorting
│   ├── ProductCard.tsx        # Product display
│   └── ResultsGrid.tsx        # Results layout
└── lib/
    ├── types.ts               # TypeScript interfaces
    ├── priceApis.ts           # API integrations
    └── mockData.ts            # Demo data
```

## 🔧 API Keys

### AI APIs (choose one)

| API | Free Tier | Get Key |
|-----|-----------|---------|
| **Grok** (xAI) | Limited | [console.x.ai](https://console.x.ai) |
| **OpenAI** | $5 credit | [platform.openai.com](https://platform.openai.com) |

### Price Data APIs

| API | Free Tier | Get Key |
|-----|-----------|---------|
| **SerpAPI** | 100/month | [serpapi.com](https://serpapi.com) |

> 💡 **Note**: The app works with mock data if no API keys are provided - perfect for testing!

## 🎯 Roadmap

- [ ] Price history charts
- [ ] Price drop alerts (email/SMS)
- [ ] Browser extension
- [ ] Wishlist tracking
- [ ] More retailers (Walmart, Target, etc.)

## 📄 License

MIT License - feel free to use this for your own projects!

---

Built with ❤️ using Next.js and AI
