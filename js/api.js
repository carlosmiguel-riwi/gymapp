export async function findMemberByDocument(document) {
  const cleanDocument = encodeURIComponent(String(document).trim());
  const response = await fetch(`${API_URL}?document=${cleanDocument}`);

const BASE_URL = "http://localhost:3000/members";

export async function getMembers() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error("Error al obtener socios");
  }
  return await response.json();
}

export async function findMemberByDocument(document) {
  const cleanDoc = encodeURIComponent(String(document).trim());
  const response = await fetch(`${BASE_URL}?document=${cleanDoc}`);
  if (!response.ok) {
    throw new Error("Error al buscar documento");
  }
  const data = await response.json();
  return data.length > 0 ? data[0] : null;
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
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });
  if (!response.ok) {
    throw new Error("Error al eliminar socio");
  }
  return await response.json();
}