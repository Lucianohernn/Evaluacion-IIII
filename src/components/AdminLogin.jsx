// AdminLogin.jsx
// Componente React (single-file) para la página de login de administrador.
// Requisitos: TailwindCSS en el proyecto. Framer Motion es opcional (se usa para una micro-animación).
// Uso: Guardar en `src/components/AdminLogin.jsx` y luego importarlo donde quieras mostrar el login.
// Prop opcional: onSuccess(data) -> se ejecuta cuando el backend devuelve OK.

import React, { useState } from "react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState(null);

//aca para abajo reemplazo
  const handleSubmit = (e) => {
  e.preventDefault();
  setError(null);

  // Usuario y contraseña fijos de prueba
  if (email === "admin@demo.com" && password === "123456") {
    localStorage.setItem("adminAuth", "true"); // guardamos la sesión
    window.location.href = "/admin/dashboard"; // redirige al dashboard
  } else {
    setError("❌ Usuario o contraseña incorrectos");
  }
};
// aca para arriba reemplazo
  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="text-center mb-4">Admin - Iniciar sesión</h3>

              {error && (
                <div className="alert alert-danger text-center">{error}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="admin@tu-sitio.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      placeholder="Tu contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Ocultar" : "Mostrar"}
                    </button>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="remember"
                      checked={remember}
                      onChange={() => setRemember(!remember)}
                    />
                    <label className="form-check-label" htmlFor="remember">
                      Recordarme
                    </label>
                  </div>
                  <a href="/admin/forgot" className="small">
                    ¿Olvidaste la contraseña?
                  </a>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-100"
                  >
                    Iniciar sesión
                </button>
              </form>
            </div>
            <div className="card-footer text-center text-muted small">
              Prototipo - conectá <code>/api/admin/login</code> en el backend
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


/*
  Notas y siguientes pasos recomendados (leer antes de integrar):
  1) Endpoint esperado: POST /api/admin/login { email, password } -> { token, user }
     - Lo ideal: el servidor setea una cookie httpOnly (más seguro que localStorage).
  2) Protección de rutas: crear un endpoint /api/admin/me para validar el token y obtener datos del admin.
  3) Luego de logear, crear un "Admin Dashboard" protegido que permita:
     - CRUD de posteos (/api/admin/posts)
     - Subir/cambiar fotos (endpoint /api/admin/uploads) -> usar multipart/form-data
  4) Seguridad backend: HTTPS, bcrypt para contraseñas, rate limiting, bloqueo tras intentos fallidos.
  5) Si querés, puedo: crear el backend (Express + JWT + multer para uploads), o adaptar esto a Next.js API routes.
*/
