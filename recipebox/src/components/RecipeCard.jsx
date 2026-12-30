import IngredientList from "./IngredientList";

function RecipeCard({ name, category, time, image, ingredients, veg }) {
  return (
    <article className="card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>{category} · {time} mins · {veg ? "Veg" : "Non-veg"}</p>
      <IngredientList ingredients={ingredients} />
    </article>
  );
}

export default RecipeCard;