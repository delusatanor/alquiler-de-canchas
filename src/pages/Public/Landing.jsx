import React from "react";

export default function Landing() {
  return (
    <div className="container text-center mt-5">
      <h1>Bienvenido a Alquiler de Canchas</h1>
      <p>Reservá canchas de fútbol, básquet y tenis de forma fácil y rápida.</p>

      <div className="mt-4">
        <button className="btn btn-primary m-2">Ver Canchas</button>
        <button className="btn btn-outline-primary m-2">Iniciar Sesión</button>
      </div>
    </div>
  );
}
