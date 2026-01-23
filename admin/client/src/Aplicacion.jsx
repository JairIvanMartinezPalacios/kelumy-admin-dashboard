import { BrowserRouter, Routes, Route } from "react-router-dom";
import AplicacionKelumy from "@/admin/pages/kelumy/AplicacionKelumy";
import RutasMqerk from "./routes/RutasMqerk"; // Renamed from MqerkRoutes

/**
 * Componente principal de la aplicación
 * Kelumy es el proyecto por defecto, MQERK accesible vía /mqerk/*
 */
export default function Aplicacion() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Rutas de MQERK (secundario) - Debe ir antes para evitar conflictos */}
                <Route path="/mqerk/*" element={<RutasMqerk />} />

                {/* Ruta principal: Kelumy (default) - Captura todas las demás rutas */}
                <Route path="/*" element={<AplicacionKelumy />} />
            </Routes>
        </BrowserRouter>
    );
}
