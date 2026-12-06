import { validateMember } from "./validators.js";
// ... tus demás imports de api.js

const formMember = document.getElementById("form-socio");

formMember.addEventListener("submit", async (event) => {
  event.preventDefault();

  const newMember = {
    name: document.getElementById("nombre-socio").value.trim(),
    document: document.getElementById("documento-socio").value.trim(),
    birthDate: document.getElementById("fecha-nacimiento").value,
    plan: document.getElementById("plan-socio").value
  };

  const validation = validateMember(newMember);

  if (!validation.ok) {
    alert(validation.mensaje); // En GYM-7 lo reemplazaremos por SweetAlert2
    return;
  }

  // Aquí continúa el guardado del socio...
});
