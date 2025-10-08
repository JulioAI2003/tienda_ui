import React, { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { Box, Typography } from "@mui/material";

export const BarcodeScanner = ({ onDetected }) => {
  const videoRef = useRef(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();
    let isActive = true;

    const startScanner = async () => {
      try {
        // 📸 Obtiene las cámaras disponibles
        const devices = await BrowserMultiFormatReader.listVideoInputDevices();
        if (!devices.length) {
          setError("No se encontró ninguna cámara disponible.");
          return;
        }

        // Usa la primera cámara (si quieres, luego puedes agregar un selector)
        const deviceId = devices[0].deviceId;

        codeReader.decodeFromVideoDevice(deviceId, videoRef.current, (result, err) => {
          if (!isActive) return;

          if (result) {
            console.log("Código detectado:", result.getText());
            onDetected(result.getText());
          }

          if (err && err.name !== "NotFoundException") {
            console.warn("Error al decodificar:", err);
          }
        });
      } catch (e) {
        console.error("Error al acceder a la cámara:", e);
        setError("No se pudo acceder a la cámara. Verifica permisos o conexión.");
      }
    };

    startScanner();

    // 🧹 Limpieza al desmontar
    return () => {
      isActive = false;
      try {
        codeReader.stopContinuousDecode();
      } catch (e) {
        console.warn("Error al detener el lector:", e);
      }

      // Detiene manualmente las pistas activas
      const stream = videoRef.current?.srcObject;
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [onDetected]);

  return (
    <Box sx={{ textAlign: "center" }}>
      <video
        ref={videoRef}
        autoPlay
        muted
        style={{
          width: "100%",
          maxWidth: 360,
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.25)",
        }}
      />
      {error && (
        <Typography color="error" sx={{ mt: 1, fontSize: 14 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
};
