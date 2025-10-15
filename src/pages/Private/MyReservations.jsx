import React from "react";

export default function MyReservations() {
  const reservations = [
    { id: 1, cancha: "Cancha de Fútbol", fecha: "2025-10-20", pago: "Efectivo" },
    { id: 2, cancha: "Cancha de Tenis", fecha: "2025-10-21", pago: "Tarjeta" },
  ];

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Mis Reservas</h2>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Cancha</th>
            <th>Fecha</th>
            <th>Método de Pago</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.cancha}</td>
              <td>{r.fecha}</td>
              <td>{r.pago}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
