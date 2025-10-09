import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from "@mui/material";
import { BarcodeScanner } from "../../components/BarcodeScanner";
import { CarritoVenta } from "./components/CarritoVenta";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import Swal from "sweetalert2";

export const VentasPage = () => {
  const [productos, setProductos] = useState([
    { numero: "7750526002707", nombre: "Sublime", precio: 2.5 },
    { numero: "7750526001111", nombre: "Coca Cola 500ml", precio: 4 },
    { numero: "7750526003333", nombre: "Inka Kola 500ml", precio: 4 },
  ]);

  const [carrito, setCarrito] = useState([]);
  const [openManual, setOpenManual] = useState(false);
  const [manualData, setManualData] = useState({ numero: "", cantidad: 1 });

  // 🔹 Maneja lectura de código escaneado
  const handleScan = (codigo) => {
    agregarProducto(codigo, 1);
  };

  // 🔹 Agregar producto al carrito
  const agregarProducto = (codigo, cantidad = 1) => {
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
        return prev.map((item) =>
          item.numero === codigo
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        );
      } else {
        Swal.fire({
          icon: "success",
          title: "Producto agregado",
          text: `${producto.nombre} añadido al carrito.`,
          timer: 1000,
          showConfirmButton: false,
        });
        return [...prev, { ...producto, cantidad }];
      }
    });
  };

  // 🔹 Confirmar venta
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

    console.log("Venta registrada:", carrito);
    setCarrito([]);
  };

  // 🔹 Guardar producto manualmente
  const handleGuardarManual = () => {
    if (!manualData.numero || manualData.cantidad <= 0) {
      Swal.fire("Error", "Debe ingresar un código y cantidad válidos.", "error");
      return;
    }

    agregarProducto(manualData.numero, Number(manualData.cantidad));
    setOpenManual(false);
    setManualData({ numero: "", cantidad: 1 });
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 🏷️ Encabezado */}
      <Typography
        variant="h4"
        fontWeight="bold"
        textAlign="center"
        sx={{ mb: 4, color: "primary.main" }}
      >
        🛒 Carrito de Ventas
      </Typography>

      <Paper sx={{ p: 2, mb: 3, textAlign: "center" }}>
        <Typography variant="subtitle1" gutterBottom>
          Escanea un producto o agrégalo manualmente
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 2 }}>
          <Button
            variant="contained"
            startIcon={<AddShoppingCartIcon />}
            color="primary"
            onClick={() => setOpenManual(true)}
          >
            Agregar manualmente
          </Button>

          <Button
            variant="outlined"
            startIcon={<QrCodeScannerIcon />}
            color="secondary"
            onClick={() => Swal.fire("Modo escáner activo", "Apunta la cámara al código", "info")}
          >
            Escanear
          </Button>
        </Box>

        <BarcodeScanner onDetected={handleScan} />
      </Paper>

      <CarritoVenta carrito={carrito} setCarrito={setCarrito} />

      <Box sx={{ textAlign: "right", mt: 2 }}>
        <Button variant="contained" color="success" onClick={handleConfirmarVenta}>
          Confirmar Venta
        </Button>
      </Box>

      {/* 🔹 Modal para agregar manualmente */}
      <Dialog open={openManual} onClose={() => setOpenManual(false)}>
        <DialogTitle>Agregar producto manualmente</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            label="Producto"
            value={manualData.numero}
            onChange={(e) => setManualData({ ...manualData, numero: e.target.value })}
            margin="dense"
          >
            {productos.map((p) => (
              <MenuItem key={p.numero} value={p.numero}>
                {p.nombre} - S/. {p.precio}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Cantidad"
            type="number"
            margin="dense"
            value={manualData.cantidad}
            onChange={(e) =>
              setManualData({ ...manualData, cantidad: Number(e.target.value) })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenManual(false)}>Cancelar</Button>
          <Button variant="contained" onClick={handleGuardarManual}>
            Agregar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
