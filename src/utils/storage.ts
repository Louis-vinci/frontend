import { type RecipeDraft, type RecipeFormData } from "../models/recipeForm";
import { emptyDraft, emptyForm } from "./recipeDraft";

//Les favoris
const isNumberArray = (value: unknown): value is number[] => {
    return Array.isArray(value) && value.every((item) => typeof item === "number");
}

export const loadFavorites = (): number[] => {
    try {
        const stored = localStorage.getItem("miammiam.favorites");
        const parsed: unknown = stored ? JSON.parse(stored) : []; 
        return isNumberArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export const saveFavorites = (favorites: number[]) => {
    localStorage.setItem("miammiam.favorites", JSON.stringify(favorites))
};


//Le brouillon du formulaire
const isForm = (value: unknown): value is RecipeFormData => (
    (typeof value === "object" && value !== null) &&
    ("title" in value && typeof value.title === "string") &&
    ("description" in value && typeof value.description === "string") &&
    ("imageUrl" in value && typeof value.imageUrl === "string") &&
    ("prepTime" in value && typeof value.prepTime === "string") &&
    ("cookTime" in value && typeof value.cookTime === "string") &&
    ("servings" in value && typeof value.servings === "string") &&
    ("difficulty" in value && typeof value.difficulty === "string") &&
    ("category" in value && typeof value.category === "string")
)

const isRecipeDraft = (value: unknown): value is RecipeDraft => (
   (typeof value === "object" && value !== null) &&
   ("form" in value && isForm(value.form)) &&
   ("ingredients" in value && Array.isArray(value.ingredients)) &&
   ("steps" in value && Array.isArray(value.steps))
)

export const loadDraft = (): RecipeDraft => {
    try {
        const stored = sessionStorage.getItem("miammiam.recipeDraft");
        const parsed: unknown = stored ? JSON.parse(stored) : emptyForm;
        return isRecipeDraft(parsed) ? parsed : emptyDraft;
    } catch {
        return emptyDraft;
    }
};

export const saveDraft = (draft: RecipeDraft) => {
    sessionStorage.setItem("miammiam.recipeDraft", JSON.stringify(draft));
};

export const removeDraft = () => {
    sessionStorage.removeItem("miammiam.recipeDraft");
};