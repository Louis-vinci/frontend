import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Stack, TextField, MenuItem, Rating, Button, Box, Typography, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { categories } from "../data/categories";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import type { Ingredient, NewRecipe } from "../models/recipe";
import { removeDraft } from "../utils/storage";
import { emptyForm } from "../utils/recipeDraft";
import { useRecipeDraft } from "../hooks/useRecipeDraft";

interface RecipeFormProps {
    onAdd: (recipe: NewRecipe) => void;
}

const RecipeForm = ({ onAdd }: RecipeFormProps) => {
    type IngredientField = "name" | "quantity" | "unit";

    const { form,setForm,ingredients,setIngredients,steps,setSteps } = useRecipeDraft();

    const [submitted, setSubmitted] = useState(false);

    //ingredients

    const addIngredient = () => { setIngredients([...ingredients, { key: Date.now(), name: "", quantity: "", unit: "" }])}

    const removeIngredient = (key: number) => { setIngredients(ingredients.filter((i) => i.key !== key))}

    const updateIngredient = (key: number, field: IngredientField, value: string) => {
        setIngredients(ingredients.map((ingredient) => ingredient.key === key ? { ...ingredient, [field]: value} : ingredient));
    } 

    //steps
    const addStep = () => { setSteps([...steps, { key: Date.now(), step: "" }])}

    const removeStep = (key: number) => { setSteps(steps.filter((s) => s.key !== key))}

    const updateStep = (key: number, value: string) => {
        setSteps(steps.map((step) => step.key === key ? { ...step, step: value} : step));
    }

    //verification
    const titleError = form.title.trim().length < 3;
    const prepTimeError = (form.prepTime == "" || Number(form.prepTime) < 0);
    const cookTimeError = (form.cookTime == "" || Number(form.cookTime) < 0); 
    const servingsError = (form.servings == "" || Number(form.servings) < 1);
    const categoryError = form.category === "";
    const ingredientsError = ( ingredients.length < 1 || !ingredients.every((ing) => 
        (ing.name.trim() !== "" && ing.quantity !== "" &&  Number(ing.quantity) > 0)
    ));
    const stepsError = ( steps.length < 1 || steps.some((step) =>
        step.step.trim() === ""
    ));
    const isValid = !titleError && !prepTimeError && !cookTimeError && !servingsError && !categoryError && !ingredientsError && !stepsError;

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitted(true);
        if(!isValid) return;

        const ingredientsData: Ingredient[] = ingredients.map((ing) => ({ name: ing.name, quantity: Number(ing.quantity), unit: ing.unit}));
        const stepsData = steps.map((step) => (step.step));
        onAdd({
            title: form.title,
            description: form.description,
            imageUrl: form.imageUrl,
            prepTime: Number(form.prepTime),
            cookTime: Number(form.cookTime),
            servings: Number(form.servings),
            difficulty: Number(form.difficulty),
            ingredients: ingredientsData,
            steps: stepsData,
            categoryId: Number(form.category),
            tags: []
        });
        setForm(emptyForm);
        removeDraft();
        setIngredients([]);
        setSteps([]);
        setSubmitted(false);
    };

    const handleChange = (event: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value });
    };

    //fonction pour déplacer les steps
    const moveStep = (index: number, direction: number) => {
        const newSteps = [...steps];

        const newIndex = index + direction;

        const temp = newSteps[index];
        newSteps[index] = newSteps[newIndex];
        newSteps[newIndex] = temp;

        setSteps(newSteps);
    }

    return (
        <Stack component="form" spacing={2} sx={{ mt: 2, p: 2, borderColor: "#ffffffa8", borderRadius: 3, border: "2px solid" }} onSubmit={handleSubmit} >
        <Button onClick={() => {
            removeDraft();
            setForm({...emptyForm});
            setIngredients([]);
            setSteps([]);
        }} size="small">Effacer le brouillon</Button> 
        <TextField label="Titre" name="title" value={form.title} onChange={handleChange} required 
        error={submitted && titleError} helperText={submitted && titleError ? "Au moins 3 caractères" : ""} />
        <TextField label="Description" name="description" value={form.description} onChange={handleChange} multiline rows={3} />
        <TextField label="imageUrl" name="imageUrl" value={form.imageUrl} onChange={handleChange} />
        <TextField label="Préparation (min)" name="prepTime" type="number" value={form.prepTime} onChange={handleChange} 
        error={submitted && prepTimeError} helperText={submitted && prepTimeError ? "Un temps positifs ou nuls" : ""} />
        <TextField label="Temps de cuisson (min)" name="cookTime" type="number" value={form.cookTime} onChange={handleChange} 
        error={submitted && cookTimeError} helperText={submitted && cookTimeError ? "Un temps positifs ou nuls" : ""} />
        <TextField label="Portions" name="servings" type="number" value={form.servings} onChange={handleChange} 
        error={submitted && servingsError} helperText={submitted && servingsError ? "Au moins 1 portion" : ""} />
        <TextField select label="Catégorie" name="category" value={form.category} onChange={handleChange} 
        error={submitted && categoryError} helperText={submitted && categoryError ? "Choisissez une catégorie" : ""}>
            {categories.map((category) => (
                <MenuItem key={category.id} value={category.id} >
                    {category.name}
                </MenuItem>
            ))}
        </TextField>
        <Box sx={{ display: "flex"}}>
            <Typography component="p">Difficulté :</Typography>
            <Rating name="difficulty" value={Number(form.difficulty) || undefined} onChange={(event, value) => setForm({ ...form, difficulty: value != null ? String(value) : ""})} ></Rating>
        </Box>

        <Typography component="h4" variant="h5" >Ingredients</ Typography>
        {ingredients.map((ingredient) => (
            <Stack key={ingredient.key} direction="row" spacing={1}>
                <TextField label="nom" value={ingredient.name} onChange={(event) => updateIngredient(ingredient.key, "name", event.target.value)} 
                error={submitted && (ingredient.name.trim() === "")} helperText={submitted && (ingredient.name.trim() === "") ? "Nom non vide" : "" } />
                <TextField label="quantité" type="number" value={ingredient.quantity} onChange={(event) => updateIngredient(ingredient.key, "quantity", event.target.value)}
                error={submitted && (Number(ingredient.quantity) <= 0)} helperText={submitted && (Number(ingredient.quantity) <= 0) ? "Quantité positive" : "" } />
                <TextField label="unité" value={ingredient.unit} onChange={(event) => updateIngredient(ingredient.key, "unit", event.target.value)} />
                <IconButton aria-label="Retirer" onClick={() => removeIngredient(ingredient.key)} >
                    <DeleteIcon />
                </IconButton>
            </Stack>
        ))}
        <Button onClick={addIngredient} sx={{ width: "250px"}} >Ajouter un ingrédient</Button>
 
        <Typography component="h4" variant="h5" >Steps</Typography>
        {steps.map((step, index) => (
            <Stack key={step.key} direction="row" spacing={1}>
                <TextField label="step" value={step.step} onChange={(event) => updateStep(step.key, event.target.value)} 
                    error={submitted && (step.step.trim() === "")} helperText={submitted && (step.step.trim() === "") ? "Une étape non vide" : ""} />

                <IconButton aria-label="Monter" disabled={index === 0} onClick={() => moveStep(index, -1)}>
                    <ArrowUpwardIcon />
                </IconButton>
                <IconButton aria-label="Descendre" disabled={index === steps.length-1} onClick={() => moveStep(index, 1)}>
                    <ArrowDownwardIcon />
                </IconButton>

                <IconButton aria-label="Retirer" onClick={() => removeStep(step.key)}>
                    <DeleteIcon />
                </IconButton>
            </Stack>
        ))}
        <Button onClick={addStep} sx={{ width: "250px"}}>Ajouter une étape</Button>

        { (submitted && (steps.length < 1 || ingredients.length < 1)) ? <Typography color="error" component="p" variant="body2">
        au moins un ingrédient avec un nom et une quantité positive, au moins une étape non vide</Typography> : <></>}

        <Button type="submit" variant="contained">Créer la recette</Button>
        </Stack>
    );

}

export default RecipeForm;