# ☯️ Stroke Synergy (筆畫合流)

A production-ready Chinese character puzzle game built with React, TypeScript, and Tailwind CSS.

## Game Overview

Stroke Synergy is an educational puzzle game where players transform Chinese characters (Hanzi) by applying a fixed sequence of radical and stroke operations. The goal is to reduce all characters in a grid to a simple target character.

## Features

- **12 Challenging Levels**: Progressive difficulty from basic wood radicals to complex multi-radical challenges
- **Smart Operation System**: Each operation only affects characters that meet specific structural constraints
- **Power-Up System**:
  - 🔮 Stroke Peek: Reveals stroke counts for all characters
  - ⏪ Rewind: Undo your last move
  - 🧮 Radical Map: Detailed character analysis showing radicals and stroke counts
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Progressive Web App**: Install on your device for offline play
- **Beautiful UI**: Smooth animations and intuitive interface with Chinese typography

## Technology Stack

- **React 18**: Modern component-based UI
- **TypeScript**: Type-safe game logic
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first styling
- **PWA Support**: Installable web app with offline capabilities

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Game Mechanics

### Core Rules

1. **Fixed Operation Sequence**: Each level has a predefined sequence of operations that must be applied in order
2. **Constraint-Based Transformations**: Operations only affect characters that meet specific criteria:
   - Remove Radical: Character must contain the specified radical
   - Reduce Strokes: Character must have more strokes than the reduction amount
   - Replace Radical: Character must contain the radical being replaced

3. **Win Condition**: Transform all characters in the grid to match the target character
4. **Failure Condition**: All operations used but not all characters transformed

### Level Progression

- Levels unlock sequentially
- Each completed level rewards a power-up
- 12 total levels ranging from 3x3 to 5x5 grids
- Increasing complexity with multi-radical challenges

## Project Structure

```
src/
├── components/          # React components
│   ├── CharacterTile.tsx
│   ├── GameBoard.tsx
│   ├── LevelSelector.tsx
│   ├── OperationPanel.tsx
│   └── PowerUpPanel.tsx
├── data/               # Game data and levels
│   ├── characterData.ts
│   └── levels.ts
├── game/               # Core game engine
│   └── gameEngine.ts
├── styles/             # CSS styles
│   └── main.css
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main app component
└── main.tsx            # Application entry point
```

## Game Design Philosophy

Stroke Synergy is designed to:
- Teach Chinese character structure through interactive gameplay
- Challenge players with logic puzzles based on linguistic rules
- Provide a beautiful, accessible experience across all devices
- Demonstrate production-ready React/TypeScript architecture

## Deployment

The game is production-ready and can be deployed to any static hosting service:

- **Netlify**: Drop the `dist` folder after building
- **Vercel**: Connect your repository for automatic deployments
- **GitHub Pages**: Use the built-in GitHub Actions workflow
- **Any CDN**: Upload the contents of `dist` folder

## License

MIT License - Feel free to use this project for learning or commercial purposes.

## Credits

Built with ❤️ using modern web technologies.
