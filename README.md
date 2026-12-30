# RecipeBox

A React app that shows Ghanaian dishes as recipe cards. Built as a beginner internship task.

## Features
- A card for each recipe with a picture, name, category, cooking time and ingredients
- Recipes loaded from a local data file (`src/data/recipes.js`)
- Responsive layout using CSS Grid
- Long ingredient lists are shortened with "more..."

## Built with
React, Vite, JavaScript and CSS

## How to run it
```bash
git clone https://github.com/davidbuah/react_internship.git
cd react_internship/recipebox
npm install
npm run dev
```

## What I learned
- Splitting a page into components: `Header`, `RecipeCard` and `IngredientList`
- Passing data to components with props
- Rendering lists with `.map()` and keys
