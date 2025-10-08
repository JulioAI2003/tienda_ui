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
import { BarcodeScanner } from "./BarcodeScanner"; // Asegúrate que la ruta sea correcta

export const RegistrarProductoModal = ({ open, onClose }) => {
  const [modo, setModo] = useState(null); // 'manual' | 'escanear' | null
  const [scanned, setScanned] = useState(false);
  const [formData, setFormData] = useState({ nombre: "", precio: "", numero: "" });

  const handleModoChange = (event, newModo) => {
    if (newModo) {
      setModo(newModo);
      setScanned(false);
      setFormData((f) => ({ ...f, numero: "" }));
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleScanDetected = (code) => {
    // evitar múltiples detecciones seguidas
    if (scanned) return;
    setScanned(true);
    setFormData((f) => ({ ...f, numero: code }));
    // Swal.fire("Código detectado", `Se ingresó: ${code}`, "success");
  };

  const handleGuardar = () => {
    // validación básica
    if (!formData.nombre || !formData.precio || !formData.numero) {
      Swal.fire("Campos incompletos", "Completa nombre, precio y código.", "warning");
      return;
    }

    // Aquí harías el POST al backend. Simulamos:
    console.log("Producto guardado:", formData);

    Swal.fire({
      icon: "success",
      title: "Producto registrado",
      text: `${formData.nombre} ha sido guardado.`,
      confirmButtonColor: "#1976d2",
    });

    // reset y cerrar
    setModo(null);
    setScanned(false);
    setFormData({ nombre: "", precio: "", numero: "" });
    onClose();
  };

  const handleClose = () => {
    // limpiar estado antes de cerrar
    setModo(null);
    setScanned(false);
    setFormData({ nombre: "", precio: "", numero: "" });
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Registrar Producto</DialogTitle>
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

                {/* Mostrar el escáner mientras no se haya detectado algo */}
                {!scanned ? (
                  <BarcodeScanner onDetected={handleScanDetected} />
                ) : (
                  <Box sx={{ textAlign: "center", mb: 2 }}>
                    <Typography sx={{ mb: 1 }}>
                      Código detectado: <strong>{formData.numero}</strong>
                    </Typography>
                    <Button size="small" onClick={() => setScanned(false)}>
                      Escanear de nuevo
                    </Button>
                  </Box>
                )}
              </>
            )}

            <TextField
              fullWidth
              margin="normal"
              label="Nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Precio"
              name="precio"
              type="number"
              value={formData.precio}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Código (Número)"
              name="numero"
              value={formData.numero}
              onChange={handleInputChange}
            />
          </Box>
        )}
      </DialogContent>

      {modo && (
        <DialogActions>
          <Button onClick={() => { setModo(null); setScanned(false); }}>Volver</Button>
          <Button variant="contained" onClick={handleGuardar}>
            Guardar
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
};
