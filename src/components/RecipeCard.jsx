import React from "react";

function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.title} />
      <h3>{recipe.title}</h3>
      <p><strong>Ready in:</strong> {recipe.readyInMinutes} mins</p>
      <a className="recipe-link" href={recipe.sourceUrl} target="_blank">
        View Recipe
      </a>
    </div>
  );
}

export default RecipeCard;
