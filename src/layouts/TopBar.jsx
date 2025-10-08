import React from "react";
import { AppBar, Toolbar, Typography, IconButton, Avatar, Tooltip } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useAuth } from "../context/AuthContext";

export const TopBar = ({ drawerWidth, handleDrawerToggle }) => {
  const { user } = useAuth();

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
        background: "linear-gradient(90deg, #1976d2, #42a5f5)",
        boxShadow: "0 3px 5px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <Toolbar>
        {/* 🔹 Botón hamburguesa solo visible en móvil */}
        <IconButton
          color="inherit"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Panel de {user?.role === "admin" ? "Administrador" : "Usuario"}
        </Typography>

        <Tooltip title={user?.email || ""}>
          <Avatar sx={{ bgcolor: "white", color: "primary.main" }}>
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </Avatar>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
};
