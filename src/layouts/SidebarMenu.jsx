import React from "react";
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip,
  IconButton,
  Typography,
} from "@mui/material";
import {
  Home,
  ShoppingCart,
  AddBox,
  People,
  Payments,
  Logout,
  Menu as MenuIcon,
  MenuOpen as MenuOpenIcon,
  Money,
} from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const SidebarMenu = ({
  mobileOpen,
  handleDrawerToggle,
  handleCollapseToggle,
  isCollapsed,
  drawerWidth,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const userMenu = [
    { text: "Productos", icon: <Home />, path: "/dashboard/inicio" },
    { text: "Carrito", icon: <ShoppingCart />, path: "/dashboard/ventas" },
    {
      text: "Ventas Mensuales",
      icon: <Money />,
      path: "/dashboard/ventas-mensuales",
    },
    // { text: "Ingresos", icon: <AddBox />, path: "/dashboard/ingresos" },
  ];

  const adminMenu = [
    { text: "Usuarios", icon: <People />, path: "/dashboard/usuarios" },
    { text: "Pagos", icon: <Payments />, path: "/dashboard/pagos" },
  ];

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Box>
        {/* 🔹 Encabezado con botón hamburguesa */}
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: isCollapsed ? "center" : "space-between",
          }}
        >
          {!isCollapsed && (
            <Typography variant="h6" fontWeight="bold" color="primary">
              🛍️ Sistema
            </Typography>
          )}

          <IconButton
            color="primary"
            size="small"
            onClick={() => {
              // 📱 Si es móvil → cerrar completamente el sidebar
              if (window.innerWidth < 600) {
                handleDrawerToggle();
              } else {
                // 💻 Si es escritorio → colapsar / expandir
                handleCollapseToggle();
              }
            }}
          >
            {isCollapsed ? <MenuIcon /> : <MenuOpenIcon />}
          </IconButton>
        </Box>

        <Divider />

        {/* Menú principal solo para usuarios que no son admin*/}
        <List>
          {user?.role != "admin" && (
            <>
              {userMenu.map((item) => (
                <ListItem
                  key={item.text}
                  disablePadding
                  sx={{ display: "block" }}
                >
                  <Tooltip
                    title={isCollapsed ? item.text : ""}
                    placement="right"
                  >
                    <ListItemButton
                      sx={{
                        minHeight: 48,
                        justifyContent: isCollapsed ? "center" : "initial",
                        px: 2.5,
                      }}
                      onClick={() => navigate(item.path)}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: isCollapsed ? "auto" : 2,
                          justifyContent: "center",
                          color: "primary.main",
                        }}
                      >
                        {item.icon}
                      </ListItemIcon>
                      {!isCollapsed && <ListItemText primary={item.text} />}
                    </ListItemButton>
                  </Tooltip>
                </ListItem>
              ))}
            </>
          )}
          {/* menu solo para admminstradores */}
          {user?.role === "admin" && (
            <>
              <Divider sx={{ my: 1 }} />
              {adminMenu.map((item) => (
                <ListItem
                  key={item.text}
                  disablePadding
                  sx={{ display: "block" }}
                >
                  <Tooltip
                    title={isCollapsed ? item.text : ""}
                    placement="right"
                  >
                    <ListItemButton
                      sx={{
                        minHeight: 48,
                        justifyContent: isCollapsed ? "center" : "initial",
                        px: 2.5,
                      }}
                      onClick={() => navigate(item.path)}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: isCollapsed ? "auto" : 2,
                          justifyContent: "center",
                          color: "primary.main",
                        }}
                      >
                        {item.icon}
                      </ListItemIcon>
                      {!isCollapsed && <ListItemText primary={item.text} />}
                    </ListItemButton>
                  </Tooltip>
                </ListItem>
              ))}
            </>
          )}
        </List>
      </Box>

      {/* 🔹 Cerrar sesión */}
      <Box>
        <Divider />
        <Tooltip title={isCollapsed ? "Cerrar sesión" : ""} placement="right">
          <ListItemButton
            onClick={() => {
              logout();
              navigate("/login");
            }}
            sx={{
              justifyContent: isCollapsed ? "center" : "initial",
            }}
          >
            <ListItemIcon
              sx={{ color: "error.main", justifyContent: "center" }}
            >
              <Logout />
            </ListItemIcon>
            {!isCollapsed && <ListItemText primary="Cerrar sesión" />}
          </ListItemButton>
        </Tooltip>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
    >
      {/* Drawer móvil */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240 },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Drawer escritorio */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            transition: "width 0.3s",
            overflowX: "hidden",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};
