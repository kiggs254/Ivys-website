# Ivy Muchibi | Public Health Researcher & Epidemiologist Portfolio

![Public Health Portfolio Banner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

A modern, high-impact professional portfolio for **Ivy Muchibi**, a dedicated Public Health Researcher and Epidemiologist. This application showcases her expertise, research impact, and professional journey through an interactive, AI-enhanced web experience.

## ✨ Key Features

- **🤖 AI-Powered Research Assistant**: Integrated Gemini AI chatbot that can answer questions about Ivy's work and public health expertise.
- **📊 Impact Metrics**: Dynamic visualization of public health impact and key achievements.
- **🛣️ Professional Journey**: Interactive experience timeline detailing career milestones.
- **🛠️ Skills Visualization**: Sophisticated data visualization of core competencies using Recharts.
- **📂 Case Studies & Projects**: Detailed showcase of research projects and publications.
- **📱 Fully Responsive**: Optimized for all devices with a premium dark-themed aesthetic.

## 🛠️ Technology Stack

- **Frontend**: [React 19](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI Integration**: [Google Gemini AI SDK](https://ai.google.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Custom theme)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Inter & Space Grotesk via Google Fonts

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd ivy-muchibi---public-health-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create or edit `.env.local` in the root directory and add your Google Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
   *Note: You can get an API key from [Google AI Studio](https://aistudio.google.com/).*

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to see the result.

## 📁 Project Structure

```text
├── components/          # React components (Hero, Nav, Impact, etc.)
├── services/            # API and utility services (AI integration)
├── constants.ts         # Portfolio data and content constants
├── types.ts            # TypeScript interfaces and types
├── App.tsx             # Main application entry
├── index.tsx           # React DOM rendering
├── index.html          # HTML entry with Tailwind CDN & config
└── package.json        # Project dependencies and scripts
```

## 📦 Deployment

To build the project for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory, ready to be deployed to platforms like Netlify, Vercel, or GitHub Pages.

---

<p align="center">
  Built with ❤️ for Public Health Innovation
</p>
