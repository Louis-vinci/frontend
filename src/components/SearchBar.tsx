import { InputBase, Stack, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search"

interface SearchBarProps {
    value: string;
    onChange: (texte: string) => void;
}

const SearchBar = ({ value, onChange}: SearchBarProps) => {
    return (
        <Stack direction="row" spacing={1} sx={{ justifyContent: "center", alignItems: "center", mx: "200px", pt: 5}}>
        <SearchIcon />
        <InputBase type="search" placeholder="Rechercher..." value={value} onChange={(event) => onChange(event.target.value)} 
        sx={{ backgroundColor: "white", borderColor: "black",  border: "1px solid", borderRadius: 2, width: "700px", height: "30px", p: 2}} 
        ></InputBase>
        </Stack>
    );
}

export default SearchBar;