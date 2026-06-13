// index.js

// This should match the recipes list in recipe.js
/*const recipes = [
  { id: "peach-cake", name: "Peach Cake" },
  { id: "sticky-date-pudding", name: "Sticky Date Pudding" },
  { id: "custard", name: "Homemade Custard" },
  { id: "lemon-pound-cake", name: "Lemon Pound Cake" },
  { id: "oatmeal-cookies", name: "Oatmeal Chocolate Chip Cookies" },
  { id: "lime-coconut-cake", name: "Lime Coconut Cake" },
  { id: "chocolate-cake", name: "Classic Chocolate Cake" },
  { id: "strawberry-cheesecake", name: "Strawberry Cheesecake" },
  { id: "macarons", name: "French Macarons" },
  { id: "vanilla-cupcakes", name: "Vanilla Bean Cupcakes" },
  { id: "bomboloni", name: "Bomboloni" },
  { id: "eclairs", name: "Parisian Éclairs" },
  { id: "mug-cake", name: "Chocolate Mug Cake" },
  { id: "brownies", name: "Fudgy Brownies" },
  { id: "ice-cream-sandwich", name: "Ice Cream Sandwiches" },
  { id: "fruit-tarts", name: "Mini Fruit Tarts" },
  { id: "kinder-bueno", name: "Decadent Mini Kinder Bueno" },
  { id: "croissants", name: "Easy Chocolate Croissants" },
  { id: "nutella-cake", name: "Nutella Cake" },
  { id: "peanut-butter-cake", name: "Peanut Butter Cake" },
  { id: "banana-cake", name: "Banana Cake" },
  { id: "soda-cake", name: "Soda Cake" },
  { id: "choco-2ing-cake", name: "Chocolate Cake (2-ingredient)" },
  { id: "vanilla-2ing-cupcakes", name: "Vanilla Cupcakes (2-ingredient)" }
];

// Dynamically load recipes into homepage
window.onload = function () {
  const container = document.getElementById("recipeList");
  container.innerHTML = ""; // clear static content

  recipes.forEach(recipe => {
    const article = document.createElement("article");
    article.classList.add("card");

    article.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <div class="card-body">
        <h3 style="color: #7c2d12">${recipe.name}</h3>
        <p style="color: #9a5200">${recipe.description}</p>
      </div>
    `;

    // On click → go to recipe page
    article.addEventListener("click", () => {
      window.location.href = `recipe.html?id=${recipe.id}`;
    });

    container.appendChild(article);
  });
};*/

// index.js

// Just 3–4 highlighted recipes for homepage
const featuredRecipes = [
  {
    id: "chocolate-cake",
    name: "Classic Chocolate Cake",
    image: "image/lava.jpg",
    description: "A gooey, rich chocolate cake baked to perfection."
  },
  {
    id: "vanilla-cupcakes",
    name: "Vanilla Bean Cupcakes",
    image: "image/vanilla-cupcakes.jpg",
    description: "Fluffy and light cupcakes topped with creamy frosting."
  },
  {
    id: "oatmeal-cookies",
    name: "Oatmeal Chocolate Chip Cookies",
    image: "image/honey-cookies.webp",
    description: "Simple yet delicious cookies ready in minutes."
  }
];

window.onload = function () {
  const container = document.getElementById("recipeList");
  container.innerHTML = ""; // clear static content

  featuredRecipes.forEach(recipe => {
    const article = document.createElement("article");
    article.classList.add("card");

    article.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <div class="card-body">
        <h3 style="color: #7c2d12">${recipe.name}</h3>
        <p style="color: #9a5200">${recipe.description}</p>
      </div>
    `;

    article.addEventListener("click", () => {
      window.location.href = `recipe.html?id=${recipe.id}`;
    });

    container.appendChild(article);
  });
};
