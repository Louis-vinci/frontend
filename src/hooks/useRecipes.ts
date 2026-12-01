import { useState } from "react";
import type { NewRecipe, Recipe } from "../models/recipe";
import { recipes } from "../data/recipes";

export const useRecipes = () => {
    const [ recipesData, setRecipesData ] = useState<Recipe[]>(recipes);
    
    const deleteRecipe = (id: number) => {setRecipesData(recipesData.filter((recipe) => recipe.id !== id))}
    
    const addRecipe= (newRecipe: NewRecipe) => {
        const recipe: Recipe = {...newRecipe, id: Date.now(), authorId: 1}
        setRecipesData([...recipesData, recipe]);
    
        return recipe.id;
    }

    return { recipesData, deleteRecipe, addRecipe };
};
