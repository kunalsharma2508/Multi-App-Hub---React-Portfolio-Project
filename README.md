# Multi-App Hub

A React application that combines three different projects into one unified interface with a beautiful home page.

## Features

### 🏠 Home Page
- Beautiful gradient background with modern card design
- Three main application options with icons and descriptions
- Smooth hover effects and transitions

### 🍽️ Food Recipe
- Browse recipes by cuisine (Indian, Canadian, American, Thai, British, Russian)
- Search for specific recipes
- View recipe images and details
- Powered by TheMealDB API

### 🎬 Movie Zone
- Browse movies by category (Action, Thriller, Animation, Horror, Drama, Sci-Fi)
- View movie posters and release dates
- Filter movies by genre
- Static movie data with popular films

### 📸 Picture Gallery
- Search for images by keyword
- Browse images by category (Nature, Science, Computer, Buildings, Sports, Transportation, Travel, Food)
- High-quality images from Pixabay API
- Real-time search functionality

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the local development URL

## Technologies Used

- React 18
- Vite
- Bootstrap 5
- Pixabay API
- TheMealDB API

## Project Structure

```
src/
├── components/
│   ├── Home.jsx
│   ├── FoodRecipe.jsx
│   ├── MovieZone.jsx
│   └── PixabayClone.jsx
├── context/
│   ├── PixabayContext.jsx
│   └── PixabayState.jsx
├── data/
│   └── movies.js
├── App.jsx
├── main.jsx
└── index.css
```

## Usage

1. **Home Page**: Choose between Food Recipe, Movie Zone, or Picture Gallery
2. **Navigation**: Use the "← Back to Home" button to return to the main selection screen
3. **Each App**: Functions exactly like the original individual projects

Enjoy exploring all three applications in one unified interface! 