import React, { useState } from "react";
import { Box, CssBaseline, Toolbar } from "@mui/material";
import { SidebarMenu } from "./SidebarMenu";
import { TopBar } from "./TopBar";
import { Outlet } from "react-router-dom";

const expandedWidth = 240;
const collapsedWidth = 70;

export const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleCollapseToggle = () => setIsCollapsed(!isCollapsed);

  const drawerWidth = isCollapsed ? collapsedWidth : expandedWidth;

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <TopBar drawerWidth={drawerWidth} handleDrawerToggle={handleDrawerToggle} />

      <SidebarMenu
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        handleCollapseToggle={handleCollapseToggle}
        isCollapsed={isCollapsed}
        drawerWidth={drawerWidth}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
          backgroundColor: "#f5f6fa",
          minHeight: "100vh",
          transition: "all 0.3s ease-in-out",
        }}
      >
        {/* <Toolbar /> */}
        <Outlet />
      </Box>
    </Box>
  );
};
