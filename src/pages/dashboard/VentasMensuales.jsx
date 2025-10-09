import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  MenuItem,
  TextField,
  Grid,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export const VentasMensuales = () => {
  const [ventas, setVentas] = useState([]);
  const [filtroMes, setFiltroMes] = useState("10");
  const [filtroProducto, setFiltroProducto] = useState("");
  const [filtroAnio, setFiltroAnio] = useState("2025");
  const [productos, setProductos] = useState([
    "Sublime",
    "Coca Cola",
    "Inka Kola",
  ]);

  // 🔹 Simulación de datos
  useEffect(() => {
    const mockVentas = [
      { fecha: "2025-09-15", producto: "Sublime", cantidad: 10, total: 25 },
      { fecha: "2025-09-20", producto: "Coca Cola", cantidad: 8, total: 32 },
      { fecha: "2025-10-01", producto: "Sublime", cantidad: 5, total: 12.5 },
      { fecha: "2025-10-02", producto: "Coca Cola", cantidad: 3, total: 12 },
      { fecha: "2025-10-05", producto: "Inka Kola", cantidad: 4, total: 16 },
    ];

    const filtradas = mockVentas.filter((v) => {
      const mesVenta = new Date(v.fecha).getMonth() + 1;
      const anioVenta = new Date(v.fecha).getFullYear();
      return (
        mesVenta === Number(filtroMes) &&
        anioVenta === Number(filtroAnio) &&
        (!filtroProducto || v.producto === filtroProducto)
      );
    });

    setVentas(filtradas);
  }, [filtroMes,filtroAnio, filtroProducto]);

  // 🔹 Agrupar por producto para gráfico circular
  const dataPie = productos.map((p) => {
    const total = ventas
      .filter((v) => v.producto === p)
      .reduce((acc, v) => acc + v.total, 0);
    return { name: p, value: total };
  });

  // 🔹 Agrupar por mes para gráfico de barras
  const dataBar = [
    { mes: "Enero", total: 120 },
    { mes: "Febrero", total: 80 },
    { mes: "Marzo", total: 160 },
    { mes: "Abril", total: 140 },
    { mes: "Mayo", total: 110 },
    { mes: "Junio", total: 130 },
    { mes: "Julio", total: 170 },
    { mes: "Agosto", total: 150 },
    { mes: "Septiembre", total: 190 },
    { mes: "Octubre", total: 230 },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        📊 Dashboard de Ventas
      </Typography>

      {/* 🔹 Filtros */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="Selecciona el mes"
              value={filtroMes}
              onChange={(e) => setFiltroMes(e.target.value)}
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
          <Grid item xs={12} sm={4}>
            <TextField
              select
              fullWidth
              label="Año"
              value={filtroAnio}
              onChange={(e) => setFiltroAnio(e.target.value)}
            >
              {[2023, 2024, 2025].map((anio) => (
                <MenuItem key={anio} value={anio}>
                  {anio}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="Filtrar por producto"
              value={filtroProducto}
              onChange={(e) => setFiltroProducto(e.target.value)}
            >
              <MenuItem value="">Todos</MenuItem>
              {productos.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {/* 🔹 Gráficos */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Ventas por mes
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dataBar}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#1976d2" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Ventas por producto (mes actual)
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dataPie}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: S/.${value}`}
                >
                  {dataPie.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* 🔹 Tabla de detalle */}
      <Paper sx={{ mt: 4, p: 2 }}>
        <Typography variant="subtitle1" gutterBottom>
          Detalle de ventas ({ventas.length})
        </Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Fecha</TableCell>
              <TableCell>Producto</TableCell>
              <TableCell>Cantidad</TableCell>
              <TableCell>Total (S/.)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {ventas.map((v, i) => (
              <TableRow key={i}>
                <TableCell>{v.fecha}</TableCell>
                <TableCell>{v.producto}</TableCell>
                <TableCell>{v.cantidad}</TableCell>
                <TableCell>{v.total.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};
