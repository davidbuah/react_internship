import { useState } from "react";
import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import recipes from "./data/recipes";
import "./App.css";

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert"];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState([]);
  const [showFavourites, setShowFavourites] = useState(false);

function toggleFavourite(id) {
  setFavourites(
    favourites.includes(id)
      ? favourites.filter((f) => f !== id)
      : [...favourites, id]
  );
}

const visibleRecipes = recipes.filter(
  (recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || recipe.category === category) &&
    (!showFavourites || favourites.includes(recipe.id))
);
  return (
    <main>
      <Header />
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search recipes" />
      <div className="filters">
  {categories.map((c) => (
    <button key={c} className={category === c ? "active" : ""} onClick={() => setCategory(c)}>
      {c}
    </button>
  ))}
</div>
<label>
  <input type="checkbox" checked={showFavourites} onChange={(e) => setShowFavourites(e.target.checked)} />
  Show favourites only
</label>

{visibleRecipes.length === 0 && <p>No recipes found.</p>}
      <div className="grid">
        {visibleRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} {...recipe}
          isFavourite={favourites.includes(recipe.id)}
onToggle={() => toggleFavourite(recipe.id)} />
        ))}
      </div>
    </main>
  );
}

export default App;