import { useEffect, useState } from "react";
import { loadFavorites, saveFavorites } from "../utils/storage";

export const useFavorites = () => {
    const [ favoriteIds, setFavoriteIds ] = useState<number[]>(() => loadFavorites());

    useEffect(() => {
        saveFavorites(favoriteIds);
    }, [favoriteIds]);
    
    const toggleFavorite = (id: number) => {
        if(favoriteIds.includes(id)) {
            setFavoriteIds(favoriteIds.filter((favId) => favId !== id));
        } else {
            setFavoriteIds([...favoriteIds, id]);
        }
    }

    const isFavorite = (recipeId: number) => {
        return favoriteIds.includes(recipeId);
    }

    return { favoriteIds, toggleFavorite, isFavorite };
};
