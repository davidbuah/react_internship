import { useState } from "react";
import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import recipes from "./data/recipes";
import "./App.css";


function App() {
  const [search, setSearch] = useState("");

const visibleRecipes = recipes.filter((recipe) =>
  recipe.name.toLowerCase().includes(search.toLowerCase())
);
  return (
    <main>
      <Header />
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search recipes" />
      <div className="grid">
        {visibleRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} {...recipe} />
        ))}
      </div>
    </main>
  );
}

export default App;