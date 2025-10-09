import React, { useState } from "react";
import {
  Box,
  Button,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
} from "@mui/material";
import { Add, Inventory2, Edit } from "@mui/icons-material";
import { RegistrarProductoModal } from "../../components/RegistrarProductoModal";
import { AgregarStockModal } from "../../components/AgregarStockModal";
import { EditarProductoModal } from "../../components/EditarProductoModal";

export const ProductoPage = () => {
  const [openRegistro, setOpenRegistro] = useState(false);
  const [openStock, setOpenStock] = useState(false);
  const [openEditar, setOpenEditar] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const [productos] = useState([
    { id: 1, codigo: "001", nombre: "Laptop HP", precio: 2500, stock: 5 },
    { id: 2, codigo: "002", nombre: "Mouse Logitech", precio: 80, stock: 30 },
  ]);

  const handleEditar = (producto) => {
    setProductoSeleccionado(producto);
    setOpenEditar(true);
  };

  return (
    <Box sx={{ p: 2 }}>
      {/* 🏷️ Encabezado */}
      <Typography
        variant="h4"
        fontWeight="bold"
        textAlign="center"
        sx={{ mb: 4, color: "primary.main" }}
      >
        Lista de Productos
      </Typography>

      {/* 🔘 Botones de acción */}
      <Box display="flex" justifyContent="center" gap={2} mb={3} flexWrap="wrap">
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenRegistro(true)}
        >
          Registrar producto
        </Button>
        <Button
          variant="outlined"
          startIcon={<Inventory2 />}
          onClick={() => setOpenStock(true)}
        >
          Agregar stock
        </Button>
      </Box>

      {/* 📋 Tabla de productos */}
      <Paper
        elevation={4}
        sx={{
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "white" }}>Código</TableCell>
                <TableCell sx={{ color: "white" }}>Nombre</TableCell>
                <TableCell sx={{ color: "white" }}>Precio</TableCell>
                <TableCell sx={{ color: "white" }}>Stock</TableCell>
                <TableCell sx={{ color: "white" }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {productos.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>{p.codigo}</TableCell>
                  <TableCell>{p.nombre}</TableCell>
                  <TableCell>S/ {p.precio.toFixed(2)}</TableCell>
                  <TableCell>{p.stock}</TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleEditar(p)}
                    >
                      <Edit />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {productos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No hay productos registrados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* 🪄 Modales */}
      <RegistrarProductoModal
        open={openRegistro}
        onClose={() => setOpenRegistro(false)}
      />
      <AgregarStockModal
        open={openStock}
        onClose={() => setOpenStock(false)}
      />

      {/* 🧩 Modal de Edición */}
      {openEditar && (
        <EditarProductoModal
          open={openEditar}
          onClose={() => setOpenEditar(false)}
          producto={productoSeleccionado}
        />
      )}
    </Box>
  );
};
