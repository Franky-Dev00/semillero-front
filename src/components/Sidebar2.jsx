import { Routes, Route, Link, useLocation } from "react-router-dom";
import styles from "../styles/Sidebar.module.css";
import Topbar from "./Topbar";
import About from "./About"; 
import Reloj from "./Reloj";

function Sidebar2() {
  const location = useLocation();
  return (
    <>
      <Topbar title={location.pathname} />
      <div style={{ display: "flex", height: "100vh" }}>
        <aside className={styles.sidebar}>
          <nav>
            <ul className={styles.navList}>
              <li className={styles.navItem}>
                <Link to="/inicio" className={styles.navLink}>Inicio</Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/about" className={styles.navLink}>Acerca</Link>
              </li>
            </ul>
          </nav>
        </aside>
        <main className={styles.main}>
          <Routes>
            <Route path="/inicio" element={<h1>Página Inicio</h1>} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default Sidebar2;
