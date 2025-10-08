import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  TextField,
  ToggleButtonGroup,
  ToggleButton,
  Typography,
} from "@mui/material";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import EditNoteIcon from "@mui/icons-material/EditNote";
import Swal from "sweetalert2";
import { BarcodeScanner } from "./BarcodeScanner";

export const AgregarStockModal = ({ open, onClose }) => {
  const [modo, setModo] = useState(null);
  const [formData, setFormData] = useState({ codigo: "", cantidad: "" });

  const handleModoChange = (event, newModo) => {
    if (newModo) setModo(newModo);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGuardar = () => {
    if (!formData.codigo || !formData.cantidad) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Por favor ingresa el código y la cantidad.",
        confirmButtonColor: "#1976d2",
      });
      return;
    }

    // Simulamos el envío al backend
    console.log("Stock agregado:", formData);

    Swal.fire({
      icon: "success",
      title: "Stock actualizado",
      text: `Se agregaron ${formData.cantidad} unidades al producto ${formData.codigo}`,
      confirmButtonColor: "#1976d2",
    });

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Agregar Stock</DialogTitle>
      <DialogContent>
        {!modo ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <ToggleButtonGroup
              exclusive
              onChange={handleModoChange}
              aria-label="modo de registro"
            >
              <ToggleButton value="manual">
                <EditNoteIcon sx={{ mr: 1 }} /> Manual
              </ToggleButton>
              <ToggleButton value="escanear">
                <QrCodeScannerIcon sx={{ mr: 1 }} /> Escanear
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        ) : (
          <Box sx={{ mt: 3 }}>
            {modo === "escanear" && (
              <>
                <Typography variant="subtitle1" sx={{ mb: 1 }}>
                  Escanea el código del producto:
                </Typography>
                <BarcodeScanner
                  onDetected={(code) =>
                    setFormData({ ...formData, codigo: code })
                  }
                />
              </>
            )}

            <TextField
              fullWidth
              margin="normal"
              label="Código del producto"
              name="codigo"
              value={formData.codigo}
              onChange={handleInputChange}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Cantidad a agregar"
              name="cantidad"
              type="number"
              value={formData.cantidad}
              onChange={handleInputChange}
            />
          </Box>
        )}
      </DialogContent>

      {modo && (
        <DialogActions>
          <Button onClick={() => setModo(null)}>Volver</Button>
          <Button variant="contained" onClick={handleGuardar}>
            Guardar
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
};
