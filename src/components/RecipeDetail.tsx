
import { Add, Label, Remove } from "@mui/icons-material";
import { Card, CardActions, CardContent, CardMedia, Typography, Rating, Chip, Box, Stack, IconButton, Button } from "@mui/material";
import type { Recipe } from '../models/recipe';
import type { Category } from "../models/category";
import { categories } from "../data/categories";
import { useEffect, useState } from "react";

interface RecipeCardProps {
    recipe: Recipe;
};

const RecipeDetail = ({ recipe }: RecipeCardProps) => {

    const cat = categories.find((cat) => cat.id = recipe.id);

    //les portions
    const [servings, setServings] = useState(recipe.servings);
    const decrement = () => setServings((prev) => prev - 1);
    const increment = () => setServings((prev) => prev + 1);
    const ratio = servings / recipe.servings;

    //afficher les étapes
    const [showSteps, setShowSteps] = useState(true);
    const handleSteps = () => setShowSteps((prev) => !prev);

    //modifier le titre de l'onglet pour y mettre le titre de la recette
    useEffect(() => {
        document.title = `${recipe.title} - MiamMiam`; 
    }, [recipe.title]);

    return (
        <Card>
            <CardMedia component="img" height="200" image={recipe.imageUrl} alt={recipe.title} />
            <CardContent>
                {cat && <Chip label={cat.name} key={cat.id} sx={{ backgroundColor: "#ffa06c" }} ></Chip>}
                {recipe.tags.map((tag) => <Chip label={tag} key={tag} ></Chip>)}
                <Typography variant="h4" component="h2" sx={{ color: "#e65100" }}>{recipe.title}</Typography>
                <Box sx={{ display: "flex"}}>
                    <Typography component="p">Difficulté :</Typography>
                    <Rating value={recipe.difficulty} max={5} readOnly />
                </Box>
                {   recipe.description && <Typography component="p">{recipe.description}</Typography>}
                <Typography component="p">Temps de préparation: {recipe.prepTime} min</Typography>
                <Typography component="p">Temps de cuisson: {recipe.cookTime} min</Typography>
                <Stack direction='row' sx={{ alignItems: 'center'}}>
                    <IconButton onClick={decrement} disabled={servings <= 1}><Remove sx={{ color: '#e67b00'}}/></IconButton>
                    <Typography component='p'>personnes: {servings}</ Typography>
                    <IconButton onClick={increment}><Add sx={{ color: '#e67b00'}} /></ IconButton>
                </Stack>
                <Typography component="p" sx={{ fontWeight: "bold" }}>Ingrédients: </Typography>
                <ul>
                    {recipe.ingredients.map((ing) => <li >{ing.name}: {Number((ing.quantity*ratio).toFixed(1))} {ing.unit}</li>)}
                </ul>
                <Button onClick={handleSteps}>{showSteps ? "show less" : "show more"}</ Button>
                { showSteps && (<Box>
                <Typography component="p" sx={{ fontWeight: "bold" }}>Étapes: </Typography>
                <ol>
                    {recipe.steps.map((step) => <li>{step}</li>)}
                </ol> 
                </ Box>
                )}
            </CardContent>
        </Card>
    )
};

export default RecipeDetail;