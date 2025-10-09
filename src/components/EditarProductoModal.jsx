import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  TextField,
} from "@mui/material";
import Swal from "sweetalert2";

export const EditarProductoModal = ({ open, onClose, producto }) => {
  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    numero: "",
  });

  useEffect(() => {
    if (producto) {
      setFormData({
        nombre: producto.nombre,
        precio: producto.precio,
        numero: producto.codigo,
      });
    }
  }, [producto]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGuardar = () => {
    if (!formData.nombre || !formData.precio || !formData.numero) {
      Swal.fire("Campos incompletos", "Completa todos los campos.", "warning");
      return;
    }

    // Aquí podrías hacer un PUT al backend
    console.log("Producto actualizado:", formData);

    Swal.fire({
      icon: "success",
      title: "Producto actualizado",
      text: `${formData.nombre} ha sido modificado correctamente.`,
      confirmButtonColor: "#1976d2",
    });

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Editar Producto</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <TextField
            fullWidth
            margin="normal"
            label="Nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Precio"
            name="precio"
            type="number"
            value={formData.precio}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Código (Número)"
            name="numero"
            value={formData.numero}
            onChange={handleChange}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={handleGuardar}>
          Guardar cambios
        </Button>
      </DialogActions>
    </Dialog>
  );
};
