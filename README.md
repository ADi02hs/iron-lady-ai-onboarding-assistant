# Iron Lady AI Program Guide & Onboarding Assistant

An AI-powered onboarding assistant that helps women professionals discover and enroll in Iron Lady's empowerment programs.

![Iron Lady AI](https://img.shields.io/badge/Built%20with-Next.js-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![AI Powered](https://img.shields.io/badge/AI-Powered-purple?style=for-the-badge)

## 🌟 What is This?

This is a complete, production-ready web application that serves as an intelligent program guide and onboarding assistant for [Iron Lady](https://www.iamironlady.com) - a platform dedicated to empowering women through leadership, entrepreneurship, and career growth programs.

## 💼 Business Value

### For Iron Lady:
- **Improved Customer Experience**: 24/7 instant support for prospective learners
- **Higher Conversion Rates**: Personalized program recommendations increase enrollment
- **Reduced Support Load**: Automated FAQ handling frees up team resources
- **Better Lead Qualification**: Collects valuable user profile data during onboarding
- **Scalable Onboarding**: Handles unlimited concurrent users without additional staff

### For Users:
- **Personalized Guidance**: AI asks thoughtful questions to understand goals and challenges
- **Smart Recommendations**: Get matched with the perfect program based on your profile
- **Instant Answers**: No waiting for email responses to common questions
- **Empowering Experience**: Supportive, women-focused communication that inspires confidence

## ✨ Features

### Core Functionality
- 🤖 **AI-Powered Chat Interface**: Natural conversation flow with intelligent responses
- 🎯 **Smart Program Matching**: Recommends the best program based on user responses
- 💬 **Onboarding Flow**: Asks 2-3 key questions to understand user needs
- 📚 **FAQ Handling**: Answers common questions about programs, enrollment, and pricing
- 🎨 **Premium Design**: Empowering purple/gold theme with glassmorphism effects
- 📱 **Fully Responsive**: Works beautifully on desktop, tablet, and mobile

### Technical Features
- ⚡ **Next.js 14**: Modern React framework with App Router
- 🔷 **TypeScript**: Full type safety throughout the application
- 🎨 **Custom Design System**: No external UI libraries, pure CSS with design tokens
- 🤖 **AI Integration**: OpenAI API support with intelligent mock fallback
- ♿ **Accessible**: ARIA labels and keyboard navigation support
- 🚀 **Performance**: Optimized with lazy loading and efficient rendering

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or download this repository**
   ```bash
   cd iron-lady-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables (Optional)**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your OpenAI API key:
   ```
   NEXT_PUBLIC_OPENAI_API_KEY=your_api_key_here
   ```
   
   **Note**: The app works perfectly without an API key using intelligent mock responses!

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How to Use

1. **Start a Conversation**: The AI greets you and asks about your goals
2. **Answer Questions**: Respond to 2-3 onboarding questions about your career stage and interests
3. **Get Recommendations**: Receive a personalized program recommendation with full details
4. **Ask Questions**: Continue the conversation to learn more about enrollment, pricing, etc.
5. **Enroll**: Click the "Learn More & Enroll" button to visit the program page

## 📁 Project Structure

```
iron-lady-ai/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with SEO metadata
│   ├── page.tsx             # Main chat interface
│   ├── page.module.css      # Page-specific styles
│   └── globals.css          # Design system and global styles
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Card.tsx
│   └── chat/                # Chat-specific components
│       ├── ChatMessage.tsx
│       ├── ChatInput.tsx
│       ├── ProgramCard.tsx
│       └── QuickReplies.tsx
├── lib/
│   └── ai-service.ts        # AI integration and conversation logic
├── data/
│   ├── programs.ts          # Iron Lady program catalog
│   └── faqs.ts              # FAQ database
├── types/
│   └── index.ts             # TypeScript type definitions
└── public/                  # Static assets
```

## 🎨 Design System

The application features a premium design system with:
- **Color Palette**: Empowering purple gradients with gold accents
- **Typography**: Modern font stack (Inter, Outfit)
- **Effects**: Glassmorphism, smooth animations, hover effects
- **Responsive**: Mobile-first approach with breakpoints
- **Accessibility**: High contrast, ARIA labels, keyboard navigation

## 🤖 AI Integration

### With API Key (OpenAI)
The app uses OpenAI's GPT-3.5-turbo for natural, context-aware responses. Set your API key in `.env.local`:

```env
NEXT_PUBLIC_OPENAI_API_KEY=sk-...
```

### Without API Key (Mock Mode)
The app includes intelligent mock responses that:
- Follow a structured onboarding flow
- Provide relevant program recommendations
- Answer common FAQs
- Maintain empowering, supportive tone

**Both modes provide an excellent user experience!**

## 📊 Programs Included

1. **Leadership Accelerator** - For mid to senior professionals
2. **Entrepreneur Launchpad** - For aspiring and early-stage entrepreneurs
3. **Career Breakthrough Intensive** - For career growth and transitions
4. **Executive Coaching Program** - For C-suite and senior leaders
5. **Women in Tech Leadership** - For women in technical roles

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables (if using OpenAI)
5. Deploy!

### Build for Production

```bash
npm run build
npm start
```

## 🔧 Customization

### Adding New Programs
Edit `data/programs.ts` and add your program to the array.

### Modifying Conversation Flow
Update the logic in `lib/ai-service.ts` to change questions or responses.

### Changing Design Theme
Modify CSS variables in `app/globals.css` to match your brand colors.

### Adding More FAQs
Extend the `faqs` array in `data/faqs.ts`.

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: CSS Modules with custom design system
- **AI**: OpenAI API (optional)
- **Deployment**: Vercel-ready
- **Package Manager**: npm

## 📝 License

This project is created for Iron Lady. All rights reserved.

## 🤝 Contributing

This is a demonstration project. For production use, please contact the Iron Lady team.

## 📧 Support

For questions about Iron Lady programs, visit [www.iamironlady.com](https://www.iamironlady.com)

---

**Built with 💜 for empowering women leaders, entrepreneurs, and professionals**
