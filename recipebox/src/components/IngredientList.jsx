function IngredientList({ ingredients }) {
  return (
    <ul>
      {ingredients.slice(0, 4).map((item) => (
        <li key={item}>{item}</li>
      ))}
      {ingredients.length > 4 && <li>more...</li>}
    </ul>
  );
}

export default IngredientList;