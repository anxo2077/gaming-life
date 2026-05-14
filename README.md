# Gaming Life (React + Bootstrap)

Repository: https://github.com/anxo2077/gaming-life  
Page: https://anxo2077.github.io/gaming-life/

A personal gaming site built with React and Bootstrap 5.  
It showcases games I have played, reviews, a personal top 5, and a bit about me.

## Description

This project was built as a single page application using React with Vite and Bootstrap 5.  
All content is personal, based on games I have actually played over the years.

Includes:

- Home page with a featured game and recently played section.
- Games page with all titles listed in a card grid.
- Reviews page with detailed write-ups on selected games.
- Top List page ranking my five favorite games.
- About page with background on who I am as a gamer.

## Frameworks and Libraries Used

- **React** - component-based UI and routing with React Router
- **Bootstrap 5** - responsive layout and dark theme
- **Vite** - build tool and dev server

## Requirements

- Node.js installed
- npm

## How to Run

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown in the terminal.

## Project Structure

- `src/components/` - Reusable components (Navbar, Footer)
- `src/pages/` - One file per page (Home, Games, Reviews, TopList, About)
- `src/data/games.js` - Game data used across the app
- `src/App.jsx` - Main app with React Router setup
- `src/index.css` - Global styles
