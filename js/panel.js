import { validateMember } from "./validators.js";
import { findMemberByDocument, createMember, getMembers, deleteMember } from "./api.js";

const formMember = document.getElementById("form-socio");
const membersContainer = document.getElementById("lista-socios");

async function renderMembers() {
  if (!membersContainer) {
    return;
  }

  try {
    const members = await getMembers();
    membersContainer.innerHTML = "";

    if (members.length === 0) {
      membersContainer.innerHTML = "<p>No hay socios registrados.</p>";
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
  } catch (error) {
    membersContainer.innerHTML = "<p>Error al cargar los socios.</p>";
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
    await renderMembers();

    Swal.fire({
      icon: "success",
      title: "Socio eliminado",
      text: `${member.name} fue eliminado.`,
      timer: 1800,
      showConfirmButton: false
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error del servidor",
      text: "No se pudo eliminar el socio."
    });
  }
}

if (formMember) {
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
      formMember.reset();
      await renderMembers();

      Swal.fire({
        icon: "success",
        title: "¡Socio inscrito!",
        text: `${newMember.name} fue registrado correctamente.`,
        timer: 2000,
        showConfirmButton: false
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error del servidor",
        text: "No se pudo completar la operación."
      });
    }
  });
}

renderMembers();
