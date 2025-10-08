import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { PersonAdd, Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Swal from "sweetalert2";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    repeatPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.repeatPassword) {
      Swal.fire("Campos vacíos", "Completa todos los campos.", "warning");
      return;
    }

    if (form.password !== form.repeatPassword) {
      Swal.fire("Error", "Las contraseñas no coinciden.", "error");
      return;
    }

    register(form);
    Swal.fire("Registro exitoso", "Ahora puedes iniciar sesión.", "success");
    navigate("/login");
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #42a5f5, #64b5f6)",
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: 5,
          borderRadius: 4,
          width: "100%",
          textAlign: "center",
          backgroundColor: "white",
        }}
      >
        <Box display="flex" justifyContent="center" mb={2}>
          <PersonAdd sx={{ fontSize: 40, color: "#1976d2" }} />
        </Box>

        <Typography variant="h5" fontWeight="bold" mb={3}>
          Crear Cuenta
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Nombre completo"
            name="name"
            value={form.name}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Correo electrónico"
            name="email"
            value={form.email}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Contraseña"
            name="password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Repetir contraseña"
            name="repeatPassword"
            type={showPassword ? "text" : "password"}
            value={form.repeatPassword}
            onChange={handleChange}
            margin="normal"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ mt: 3, py: 1.2, fontWeight: "bold" }}
          >
            Registrarme
          </Button>

          <Typography mt={3} fontSize={14}>
            ¿Ya tienes una cuenta?{" "}
            <Button onClick={() => navigate("/login")}>Inicia sesión</Button>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};
