import { validateMember } from "./validators.js";
import { findMemberByDocument, createMember, getMembers, deleteMember } from "./api.js";
import { logout, requireAuth } from "./auth.js";

const session = requireAuth();
const formMember = session ? document.getElementById("form-socio") : null;
const membersContainer = session ? document.getElementById("lista-socios") : null;

if (session) {
  const adminGreeting = document.getElementById("admin-greeting");
  if (adminGreeting) {
    adminGreeting.textContent = `Hola, ${session.user}`;
  }

  const logoutLink = document.getElementById("logout-link");
  if (logoutLink) {
    logoutLink.addEventListener("click", async (event) => {
      event.preventDefault();
      const result = await Swal.fire({
        title: "Cerrar sesión",
        text: "¿Seguro que deseas cerrar sesión?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, cerrar sesión",
        cancelButtonText: "Cancelar"
      });

      if (result.isConfirmed) {
        logout();
      }
    });
  }
}

async function renderMembers() {
  if (!membersContainer) {
    return;
  }

  membersContainer.textContent = "Cargando socios…";

  let members;
  try {
    members = await getMembers();
  } catch (error) {
    membersContainer.textContent = "No pudimos conectar con el servidor";
    throw error;
  }

  membersContainer.innerHTML = "";

  if (members.length === 0) {
    membersContainer.textContent = "No hay socios registrados";
    return;
  }

  for (const member of members) {
    const card = document.createElement("div");
    card.className = "socio-item animate__animated animate__fadeInUp";

    const info = document.createElement("span");
    info.textContent = `${member.name} | Doc: ${member.document} | Nac: ${member.birthDate} | Plan: ${member.plan}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Eliminar";
    deleteBtn.addEventListener("click", () => {
      confirmDeleteMember(member);
    });

    card.appendChild(info);
    card.appendChild(deleteBtn);
    membersContainer.appendChild(card);
  }
}

async function confirmDeleteMember(member) {
  const result = await Swal.fire({
    title: "Confirmar eliminación",
    text: `¿Seguro que deseas eliminar a ${member.name}?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar"
  });

  if (!result.isConfirmed) {
    return;
  }

  try {
    await deleteMember(member.id);
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error del servidor",
      text: "No se pudo eliminar el socio."
    });
    return;
  }

  try {
    await renderMembers();
  } catch (error) {
    Swal.fire({
      icon: "warning",
      title: "Socio eliminado",
      text: "El socio fue eliminado, pero no se pudo actualizar la lista. Verifica que json-server esté activo."
    });
    return;
  }

  Swal.fire({
    icon: "success",
    title: "Socio eliminado",
    text: `${member.name} fue eliminado.`,
    timer: 1800,
    showConfirmButton: false
  });
}

let isSubmitting = false;

if (formMember) {
  const submitButton = formMember.querySelector('button[type="submit"]');

  formMember.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    isSubmitting = true;
    if (submitButton) {
      submitButton.disabled = true;
    }

    try {
      const newMember = {
        name: document.getElementById("nombre-socio").value.trim(),
        document: document.getElementById("documento-socio").value.trim(),
        birthDate: document.getElementById("fecha-nacimiento").value,
        plan: document.getElementById("plan-socio").value
      };

      const validation = validateMember(newMember);
      if (!validation.ok) {
        Swal.fire({
          icon: "warning",
          title: "Datos inválidos",
          text: validation.mensaje,
          confirmButtonText: "Entendido"
        });
        return;
      }

      try {
        const existingMember = await findMemberByDocument(newMember.document);
        if (existingMember) {
          Swal.fire({
            icon: "error",
            title: "Documento duplicado",
            text: `Ya existe un socio registrado con el documento ${newMember.document}.`,
            confirmButtonText: "Aceptar"
          });
          return;
        }

        await createMember(newMember);
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error del servidor",
          text: "No se pudo completar la operación. Verifica que json-server esté activo."
        });
        return;
      }

      formMember.reset();
      try {
        await renderMembers();
      } catch (error) {
        Swal.fire({
          icon: "warning",
          title: "Socio inscrito",
          text: "El socio fue registrado, pero no se pudo actualizar la lista. Verifica que json-server esté activo."
        });
        return;
      }

      Swal.fire({
        icon: "success",
        title: "¡Socio inscrito!",
        text: `${newMember.name} fue registrado correctamente.`,
        timer: 2000,
        showConfirmButton: false
      });
    } finally {
      isSubmitting = false;
      if (submitButton) {
        submitButton.disabled = false;
      }
    }
  });
}

renderMembers().catch((error) => {
  Swal.fire({
    icon: "error",
    title: "Error del servidor",
    text: "No se pudieron cargar los socios. Verifica que json-server esté activo."
  });
});
