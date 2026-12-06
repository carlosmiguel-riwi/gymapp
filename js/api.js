export async function findMemberByDocument(document) {
  const cleanDocument = encodeURIComponent(String(document).trim());
  const response = await fetch(`${API_URL}?document=${cleanDocument}`);

  if (!response.ok) {
    throw new Error("No se pudo verificar el documento en el servidor.");
  }

  const matches = await response.json();
  return matches.length > 0 ? matches[0] : null;
}