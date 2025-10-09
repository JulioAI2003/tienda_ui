import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ProductoPage } from "../pages/dashboard/ProductoPage";
import { VentasPage } from "../pages/dashboard/VentasPage";
import { VentasMensuales } from "../pages/dashboard/VentasMensuales";
import { IngresosPage } from "../pages/dashboard/IngresosPage";
import { UsuariosPage } from "../pages/dashboard/UsuariosPage";
import { PagosPage } from "../pages/dashboard/PagosPage";
import { LoginPage } from "../pages/auth/LoginPage";
import { RegisterPage } from "../pages/auth/RegisterPage";

export const AppRouter = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Rutas protegidas (dashboard) */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="inicio" element={<ProductoPage />} />
        <Route path="ingresos" element={<IngresosPage />} />
        <Route path="usuarios" element={<UsuariosPage />} />
        <Route path="pagos" element={<PagosPage />} />
        <Route path="ventas" element={<VentasPage />} />
        <Route path="ventas-mensuales" element={<VentasMensuales/>} />
        <Route index element={<Navigate to="inicio"/>} />
      </Route>

      {/* Redirección por defecto */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};
