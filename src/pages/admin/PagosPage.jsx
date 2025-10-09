import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  IconButton,
  Chip,
  Grid,
  Card,
  CardContent,
  TextField,
  MenuItem,
} from "@mui/material";
import { CheckCircle, Block, EmojiEvents } from "@mui/icons-material";
import Swal from "sweetalert2";

export const PagosPage = () => {
  // Datos simulados
  const [pagos, setPagos] = useState([
    {
      id: 1,
      usuario: "Carlos López",
      monto: 50,
      fecha: "2025-10-01",
      estado: "pagado",
    },
    {
      id: 2,
      usuario: "Lucía Pérez",
      monto: 50,
      fecha: "2025-10-01",
      estado: "pendiente",
    },
    {
      id: 3,
      usuario: "María Torres",
      monto: 50,
      fecha: "2025-10-01",
      estado: "exonerado",
    },
  ]);

  const [filtroMes, setFiltroMes] = useState(new Date().getMonth() + 1);
  const [filtroAnio, setFiltroAnio] = useState(new Date().getFullYear());

  // Totales
  const totalPagado = pagos
    .filter((p) => p.estado === "pagado")
    .reduce((acc, p) => acc + p.monto, 0);

  const totalPendiente = pagos
    .filter((p) => p.estado === "pendiente")
    .reduce((acc, p) => acc + p.monto, 0);

  const totalExonerado = pagos
    .filter((p) => p.estado === "exonerado")
    .reduce((acc, p) => acc + p.monto, 0);

  const handleCambiarEstado = (id) => {
    const pago = pagos.find((p) => p.id === id);

    Swal.fire({
      title: "Cambiar estado",
      input: "select",
      inputOptions: {
        pagado: "✅ Pagado",
        pendiente: "⛔ Pendiente",
        exonerado: "🎁 Exonerado",
      },
      inputValue: pago.estado,
      showCancelButton: true,
      confirmButtonText: "Guardar",
      preConfirm: (nuevoEstado) => nuevoEstado,
    }).then((res) => {
      if (res.isConfirmed) {
        setPagos((prev) =>
          prev.map((p) => (p.id === id ? { ...p, estado: res.value } : p))
        );
        Swal.fire("Actualizado", "El estado del pago ha sido modificado.", "success");
      }
    });
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Encabezado */}
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        💳 Control de Pagos Mensuales
      </Typography>

      {/* Filtros */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              fullWidth
              label="Mes"
              value={filtroMes}
              onChange={(e) => setFiltroMes(Number(e.target.value))}
            >
              {[
                "Enero",
                "Febrero",
                "Marzo",
                "Abril",
                "Mayo",
                "Junio",
                "Julio",
                "Agosto",
                "Septiembre",
                "Octubre",
                "Noviembre",
                "Diciembre",
              ].map((mes, i) => (
                <MenuItem key={i + 1} value={i + 1}>
                  {mes}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              fullWidth
              label="Año"
              value={filtroAnio}
              onChange={(e) => setFiltroAnio(Number(e.target.value))}
            >
              {[2024, 2025, 2026].map((anio) => (
                <MenuItem key={anio} value={anio}>
                  {anio}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {/* Resumen */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ backgroundColor: "#e8f5e9" }}>
            <CardContent>
              <Typography variant="h6">Pagado</Typography>
              <Typography variant="h5" fontWeight="bold">
                S/. {totalPagado.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ backgroundColor: "#fff3e0" }}>
            <CardContent>
              <Typography variant="h6">Pendiente</Typography>
              <Typography variant="h5" fontWeight="bold">
                S/. {totalPendiente.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ backgroundColor: "#ede7f6" }}>
            <CardContent>
              <Typography variant="h6">Exonerado</Typography>
              <Typography variant="h5" fontWeight="bold">
                S/. {totalExonerado.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabla de pagos */}
      <Paper elevation={3} sx={{ borderRadius: 3 }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "white" }}>Usuario</TableCell>
                <TableCell sx={{ color: "white" }}>Monto (S/)</TableCell>
                <TableCell sx={{ color: "white" }}>Fecha</TableCell>
                <TableCell sx={{ color: "white" }}>Estado</TableCell>
                <TableCell sx={{ color: "white" }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pagos.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>{p.usuario}</TableCell>
                  <TableCell>{p.monto.toFixed(2)}</TableCell>
                  <TableCell>{p.fecha}</TableCell>
                  <TableCell>
                    <Chip
                      label={
                        p.estado === "pagado"
                          ? "Pagado"
                          : p.estado === "exonerado"
                          ? "Exonerado"
                          : "Pendiente"
                      }
                      color={
                        p.estado === "pagado"
                          ? "success"
                          : p.estado === "exonerado"
                          ? "secondary"
                          : "warning"
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleCambiarEstado(p.id)}
                    >
                      {p.estado === "exonerado" ? (
                        <EmojiEvents />
                      ) : p.estado === "pagado" ? (
                        <CheckCircle />
                      ) : (
                        <Block />
                      )}
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {pagos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No hay pagos registrados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};
