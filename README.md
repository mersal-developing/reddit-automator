# Reddit Growth SaaS

A modern Reddit growth tool built with Next.js 14, TypeScript, and Tailwind CSS. Scale your Reddit presence with AI-powered content creation, lead generation, and analytics.

## Features

- 🎯 **AI Content Generation** - Create engaging Reddit posts with AI
- 📊 **Advanced Analytics** - Track performance and ROI
- 🎨 **Content Templates** - Hundreds of proven templates
- 🔍 **Lead Generation** - Convert Reddit users to qualified leads
- 🏘️ **Community Management** - Monitor multiple subreddits
- ⚡ **Automation Tools** - Scale your Reddit marketing efforts

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Shadcn/ui
- **Database:** PostgreSQL with Drizzle ORM
- **Authentication:** NextAuth.js
- **Charts:** Recharts
- **State Management:** Zustand
- **Data Fetching:** TanStack Query

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Reddit API credentials (optional)
- OpenAI API key (for AI features)

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd reddit-growth-tool
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.local.example .env.local
# Edit .env.local with your configuration
```

4. Set up the database
```bash
npm run db:push
```

5. Start the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
src/
├── app/                 # Next.js app router pages
│   ├── dashboard/      # Dashboard pages
│   ├── templates/      # Template management
│   ├── analytics/      # Analytics dashboard
│   └── api/           # API routes
├── components/         # React components
│   ├── ui/            # Shadcn/ui components
│   ├── layout/        # Layout components
│   ├── dashboard/     # Dashboard components
│   ├── templates/     # Template components
│   ├── analytics/     # Analytics components
│   └── landing/       # Landing page components
├── lib/               # Utility functions
├── hooks/             # Custom React hooks
├── types/             # TypeScript type definitions
└── utils/             # Helper utilities
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks
- `npm run db:push` - Push database schema
- `npm run db:generate` - Generate database migrations

## Environment Variables

See `.env.local` for all required environment variables.

## Deployment

The app can be deployed on Vercel, Railway, or any platform that supports Next.js.

1. Set up your database
2. Configure environment variables
3. Deploy the application

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.