import Reloj from "./Reloj";

function About() {

  const handleClick = () => {
    alert("Boton de Componente de Página Acerca");
    
  };

  return (
    <>
      <Reloj />
      <h1>Componente de Página Acerca</h1>
      <button onClick={handleClick}>Mostrar mensaje</button>
    </>
  );
}
export default About;