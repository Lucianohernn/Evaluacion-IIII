import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const Novedades = () => {
  const novedades = [
    {
      titulo: "Promo de la Semana",
      descripcion: "Corte + perfilado de barba a precio especial.",
      fecha: "16/09/2025"
    },
    {
      titulo: "Nuevo Servicio",
      descripcion: "Ahora también realizamos tratamientos capilares.",
      fecha: "10/09/2025"
    },
    {
      titulo: "Productos en Venta",
      descripcion: "Llegaron ceras y pomadas profesionales para tu estilo.",
      fecha: "05/09/2025"
    },
    {
      titulo: "Horarios Actualizados",
      descripcion: "Abrimos los sábados hasta las 21 hs.",
      fecha: "01/09/2025"
    },
    {
      titulo: "Evento Especial",
      descripcion: "Participamos en la Expo Barber 2025 este mes.",
      fecha: "28/08/2025"
    },
    {
      titulo: "Novedades del Local",
      descripcion: "Renovamos sillones y ambientación. ¡Vení a conocerlo!",
      fecha: "20/08/2025"
    }
  ];

  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold">Novedades</h2>
        <p className="text-muted">Enterate de lo último en nuestra barbería</p>
      </div>
      <div className="row">
        {novedades.map((item, index) => (
          <div key={index} className="col-12 col-md-6 col-lg-4 mb-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{item.titulo}</h5>
                <p className="card-text">{item.descripcion}</p>
                <p className="text-muted small mt-auto">Publicado: {item.fecha}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Novedades;
