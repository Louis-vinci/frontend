import Layout from "./components/Layout";
import { createTheme, CssBaseline, ThemeProvider} from "@mui/material";
import { useEffect, useState } from "react";
import type { Category } from "./models/category";
import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import AddRecipePage from "./pages/addRecipePage";
import { useRecipes } from "./hooks/useRecipes";
import { useFavorites } from "./hooks/useFavorites";

const theme = createTheme({ palette: { primary: { main: "#e65100"}}});

const App = () => {
  const { recipesData, deleteRecipe, addRecipe } = useRecipes();

  const githubchange = true;

  //searchbar
  const [ search, setSearch ] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const onChangeSearch = (text: string) => {
    setSearch(text);
  }
  //categoryFilter
  const [ category, setCategory ] = useState<Category | undefined>(undefined);
  const onChangeCategory = (cat: Category | undefined) => {
    setCategory(cat);
  }

  //resultats final des filtres
  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedQuery(search), 300);
    return () => clearTimeout(timeoutId);
  }, [search] );

  const ListRecipe = recipesData.filter( (recipe) => ((recipe.title.toLowerCase().includes(debouncedQuery.toLowerCase()) 
                      || recipe.description.toLowerCase().includes(debouncedQuery.toLowerCase())))
                      && ( category ? recipe.categoryId === category.id : true));

  const resetFilter = () => {
    setSearch("");
    setCategory(undefined);
  }

  //Affiché Recherche... tant que le texte tapé et le texte recherché son different
  const searching: boolean = debouncedQuery !== search;

  //les favoris
  const { favoriteIds, toggleFavorite, isFavorite } = useFavorites();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
        <BrowserRouter>
          <Routes>
            <Route element={<Layout favoriteCount={favoriteIds.length} />} >
              <Route path="/" element={<HomePage filteredData={ListRecipe} onDelete={deleteRecipe} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} searching={searching}
              search={search} onChangeSearch={onChangeSearch} category={category} onChangeCategory={onChangeCategory} resetFilter={resetFilter} />}/>
              <Route path="/recipes/new" element={<AddRecipePage onAdd={addRecipe} />}/>
              <Route path="/recipes/:id" element={<RecipeDetailPage recipes={recipesData} onDelete={deleteRecipe} />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
    </ThemeProvider>
    )
  };

export default App;
