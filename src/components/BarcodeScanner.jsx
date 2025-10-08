import React, { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { Box, Typography, IconButton } from "@mui/material";
import FlipCameraAndroidIcon from "@mui/icons-material/FlipCameraAndroid";

export const BarcodeScanner = ({ onDetected }) => {
  const videoRef = useRef(null);
  const [error, setError] = useState(null);
  const [devices, setDevices] = useState([]);
  const [facingMode, setFacingMode] = useState("environment");
  const [isProcessing, setIsProcessing] = useState(false);
  const readerRef = useRef(null);
  const activeDeviceId = useRef(null);

  useEffect(() => {
    let isMounted = true;
    const reader = new BrowserMultiFormatReader();
    readerRef.current = reader;

    const startScanner = async () => {
      try {
        const videoDevices = await BrowserMultiFormatReader.listVideoInputDevices();
        if (!isMounted) return;

        setDevices(videoDevices);

        if (videoDevices.length === 0) {
          setError("No se encontró ninguna cámara disponible.");
          return;
        }

        // Selecciona la cámara según el modo
        const device =
          videoDevices.find((d) =>
            d.label.toLowerCase().includes(facingMode === "user" ? "front" : "back")
          ) || videoDevices[0];

        activeDeviceId.current = device.deviceId;

        reader.decodeFromVideoDevice(device.deviceId, videoRef.current, (result, err) => {
          if (!isMounted || isProcessing) return;

          if (result) {
            setIsProcessing(true);
            console.log("✅ Código detectado:", result.getText());
            onDetected(result.getText());

            // 🔒 Pausa lecturas por 1.5s para evitar spam
            setTimeout(() => setIsProcessing(false), 1500);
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

    // 🧹 Limpieza completa
    return () => {
      isMounted = false;
      try {
        if (readerRef.current) {
          if (typeof readerRef.current.stopContinuousDecode === "function") {
            readerRef.current.stopContinuousDecode();
          } else if (typeof readerRef.current.reset === "function") {
            readerRef.current.reset();
          }
        }
      } catch (e) {
        console.warn("Error al detener lector:", e);
      }

      // 🔇 Detiene manualmente todos los streams de video
      const stream = videoRef.current?.srcObject;
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        videoRef.current.srcObject = null;
      }
    };
  }, [onDetected, facingMode]);

  const handleCameraFlip = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  return (
    <Box sx={{ textAlign: "center", position: "relative" }}>
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        style={{
          width: "100%",
          maxWidth: 360,
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.25)",
        }}
      />

      {devices.length > 1 && (
        <IconButton
          onClick={handleCameraFlip}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            backgroundColor: "rgba(255,255,255,0.7)",
            "&:hover": { backgroundColor: "rgba(255,255,255,0.9)" },
          }}
        >
          <FlipCameraAndroidIcon color="primary" />
        </IconButton>
      )}

      {error && (
        <Typography color="error" sx={{ mt: 1, fontSize: 14 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
};
