import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { Button, IconButton } from "@mui/material";
import { useState } from "react"

interface FavoriteButtonProps {
    isFavorite: boolean;
    onToggle: () => void;
}

const FavoriteButton = ({isFavorite, onToggle}: FavoriteButtonProps) => {
    return (
        <IconButton onClick={onToggle} color='primary' aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}>
            {isFavorite ? <Favorite />  : <FavoriteBorder/>}
        </IconButton>
    );
}

export default FavoriteButton;