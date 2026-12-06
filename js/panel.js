const existingMember = await findMemberByDocument(memberData.document);

if (existingMember) {
  alert(`Ya existe un socio registrado con el documento ${memberData.document}.`);
  return;
}

await createMember(memberData);