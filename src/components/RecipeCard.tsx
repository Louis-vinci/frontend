import { Card, CardActions, CardContent, CardMedia, Typography, Rating, Chip, Box, Button } from "@mui/material";
import type { Recipe } from '../models/recipe';
import { categories } from "../data/categories";
import FavoriteButton from "./FavoriteButton";
import { Link } from "react-router";

interface RecipeCardProps {
    recipe: Recipe;
    onDelete: (id: number) => void;
    isFavorite: boolean;
    onToggle: () => void;
};

//est ce qu'il faut mettre tag dans key ?
const RecipeCard = ({ recipe, isFavorite, onToggle }: RecipeCardProps) => {

    const cat = categories.find((cat) => cat.id === recipe.categoryId);

    return (
        <Card className="recipe-card" sx={{ display: "flex", flexDirection: "column"}}>
            <CardMedia component="img" height="200" image={recipe.imageUrl} alt={recipe.title} />
            <CardContent>
                {cat && <Chip label={cat.name} key={cat.id} sx={{ backgroundColor: "#ffa06c" }} ></Chip>}
                {recipe.tags.map((tag) => <Chip label={tag} key={tag} ></Chip>)}
                <Typography variant="h6" component="h2" sx={{ color: "#e65100" }}>{recipe.title}</Typography>
                <Typography variant="body2" >{recipe.prepTime + recipe.cookTime} min</Typography>
                <Box sx={{ display: "flex"}}>
                    <Typography component="p">Difficulté :</Typography>
                    <Rating value={recipe.difficulty} max={5} readOnly />
                </Box>
            </CardContent>
            <CardActions>
                <FavoriteButton isFavorite={isFavorite} onToggle={onToggle} />
                <Button component={Link} to={`/recipes/${recipe.id}`} >Voir la recette</Button>
            </CardActions>
        </Card>
    )
};

export default RecipeCard;
