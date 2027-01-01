import { useState } from "react";
import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import recipes from "./data/recipes";
import "./App.css";

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert"];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

const visibleRecipes = recipes.filter(
  (recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || recipe.category === category)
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
      <div className="grid">
        {visibleRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} {...recipe} />
        ))}
      </div>
    </main>
  );
}

export default App;