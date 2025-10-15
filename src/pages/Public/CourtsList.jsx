import React from "react";

export default function CourtsList() {
  return (
    <div className="text-center">
      <h2>Listado de Canchas Disponibles</h2>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Cancha de Fútbol</h5>
              <p className="card-text">Ideal para partidos entre amigos.</p>
              <button className="btn btn-primary">Ver Detalle</button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Cancha de Básquet</h5>
              <p className="card-text">Perfecta para entrenamientos o torneos.</p>
              <button className="btn btn-primary">Ver Detalle</button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Cancha de Tenis</h5>
              <p className="card-text">Reservá para jugar individuales o dobles.</p>
              <button className="btn btn-primary">Ver Detalle</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
