import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import Swal from "sweetalert2";
import { CarritoVenta } from "./components/CarritoVenta";


// Simulamos productos registrados (normalmente esto vendría del backend)
const productosMock = [
  { codigo: "12345", nombre: "Chocolate Sublime", precio: 2.5 },
  { codigo: "67890", nombre: "Gaseosa Coca Cola 500ml", precio: 4.0 },
  { codigo: "54321", nombre: "Paneton D'Onofrio", precio: 25.0 },
];

export const VentasPage = () => {
  const [codigo, setCodigo] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [total, setTotal] = useState(0);

  const buscarProducto = () => {
    const producto = productosMock.find((p) => p.codigo === codigo.trim());

    if (!producto) {
      Swal.fire("No encontrado", "El producto no existe", "warning");
      return;
    }

    const existe = carrito.find((item) => item.codigo === producto.codigo);
    if (existe) {
      Swal.fire("Ya agregado", "Este producto ya está en el carrito", "info");
      return;
    }

    const nuevoCarrito = [...carrito, { ...producto, cantidad: 1 }];
    setCarrito(nuevoCarrito);
    actualizarTotal(nuevoCarrito);
    setCodigo("");
  };

  const actualizarCantidad = (codigo, cantidad) => {
    const nuevoCarrito = carrito.map((item) =>
      item.codigo === codigo ? { ...item, cantidad } : item
    );
    setCarrito(nuevoCarrito);
    actualizarTotal(nuevoCarrito);
  };

  const eliminarProducto = (codigo) => {
    const nuevoCarrito = carrito.filter((item) => item.codigo !== codigo);
    setCarrito(nuevoCarrito);
    actualizarTotal(nuevoCarrito);
  };

  const actualizarTotal = (carritoActual) => {
    const total = carritoActual.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );
    setTotal(total);
  };

  const confirmarVenta = () => {
    if (carrito.length === 0) {
      Swal.fire("Vacío", "No hay productos en el carrito", "info");
      return;
    }

    Swal.fire({
      title: "Confirmar venta",
      text: `Total: S/ ${total.toFixed(2)}`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, registrar",
      cancelButtonText: "Cancelar",
    }).then((res) => {
      if (res.isConfirmed) {
        // Simulamos el POST /api/ventas
        console.log("Venta registrada:", carrito);

        Swal.fire("Éxito", "La venta fue registrada correctamente", "success");
        setCarrito([]);
        setTotal(0);
      }
    });
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        🛒 Registro de Ventas
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box display="flex" gap={2} alignItems="center">
          <TextField
            label="Código del producto"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && buscarProducto()}
            fullWidth
          />
          <Button variant="contained" onClick={buscarProducto}>
            Buscar
          </Button>
        </Box>
      </Paper>

      <CarritoVenta
        carrito={carrito}
        actualizarCantidad={actualizarCantidad}
        eliminarProducto={eliminarProducto}
      />

      <Divider sx={{ my: 2 }} />

      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Total: S/ {total.toFixed(2)}</Typography>
        <Button
          variant="contained"
          color="success"
          onClick={confirmarVenta}
          disabled={carrito.length === 0}
        >
          Confirmar venta
        </Button>
      </Box>
    </Box>
  );
};
