import React from "react";

export default function Dashboard() {
  return (
    <div className="container text-center mt-4">
      <h2>Panel del Administrador</h2>
      <p>Bienvenido al panel privado. Desde aquí podrás gestionar las canchas y reservas.</p>

      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Gestión de Canchas</h5>
              <p className="card-text">Creá, editá o eliminá las canchas disponibles.</p>
              <button className="btn btn-primary">Ir a Canchas</button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Reservas</h5>
              <p className="card-text">Revisá todas las reservas realizadas por los usuarios.</p>
              <button className="btn btn-primary">Ver Reservas</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
