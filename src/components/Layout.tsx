import type { ReactNode } from "react";
import logo from "../assets/miammiam.png";
import { AppBar, Box, Button, Container, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import { Block, Favorite } from "@mui/icons-material";
import { NavLink, Outlet } from "react-router";

interface Layout {
  favoriteCount: number;
}

const Layout = ({favoriteCount}: Layout) => {
  return (
    <div className="page">
      <header>
        <img src={logo} alt="Logo miammiam" style={{ width: "100%", objectFit: "cover", maxHeight: 300}} />
        <AppBar position="static">
          <Toolbar variant="dense" >
            <IconButton edge="start" color="inherit"><MenuIcon/></IconButton>
            <Typography variant="h6" >MiamMiam</Typography>
            <Button component={NavLink} to="/" end color="inherit">Recettes</Button>
            <Button component={NavLink} to="/recipes/new" color="inherit">Ajouter</Button>
            <Box sx={{ flexGrow: 1 }} />
              <Typography variant="body1"><Favorite /> {favoriteCount}</Typography>
          </Toolbar>
        </AppBar>
      </header>
      <main>
        <Container>
          <Outlet />
        </Container>
      </main>
      <Box sx={{ textAlign: "center", p: 2}}>
        <footer>&copy; 2026 MiamMiam</footer>  
      </Box>
    </div>
  )
}

export default Layout;