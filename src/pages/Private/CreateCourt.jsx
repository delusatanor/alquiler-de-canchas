import React from "react";

export default function CreateCourt() {
  return (
    <div className="col-md-6 offset-md-3">
      <h2>Crear nueva cancha</h2>
      <form>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Nombre de la cancha"
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Tipo (fútbol, básquet, tenis)"
        />
        <input
          type="number"
          className="form-control mb-2"
          placeholder="Precio por hora"
        />
        <button className="btn btn-success w-100">Guardar</button>
      </form>
    </div>
  );
}
