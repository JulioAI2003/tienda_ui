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
  Button,
  IconButton,
  Chip,
} from "@mui/material";
import { Add, Edit, Block, CheckCircle } from "@mui/icons-material";
import Swal from "sweetalert2";

export const UsuariosPage = () => {
  const [usuarios, setUsuarios] = useState([
    {
      id: 1,
      nombres: "Carlos",
      apellidos: "López",
      correo: "carlos@mail.com",
      celular: "987654321",
      monto: 50,
      estado: "activo",
      fechaAlta: "2024-06-01",
    },
    {
      id: 2,
      nombres: "Lucía",
      apellidos: "Pérez",
      correo: "lucia@mail.com",
      celular: "912345678",
      monto: 60,
      estado: "inactivo",
      fechaAlta: "2024-07-10",
    },
  ]);

  const handleToggleEstado = (id) => {
    setUsuarios((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, estado: u.estado === "activo" ? "inactivo" : "activo" }
          : u
      )
    );
  };

  const handleNuevoUsuario = () => {
    Swal.fire({
      title: "Registrar nuevo usuario",
      html: `
        <input id="nombres" class="swal2-input" placeholder="Nombres" />
        <input id="apellidos" class="swal2-input" placeholder="Apellidos" />
        <input id="correo" class="swal2-input" placeholder="Correo electrónico" />
        <input id="celular" class="swal2-input" placeholder="Número de celular" />
        <input id="monto" type="number" class="swal2-input" placeholder="Monto mensual (S/)" />
      `,
      confirmButtonText: "Guardar",
      focusConfirm: false,
      preConfirm: () => {
        const nombres = document.getElementById("nombres").value;
        const apellidos = document.getElementById("apellidos").value;
        const correo = document.getElementById("correo").value;
        const celular = document.getElementById("celular").value;
        const monto = document.getElementById("monto").value;

        if (!nombres || !apellidos || !correo || !celular || !monto) {
          Swal.showValidationMessage("Completa todos los campos");
        }
        return { nombres, apellidos, correo, celular, monto };
      },
    }).then((res) => {
      if (res.isConfirmed) {
        const nuevo = {
          id: usuarios.length + 1,
          ...res.value,
          monto: parseFloat(res.value.monto),
          estado: "activo",
          fechaAlta: new Date().toISOString().split("T")[0],
        };
        setUsuarios([...usuarios, nuevo]);
        Swal.fire("Usuario registrado", `${res.value.nombres} agregado correctamente`, "success");
      }
    });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight="bold">
          👥 Usuarios del sistema
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={handleNuevoUsuario}>
          Nuevo usuario
        </Button>
      </Box>

      <Paper elevation={3} sx={{ borderRadius: 3 }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "white" }}>Nombres</TableCell>
                <TableCell sx={{ color: "white" }}>Apellidos</TableCell>
                <TableCell sx={{ color: "white" }}>Correo</TableCell>
                <TableCell sx={{ color: "white" }}>Celular</TableCell>
                <TableCell sx={{ color: "white" }}>Monto (S/)</TableCell>
                <TableCell sx={{ color: "white" }}>Fecha Alta</TableCell>
                <TableCell sx={{ color: "white" }}>Estado</TableCell>
                <TableCell sx={{ color: "white" }}>Acciones</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {usuarios.map((u) => (
                <TableRow key={u.id} hover>
                  <TableCell>{u.nombres}</TableCell>
                  <TableCell>{u.apellidos}</TableCell>
                  <TableCell>{u.correo}</TableCell>
                  <TableCell>{u.celular}</TableCell>
                  <TableCell>{u.monto.toFixed(2)}</TableCell>
                  <TableCell>{u.fechaAlta}</TableCell>
                  <TableCell>
                    <Chip
                      label={u.estado === "activo" ? "Activo" : "Inactivo"}
                      color={u.estado === "activo" ? "success" : "error"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      color={u.estado === "activo" ? "error" : "success"}
                      onClick={() => handleToggleEstado(u.id)}
                    >
                      {u.estado === "activo" ? <Block /> : <CheckCircle />}
                    </IconButton>
                    <IconButton color="primary">
                      <Edit />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {usuarios.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No hay usuarios registrados.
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
