import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import '../../styles/components/layout/AdminDashboard.css';

const AdminDashboard = () => {
  const [section, setSection] = useState("estadisticas");

  const renderSection = () => {
    switch (section) {
      case "bienvenida":
        return (
          <div>
            <h3>Editar mensaje de bienvenida</h3>
            <form>
              <div className="mb-3">
                <label className="form-label">Mensaje</label>
                <textarea className="form-control" rows="3"></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Guardar</button>
            </form>
          </div>
        );
      case "banner":
        return (
          <div>
            <h3>Cambiar banner</h3>
            <form>
              <div className="mb-3">
                <label className="form-label">Subir imagen</label>
                <input type="file" className="form-control" />
              </div>
              <button type="submit" className="btn btn-primary">Guardar</button>
            </form>
          </div>
        );
      case "tarjetas":
        return <h3>Gestión de tarjetas</h3>;
      case "novedades":
        return <h3>Gestión de novedades</h3>;
      case "estadisticas":
      default:
        return <h3>📊 Estadísticas</h3>;
    }
  };

  return (
    
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 bg-light p-3">
          <ul className="list-group">
            <li className="list-group-item btn btn-link" onClick={() => setSection("estadisticas")}>📊 Estadísticas</li>
            <li className="list-group-item btn btn-link" onClick={() => setSection("bienvenida")}>👋 Bienvenida</li>
            <li className="list-group-item btn btn-link" onClick={() => setSection("banner")}>🖼️ Banner</li>
            <li className="list-group-item btn btn-link" onClick={() => setSection("tarjetas")}>📂 Tarjetas</li>
            <li className="list-group-item btn btn-link" onClick={() => setSection("novedades")}>📰 Novedades</li>
          </ul>
        </div>

        {/* Contenido dinámico */}
        <div className="col-md-9 p-4">
          {renderSection()}
        </div>
      </div>
  );
};

export default AdminDashboard;
