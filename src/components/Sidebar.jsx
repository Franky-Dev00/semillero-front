import { Routes, Route, Link } from "react-router-dom";
import styles from "../styles/Sidebar.module.css";

function Sidebar() {
  return (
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
          <Route path="/about" element={<h1>Acerca de</h1>} />
        </Routes>
      </main>
    </div>
  );
}

export default Sidebar;
