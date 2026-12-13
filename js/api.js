const BASE_URL = "http://localhost:3000/members";

export async function getMembers() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error("Error al obtener socios");
  }
  return await response.json();
}

export async function findMemberByDocument(document) {
  const cleanDocument = encodeURIComponent(String(document).trim());
  const response = await fetch(`${BASE_URL}?document=${cleanDocument}`);
  if (!response.ok) {
    throw new Error("Error al buscar documento");
  }
  const members = await response.json();
  return members.length > 0 ? members[0] : null;
}

export async function createMember(memberData) {
  const response = await fetch(BASE_URL, {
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
  const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE"
  });
  if (!response.ok) {
    throw new Error("Error al eliminar socio");
  }
  return await response.json();
}
