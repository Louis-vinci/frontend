import { Button, Stack, Typography } from "@mui/material"
import { useEffect } from "react";
import { Link } from "react-router";

const NotFoundPage = () => {

    //titre de l'onglet
    useEffect(() => {
        document.title = "MiamMiam"; 
    });

    return (
        <Stack>
            <Typography variant="h4" component="h1" >Page introuvable</Typography>
            <Button component={Link} to="/" >Retour aux recettes</Button>
        </Stack>
    );
}

export default NotFoundPage;