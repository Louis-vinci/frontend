import { Link, useNavigate } from "react-router";
import RecipeForm from "../components/RecipeForm";
import type { NewRecipe } from "../models/recipe";
import { Button } from "@mui/material";
import { useEffect } from "react";

interface AddRecipePageProps {
    onAdd: (newRecipe: NewRecipe) => number;
}

const AddRecipePage = ({ onAdd }: AddRecipePageProps) => {
    const navigate = useNavigate();

    const handleAdd = (recipe: NewRecipe) => {
        const id = onAdd(recipe);
 
        navigate(`/recipes/${id}`);
    }

    //titre de l'onglet
    useEffect(() => {
        document.title = "MiamMiam"; 
    });

    return (
    <>
    <h1>Ajouter une recette</h1>
    <RecipeForm onAdd={handleAdd}/>
    <Button component={Link} to="/">Annuler</Button>
    </>
    );
}

export default AddRecipePage;