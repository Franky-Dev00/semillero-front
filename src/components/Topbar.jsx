import styles from "../styles/Topbar.module.css";

function Topbar(props) {
  return (
    <header className={styles.topbar}>
      <h2 className={styles.title}>{props.title}</h2>
    </header>
  );
}

export default Topbar;
