import { API_URL } from "./config.js";

const MEMBERS_URL = `${API_URL}/members`;
const ADMINS_URL = `${API_URL}/admins`;

export async function getAdmins() {
  const response = await fetch(ADMINS_URL);
  if (!response.ok) {
    throw new Error("Error al obtener administradores");
  }
  return await response.json();
}

export async function getMembers() {
  const response = await fetch(MEMBERS_URL);
  if (!response.ok) {
    throw new Error("Error al obtener socios");
  }
  return await response.json();
}

export async function findMemberByDocument(document) {
  const cleanDocument = encodeURIComponent(String(document).trim());
  const response = await fetch(`${MEMBERS_URL}?document=${cleanDocument}`);
  if (!response.ok) {
    throw new Error("Error al buscar documento");
  }
  const members = await response.json();
  return members.length > 0 ? members[0] : null;
}

export async function createMember(memberData) {
  const response = await fetch(MEMBERS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(memberData)
  });
  if (!response.ok) {
    throw new Error("Error al crear socio");
  }
  return await response.json();
}

export async function deleteMember(id) {
  const response = await fetch(`${MEMBERS_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE"
  });
  if (!response.ok) {
    throw new Error("Error al eliminar socio");
  }
  return await response.json();
}
