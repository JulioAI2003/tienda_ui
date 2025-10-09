import React, { useState } from "react";
import { Box, Button, Typography, Paper } from "@mui/material";
import { BarcodeScanner } from "../../components/BarcodeScanner";
import { CarritoVenta } from "./components/CarritoVenta";
import Swal from "sweetalert2";

export const VentasPage = () => {
  const [productos, setProductos] = useState([
    { numero: "7750526002707", nombre: "Sublime", precio: 2.5 },
    { numero: "7750526001111", nombre: "Coca Cola 500ml", precio: 4 },
    { numero: "7750526003333", nombre: "Inka Kola 500ml", precio: 4 },
  ]);

  const [carrito, setCarrito] = useState([]);

  const handleScan = (codigo) => {
    const producto = productos.find((p) => p.numero === codigo);

    if (!producto) {
      Swal.fire({
        icon: "error",
        title: "Producto no encontrado",
        text: `El código ${codigo} no está registrado.`,
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    setCarrito((prev) => {
      const existente = prev.find((item) => item.numero === codigo);
      if (existente) {
        // Incrementar cantidad
        return prev.map((item) =>
          item.numero === codigo
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        // Agregar nuevo producto
        Swal.fire({
          icon: "success",
          title: "Producto agregado",
          text: `${producto.nombre} añadido al carrito.`,
          timer: 1000,
          showConfirmButton: false,
        });
        return [...prev, { ...producto, cantidad: 1 }];
      }
    });
  };

  const handleConfirmarVenta = () => {
    if (carrito.length === 0) {
      Swal.fire("Carrito vacío", "Agrega productos antes de vender.", "warning");
      return;
    }

    const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

    Swal.fire({
      icon: "success",
      title: "Venta confirmada",
      html: `<b>Total: S/. ${total.toFixed(2)}</b>`,
      confirmButtonText: "Aceptar",
    });

    // Simulación de POST /api/ventas
    console.log("Venta registrada:", carrito);
    setCarrito([]);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        🛒 Ventas
      </Typography>

      <Paper sx={{ p: 2, mb: 3, textAlign: "center" }}>
        <Typography variant="subtitle1" gutterBottom>
          Escanea un producto
        </Typography>
        <BarcodeScanner onDetected={handleScan} />
      </Paper>

      <CarritoVenta carrito={carrito} setCarrito={setCarrito} />

      <Box sx={{ textAlign: "right", mt: 2 }}>
        <Button variant="contained" color="success" onClick={handleConfirmarVenta}>
          Confirmar Venta
        </Button>
      </Box>
    </Box>
  );
};
