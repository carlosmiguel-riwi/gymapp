import { getAdmins } from "./api.js";
import { redirectIfLogged } from "./auth.js";
import { SESSION_STORAGE_KEY } from "./config.js";

const session = redirectIfLogged();
const loginForm = session ? null : document.getElementById("form-login");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const user = document.getElementById("usuario").value.trim();
    const password = document.getElementById("contrasena").value;

    let admins;
    try {
      admins = await getAdmins();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error del servidor",
        text: "No se pudo validar el acceso. Verifica que json-server esté activo."
      });
      return;
    }

    const admin = admins.find((candidate) => (
      candidate.user === user && candidate.password === password
    ));

    if (!admin) {
      Swal.fire({
        icon: "error",
        title: "Credenciales incorrectas",
        text: "Verifica el usuario y la contraseña."
      });
      return;
    }

    const session = {
      id: admin.id,
      user: admin.user,
      loginAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "No se pudo iniciar sesión",
        text: "No se pudo guardar la sesión en este navegador."
      });
      return;
    }

    window.location.assign("panel.html");
  });
}
