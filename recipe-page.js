document.addEventListener("DOMContentLoaded", () => {
  // Grab the ID from the URL
  const params = new URLSearchParams(window.location.search);
  const recipeId = params.get("id");

  // Find the recipe
  const recipe = recipes.find(r => r.id === recipeId);

  if (recipe) {
    // Name
    document.getElementById("recipeName").textContent = recipe.name;

    // Ingredients
    const ingList = document.getElementById("ingredients");
    recipe.ingredients.forEach(ing => {
      const li = document.createElement("li");
      li.textContent = ing;
      ingList.appendChild(li);
    });

    // Steps
    const stepsList = document.getElementById("steps");
    recipe.steps.forEach(step => {
      const li = document.createElement("li");
      li.textContent = step;
      stepsList.appendChild(li);
    });
  } else {
    document.getElementById("recipeName").textContent = "Recipe not found!";
  }
});
