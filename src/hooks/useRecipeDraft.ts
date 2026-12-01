import { useEffect, useState } from "react";
import { type RecipeFormData } from "../models/recipeForm";
import { loadDraft, saveDraft } from "../utils/storage";
import type { IngredientInput } from "../models/ingredient";
import type { Step } from "../models/step";
import { emptyForm } from "../utils/recipeDraft";

export const useRecipeDraft = () => {

    const [form, setForm] = useState<RecipeFormData>(
        () => loadDraft()?.form ?? emptyForm
    );

    const [ingredients, setIngredients] = useState<IngredientInput[]>(
        () => loadDraft()?.ingredients ?? []
    );

    const [steps, setSteps] = useState<Step[]>(
        () => loadDraft()?.steps ?? []
    );

    useEffect(() => {
        saveDraft({ form, ingredients, steps });
    }, [form, ingredients, steps]);

    return {
        form,
        setForm,
        ingredients,
        setIngredients,
        steps,
        setSteps
    };
};