import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

// Simulación de GET /api/ventas?month=actual
const ventasMock = [
  { id: 1, producto: "Sublime", cantidad: 3, total: 7.5, fecha: "2025-10-08" },
  { id: 2, producto: "Coca Cola 500ml", cantidad: 2, total: 8.0, fecha: "2025-10-08" },
  { id: 3, producto: "Paneton D'Onofrio", cantidad: 1, total: 25.0, fecha: "2025-10-07" },
];

export const VentasMensuales = () => {
  const [ventas, setVentas] = useState([]);

  useEffect(() => {
    // Simulamos una llamada a la API
    setTimeout(() => {
      setVentas(ventasMock);
    }, 500);
  }, []);

  const totalMes = ventas.reduce((acc, v) => acc + v.total, 0);

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        📈 Ventas del Mes
      </Typography>

      <Paper sx={{ p: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Producto</TableCell>
              <TableCell align="center">Cantidad</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell align="center">Fecha</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {ventas.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.producto}</TableCell>
                <TableCell align="center">{v.cantidad}</TableCell>
                <TableCell align="right">S/ {v.total.toFixed(2)}</TableCell>
                <TableCell align="center">{v.fecha}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Typography variant="h6" align="right" sx={{ mt: 2 }}>
          Total mensual: <strong>S/ {totalMes.toFixed(2)}</strong>
        </Typography>
      </Paper>
    </Box>
  );
};
