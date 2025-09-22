import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/inicio">Inicio</Link> | <Link to="/about">Acerca</Link>
      </nav>
      <Routes>
        <Route path="/inicio" element={<h1>Página Inicio</h1>} />
        <Route path="/about" element={<h1>Acerca de</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;