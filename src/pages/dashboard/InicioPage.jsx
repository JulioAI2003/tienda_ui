import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { Add, Inventory2, CameraAlt, Edit } from "@mui/icons-material";
import Swal from "sweetalert2";
import { BrowserMultiFormatReader } from "@zxing/browser";

export const InicioPage = () => {
  const [productos, setProductos] = useState([
    { id: 1, nombre: "Sublime", precio: 2.5, codigo: "123456", stock: 10 },
    { id: 2, nombre: "Coca Cola", precio: 4.0, codigo: "789012", stock: 25 },
  ]);

  const [openRegistro, setOpenRegistro] = useState(false);
  const [openStock, setOpenStock] = useState(false);
  const [openCamara, setOpenCamara] = useState(false);
  const videoRef = useRef(null);
  const codeReader = useRef(new BrowserMultiFormatReader());

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    precio: "",
    codigo: "",
    stock: "",
  });

  const [stockData, setStockData] = useState({
    codigo: "",
    cantidad: "",
  });

  const handleChange = (e) => {
    setNuevoProducto({ ...nuevoProducto, [e.target.name]: e.target.value });
  };

  const handleStockChange = (e) => {
    setStockData({ ...stockData, [e.target.name]: e.target.value });
  };

  // 🧠 Escaneo con lector físico
  const [scanInput, setScanInput] = useState("");

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter" && scanInput.length > 0) {
        buscarProducto(scanInput);
        setScanInput("");
      } else {
        setScanInput((prev) => prev + e.key);
      }
    };
    window.addEventListener("keypress", handleKeyPress);
    return () => window.removeEventListener("keypress", handleKeyPress);
  }, [scanInput]);

  // 🧠 Escaneo con cámara
  useEffect(() => {
    if (!openCamara) return;

    const reader = codeReader.current;

    reader.decodeFromVideoDevice(null, videoRef.current, (result, err) => {
      if (result) {
        const code = result.getText();
        buscarProducto(code);
        Swal.fire("Código detectado", `Se escaneó: ${code}`, "success");
        handleCloseCamara();
      }
    });

    return () => reader.reset();
  }, [openCamara]);

  const handleOpenCamara = () => setOpenCamara(true);
  const handleCloseCamara = () => setOpenCamara(false);

  // 🔍 Buscar producto
  const buscarProducto = (codigo) => {
    const producto = productos.find((p) => p.codigo === codigo);
    if (!producto) {
      Swal.fire("No encontrado", "El producto no existe", "error");
    } else {
      Swal.fire({
        title: producto.nombre,
        html: `
          <b>Código:</b> ${producto.codigo}<br/>
          <b>Precio:</b> S/ ${producto.precio}<br/>
          <b>Stock:</b> ${producto.stock}
        `,
        icon: "info",
      });
    }
  };

  // 🧾 Registrar producto
  const handleRegistrarProducto = () => {
    if (
      !nuevoProducto.nombre ||
      !nuevoProducto.precio ||
      !nuevoProducto.codigo ||
      !nuevoProducto.stock
    ) {
      Swal.fire("Campos vacíos", "Completa todos los datos", "warning");
      return;
    }

    const existe = productos.find((p) => p.codigo === nuevoProducto.codigo);
    if (existe) {
      Swal.fire("Error", "El código ya existe", "error");
      return;
    }

    const nuevo = {
      id: productos.length + 1,
      ...nuevoProducto,
      precio: parseFloat(nuevoProducto.precio),
      stock: parseInt(nuevoProducto.stock),
    };

    setProductos([...productos, nuevo]);
    setNuevoProducto({ nombre: "", precio: "", codigo: "", stock: "" });
    setOpenRegistro(false);
    Swal.fire("Éxito", "Producto registrado correctamente", "success");
  };

  // 📦 Agregar stock
  const handleAgregarStock = () => {
    if (!stockData.codigo || !stockData.cantidad) {
      Swal.fire("Campos vacíos", "Completa todos los datos", "warning");
      return;
    }

    const index = productos.findIndex((p) => p.codigo === stockData.codigo);
    if (index === -1) {
      Swal.fire("Error", "No se encontró el producto", "error");
      return;
    }

    const updated = [...productos];
    updated[index].stock += parseInt(stockData.cantidad);

    setProductos(updated);
    setStockData({ codigo: "", cantidad: "" });
    setOpenStock(false);
    Swal.fire("Éxito", "Stock agregado correctamente", "success");
  };

  return (
    <Box>
      {/* Encabezado */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight="bold">
          Lista de Productos
        </Typography>

        <Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            sx={{ mr: 2 }}
            onClick={() => setOpenRegistro(true)}
          >
            Registrar producto
          </Button>
          <Button
            variant="outlined"
            startIcon={<Inventory2 />}
            sx={{ mr: 2 }}
            onClick={() => setOpenStock(true)}
          >
            Agregar stock
          </Button>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<CameraAlt />}
            onClick={handleOpenCamara}
          >
            Escanear código
          </Button>
        </Box>
      </Box>

      {/* Tabla */}
      <Paper elevation={3} sx={{ borderRadius: 3 }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "white" }}>Código</TableCell>
                <TableCell sx={{ color: "white" }}>Nombre</TableCell>
                <TableCell sx={{ color: "white" }}>Precio</TableCell>
                <TableCell sx={{ color: "white" }}>Stock</TableCell>
                <TableCell sx={{ color: "white" }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {productos.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>{p.codigo}</TableCell>
                  <TableCell>{p.nombre}</TableCell>
                  <TableCell>S/ {p.precio.toFixed(2)}</TableCell>
                  <TableCell>{p.stock}</TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => Swal.fire("Editar", "Función por implementar", "info")}
                    >
                      <Edit />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {productos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No hay productos registrados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Modal cámara */}
      <Dialog open={openCamara} onClose={handleCloseCamara} maxWidth="sm" fullWidth>
        <DialogTitle>Escanear código de barras</DialogTitle>
        <DialogContent>
          <video ref={videoRef} style={{ width: "100%", borderRadius: "10px" }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCamara}>Cerrar</Button>
        </DialogActions>
      </Dialog>

      {/* Modal Registrar producto */}
      <Dialog open={openRegistro} onClose={() => setOpenRegistro(false)}>
        <DialogTitle>Registrar nuevo producto</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Nombre" name="nombre" value={nuevoProducto.nombre} onChange={handleChange} margin="dense" />
          <TextField fullWidth label="Precio" name="precio" value={nuevoProducto.precio} onChange={handleChange} margin="dense" type="number" />
          <TextField fullWidth label="Código" name="codigo" value={nuevoProducto.codigo} onChange={handleChange} margin="dense" />
          <TextField fullWidth label="Stock inicial" name="stock" value={nuevoProducto.stock} onChange={handleChange} margin="dense" type="number" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenRegistro(false)}>Cancelar</Button>
          <Button variant="contained" onClick={handleRegistrarProducto}>
            Guardar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal Agregar stock */}
      <Dialog open={openStock} onClose={() => setOpenStock(false)}>
        <DialogTitle>Agregar stock</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Código" name="codigo" value={stockData.codigo} onChange={handleStockChange} margin="dense" />
          <TextField fullWidth label="Cantidad" name="cantidad" value={stockData.cantidad} onChange={handleStockChange} margin="dense" type="number" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenStock(false)}>Cancelar</Button>
          <Button variant="contained" onClick={handleAgregarStock}>
            Agregar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
