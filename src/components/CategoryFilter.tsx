import { Chip, Stack } from "@mui/material";
import { categories } from "../data/categories";
import type { Category } from "../models/category";

interface CategoryFilterProps {
    selectedCategory: Category | undefined;
    onChange: (category: Category | undefined) => void;
}

const CategoryFilter = ({ selectedCategory, onChange}: CategoryFilterProps) => {
    return (
        <Stack direction="row" spacing={1} sx={{ justifyContent: "center", mt: 2}}>
            <Chip label="Toutes" color={ selectedCategory === undefined ? "primary" : "default"} onClick={() => onChange(undefined)} />
            {categories.map((cat) => {
                return (
                    <Chip key={cat.id} label={cat.name} color={ selectedCategory && selectedCategory.id === cat.id ? "primary" : "default"} onClick={() => onChange(cat)} />
                );
            })}
        </Stack>
    );
}

export default CategoryFilter;