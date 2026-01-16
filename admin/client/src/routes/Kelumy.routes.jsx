import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";


function KelumyRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index path="/" element={<h1>Administrador kelumy</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default KelumyRoutes;