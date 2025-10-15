import React from "react";

export default function EditCourt() {
  return (
    <div className="col-md-6 offset-md-3">
      <h2>Editar Cancha</h2>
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
        <button className="btn btn-primary w-100">Guardar Cambios</button>
      </form>
    </div>
  );
}
