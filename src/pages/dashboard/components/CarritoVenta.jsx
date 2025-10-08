import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  TextField,
} from "@mui/material";
import { Delete } from "@mui/icons-material";

export const CarritoVenta = ({ carrito, actualizarCantidad, eliminarProducto }) => {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Producto</TableCell>
          <TableCell align="center">Cantidad</TableCell>
          <TableCell align="right">Precio</TableCell>
          <TableCell align="right">Subtotal</TableCell>
          <TableCell></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {carrito.map((item) => (
          <TableRow key={item.codigo}>
            <TableCell>{item.nombre}</TableCell>
            <TableCell align="center">
              <TextField
                type="number"
                value={item.cantidad}
                onChange={(e) =>
                  actualizarCantidad(item.codigo, Number(e.target.value))
                }
                size="small"
                inputProps={{ min: 1, style: { textAlign: "center", width: "60px" } }}
              />
            </TableCell>
            <TableCell align="right">S/ {item.precio.toFixed(2)}</TableCell>
            <TableCell align="right">
              S/ {(item.precio * item.cantidad).toFixed(2)}
            </TableCell>
            <TableCell align="center">
              <IconButton color="error" onClick={() => eliminarProducto(item.codigo)}>
                <Delete />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
