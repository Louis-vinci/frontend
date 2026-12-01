import { Button, Stack, Typography } from "@mui/material";
import type { Recipe } from "../models/recipe";
import RecipeDetail from "../components/RecipeDetail";
import { useParams, Link, useNavigate } from "react-router";

interface RecipeDetailPageProps {
    recipes: Recipe[];
    onDelete: (id: number) => void;
}

const RecipeDetailPage = ({ recipes, onDelete }: RecipeDetailPageProps ) => {

    const { id } = useParams();
    const recipeId = Number(id);
    const navigate = useNavigate();

    const recipe = recipes.find((r) => r.id === recipeId);

    if(!recipe) {
        return (
            <Stack sx={{ p: 7, alignItems: "center" }}>
                <Typography variant="h5" >Recette introuvable.</Typography>
                <Button component={Link} to="/" >Retour aux recettes</Button>
            </Stack>
            );
    }

    const handleDelete = () => {
        onDelete(recipe.id);
        navigate("/", { replace: true});
    }

    return (
        <Stack spacing={3} sx={{ pt: 3}}>
        <Button onClick={() => navigate(-1)}>Retour</Button>
        <RecipeDetail recipe={recipe} />
        <Button color="error" onClick={handleDelete}>Supprimer</Button>
        </Stack>
    );
}

export default RecipeDetailPage;