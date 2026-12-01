import type { IngredientInput } from "./ingredient";
import type { Step } from "./step";

export interface RecipeFormData {
    title: string,
    description: string,
    imageUrl: string,
    prepTime: string,
    cookTime: string,
    servings: string,
    difficulty: string,
    category: string
}

export interface RecipeDraft {
    form: RecipeFormData;
    ingredients: IngredientInput[];
    steps: Step[];
}