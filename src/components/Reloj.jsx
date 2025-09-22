import React, { useState, useEffect } from "react";

function Reloj() {
  const [hora, setHora] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const intervalo = setInterval(() => {   //Función de JavaScript que ejecuta la función interna cada cierto tiempo (en milisegundos).
      setHora(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(intervalo);  //Función de JavaScript que detiene un temporizador creado con setInterval
  }, []);                                   //El array vacío [] indica que el efecto se ejecuta solo una vez al montar el componente y se limpia al desmontarlo.

  return <h3>Hora actual: {hora}</h3>;
}
export default Reloj;