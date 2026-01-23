import { BrowserRouter, Routes, Route } from "react-router-dom";
import KelumyApp from "@/admin/pages/kelumy/App";
import MqerkRoutes from "./routes/Mqerk.Routes";

/**
 * Componente principal de la aplicación
 * Kelumy es el proyecto por defecto, MQERK accesible vía /mqerk/*
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas de MQERK (secundario) - Debe ir antes para evitar conflictos */}
        <Route path="/mqerk/*" element={<MqerkRoutes />} />
        
        {/* Ruta principal: Kelumy (default) - Captura todas las demás rutas */}
        <Route path="/*" element={<KelumyApp />} />
      </Routes>
    </BrowserRouter>
  );
}
