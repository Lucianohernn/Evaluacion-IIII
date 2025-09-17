import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/components/pages/HomePage.css';

const HomePage = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    dia: "",
    horario: ""
  });

  // Lista de reservas realizadas (ejemplo inicial)
  const [reservas, setReservas] = useState([
    { dia: "Lunes", horario: "09:00" },
    { dia: "Viernes", horario: "16:00" }
  ]);

  // Días completamente ocupados
  const diasCompletos = ["Viernes"];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reserva enviada:", formData);

    // Guardamos la nueva reserva
    setReservas([...reservas, { dia: formData.dia, horario: formData.horario }]);

    alert("✅ Reserva realizada con éxito");
    setFormData({ nombre: "", dia: "", horario: "" });
  };

  // Función para saber si un horario está reservado
  const estaReservado = (dia, horario) =>
    reservas.some((r) => r.dia === dia && r.horario === horario);

  return (
    <main className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <div className="homeimg mb-0 text-center">
            <img
              src="/images/home/banner.jpg"
              alt="banner"
              className="img-fluid d-block w-100"
            />
          </div>
        </div>
      </div>

      <div className="row">
        {/* Bienvenidos */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title text-center">Bienvenidos</h2>
              <p className="card-text">
                 Somos un espacio pensado para tu estilo. Acá vas a encontrar cortes clásicos y modernos, 
                  perfilado de barba, productos profesionales y la mejor atención. 
                  Relajate, ponete cómodo y dejá tu look en nuestras manos.
              </p>
            </div>
          </div>
        </div>

        {/* Caja de reservas */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title mb-3">Reservá tu turno ya!</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    placeholder="Nombre y Apellido"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <select
                    name="dia"
                    className="form-select"
                    value={formData.dia}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccionar día</option>
                    {["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"].map(
                      (dia) => (
                        <option
                          key={dia}
                          value={dia}
                          disabled={diasCompletos.includes(dia)}
                          style={
                            diasCompletos.includes(dia)
                              ? { color: "gray", background: "#f0f0f0" }
                              : {}
                          }
                        >
                          {dia} {diasCompletos.includes(dia) ? "(COMPLETO)" : ""}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div className="mb-3">
                  <select
                    name="horario"
                    className="form-select"
                    value={formData.horario}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccionar horario</option>
                    <optgroup label="Mañana">
                      {["08:00", "09:00", "10:00", "11:00"].map((hora) => (
                        <option
                          key={hora}
                          value={hora}
                          disabled={estaReservado(formData.dia, hora)}
                          style={
                            estaReservado(formData.dia, hora)
                              ? { color: "gray", background: "#f0f0f0" }
                              : {}
                          }
                        >
                          {hora}{" "}
                          {estaReservado(formData.dia, hora) ? "(OCUPADO)" : ""}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Tarde">
                      {["16:00", "17:00", "18:00", "19:00"].map((hora) => (
                        <option
                          key={hora}
                          value={hora}
                          disabled={estaReservado(formData.dia, hora)}
                          style={
                            estaReservado(formData.dia, hora)
                              ? { color: "gray", background: "#f0f0f0" }
                              : {}
                          }
                        >
                          {hora}{" "}
                          {estaReservado(formData.dia, hora) ? "(OCUPADO)" : ""}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Reservar
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
