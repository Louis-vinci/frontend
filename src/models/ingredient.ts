//ingredients
export interface IngredientInput {
    key: number
    name: string
    quantity: string
    unit: string
}

export interface Ingredient {
    name: string
    quantity: number
    unit: string
}