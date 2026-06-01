# 🦴 Jawbone E-Commerce Platform

A modern, high-performance e-commerce platform built with React, TypeScript, and Tailwind CSS.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development](#development)
- [Building](#building)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- ⚡ Lightning-fast performance with Vite
- 🎨 Beautiful UI with Tailwind CSS
- 📱 Fully responsive design
- 🔒 Type-safe with TypeScript
- 🧹 Code quality with ESLint and Prettier
- 🚀 Optimized production builds

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 4
- **Linting**: ESLint 10
- **Code Formatter**: Prettier
- **Package Manager**: npm

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/jawbone-app.git
   cd jawbone-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration.

4. **Start development server**
   ```bash
   npm run dev
   ```
   
   The application will open automatically at `http://localhost:5173`

## 📁 Project Structure

```
jawbone-app/
├── src/
│   ├── components/          # Reusable React components
│   ├── pages/              # Page components
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── styles/             # Global styles and CSS modules
│   ├── constants/          # Application constants
│   ├── App.tsx             # Root component
│   └── main.tsx            # Application entry point
├── public/                 # Static assets
├── .github/
│   └── workflows/          # GitHub Actions workflows
├── dist/                   # Production build output (generated)
├── node_modules/           # Dependencies (generated)
├── index.html              # HTML template
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── eslint.config.mjs       # ESLint configuration
├── .prettierrc              # Prettier configuration
├── .editorconfig            # Editor configuration
├── .gitignore              # Git ignore rules
├── .env.example            # Environment variables template
└── package.json            # Project dependencies and scripts
```

## 🔧 Development

### Available Scripts

- **`npm run dev`** - Start development server with HMR
- **`npm run build`** - Build for production
- **`npm run preview`** - Preview production build locally
- **`npm run lint`** - Run ESLint checks
- **`npm run lint:fix`** - Fix ESLint issues automatically
- **`npm run format`** - Format code with Prettier
- **`npm run type-check`** - Check TypeScript types

### Code Quality Standards

- All code must pass ESLint checks
- TypeScript strict mode is enabled
- No unused variables or parameters (prefixed with `_` to ignore)
- Console logs only for warnings and errors in production
- Components should have explicit return types

### Component Example

```tsx
import { FC } from 'react'

interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
}

export const Button: FC<ButtonProps> = ({ 
  label, 
  onClick, 
  variant = 'primary' 
}) => {
  return (
    <button
      className={`px-4 py-2 rounded-lg font-semibold ${
        variant === 'primary' 
          ? 'bg-blue-600 text-white hover:bg-blue-700' 
          : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
      }`}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
```

## 🔨 Building

### Development Build

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

### Code Style Guide

- Use TypeScript for type safety
- Follow the existing code style
- Write meaningful commit messages
- Add comments for complex logic
- Keep components small and focused
- Use meaningful variable/function names

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Support

For support, email support@jawbone.com or open an issue in the repository.

---

**Made with ❤️ by the Jawbone Team**
