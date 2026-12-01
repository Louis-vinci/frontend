import type { Recipe } from "../models/recipe";
import RecipeCard from "./RecipeCard";
import { Grid, Stack } from "@mui/material";

interface RecipeListProps {
    recipesData: Recipe[];
    onDelete: (id: number) => void;
    favoriteIds: number[];
    onToggleFavorite: (id: number) => void;
}

const RecipeList = ({ recipesData, onDelete, onToggleFavorite, favoriteIds }: RecipeListProps) => {
    return (
        <Grid container spacing={2} sx={{ p: 2 }}>
            {recipesData.map((recipe) => (
                <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4 }}>
                    <RecipeCard recipe={recipe} onDelete={onDelete} isFavorite={favoriteIds.includes(recipe.id)} onToggle={() => onToggleFavorite(recipe.id)} />
                </Grid>
        ))}
        </Grid>
    )
}

export default RecipeList;