import React, { useState } from "react";
import './index.css'
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";

function App() {
  const [recipes, setRecipes] = useState([]);

  const fetchRecipes = async (query) => {
    const apiKey = "644f33dc6874416385d850f7a6586ad4";

    const res = await fetch(
      `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=20&addRecipeInformation=true&apiKey=${apiKey}`
    );

    const data = await res.json();
    setRecipes(data.results);
    console.log(data);
    
  };

  return (
    <div className="app-container">
      <h1 className="app-title">🍽️ Recipe Finder App</h1>

      <div className="search-container">
        <SearchBar onSearch={fetchRecipes} />
      </div>

      <RecipeList recipes={recipes} />
    </div>
  );
}

export default App;
