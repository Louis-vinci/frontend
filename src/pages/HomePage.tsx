import { Button, Stack, Typography } from "@mui/material";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import SearchBar from "../components/SearchBar";
import type { Category } from "../models/category";
import type { Recipe } from "../models/recipe";
import { useEffect } from "react";

interface HomePageProps {
    filteredData: Recipe[];
    onDelete: (id: number) => void;
    favoriteIds: number[];
    onToggleFavorite: (id: number) => void;
    search: string;
    onChangeSearch: (text: string) => void;
    category: Category | undefined;
    onChangeCategory: (cat: Category | undefined) => void;
    resetFilter: () => void;
    searching: boolean;
}

const HomePage = ({ filteredData, onDelete, favoriteIds, onToggleFavorite, search, onChangeSearch, category, onChangeCategory, resetFilter, searching}: HomePageProps) => {

    //titre de l'onglet
    useEffect(() => {
          document.title = "MiamMiam"; 
    });
    
    return ( 
        <>
        <Stack sx={{direction:"column", alignItems:"center"}} >
        <SearchBar value={search} onChange={onChangeSearch} />
        { searching ? <Typography>Recherche...</ Typography> : <></> }
        </Stack>
          <CategoryFilter selectedCategory={category} onChange={onChangeCategory} />
          { filteredData.length < 2 ? <Typography>{filteredData.length} résultat</Typography> : <Typography>{filteredData.length} résultats</Typography>}
          {filteredData.length !== 0 ? 
            <RecipeList recipesData={filteredData} onDelete={onDelete} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite}/> : 
            
            <Stack direction="column" sx={{ display:"flex", alignItems: "center", pt: 3 }}>
              <Typography>Aucune recette ne correspond à votre recherche.</Typography>
              <Button size="small" onClick={resetFilter} sx={{ width: "300px" }}>Réinitialiser les filtres</Button>
            </Stack>
          }  
        </>
    ); 
}

export default HomePage;



