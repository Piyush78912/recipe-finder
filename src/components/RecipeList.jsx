import React from "react";
import RecipeCard from "./RecipeCard";

function RecipeList({ recipes }) {
  return (
    <div className="recipe-list">
      {recipes.map((item) => (
        <RecipeCard key={item.id} recipe={item} />
      ))}
    </div>
  );
}

export default RecipeList;
