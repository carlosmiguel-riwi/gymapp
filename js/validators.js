export function validateRequiredFields(member) {
  const { name, document, birthDate, plan } = member;

  if (!name || !name.trim() || !document || !document.trim() || !birthDate || !plan || !plan.trim()) {
    return {
      ok: false,
      mensaje: "Todos los campos son obligatorios."
    };
  }

  return { ok: true, mensaje: "" };
}

export function validateDocument(document) {
  const cleanDoc = String(document).trim();
  const onlyNumbersRegex = /^\d{6,10}$/;

  if (!onlyNumbersRegex.test(cleanDoc)) {
    return {
      ok: false,
      mensaje: "El documento debe contener solo números y tener entre 6 y 10 dígitos."
    };
  }

  return { ok: true, mensaje: "" };
}

export function validateBirthDateAndAge(birthDateString) {
  if (typeof birthDateString !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(birthDateString)) {
    return {
      ok: false,
      mensaje: "Ingresa una fecha de nacimiento válida."
    };
  }

  const parts = birthDateString.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  const birthDate = new Date(year, month, day);
  if (
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month ||
    birthDate.getDate() !== day
  ) {
    return {
      ok: false,
      mensaje: "Ingresa una fecha de nacimiento válida."
    };
  }

  const today = new Date();
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (birthDate > todayMidnight) {
    return {
      ok: false,
      mensaje: "La fecha de nacimiento no puede ser futura."
    };
  }

  let age = todayMidnight.getFullYear() - birthDate.getFullYear();
  const monthDiff = todayMidnight.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && todayMidnight.getDate() < birthDate.getDate())) {
    age--;
  }

  if (age < 18) {
    return {
      ok: false,
      mensaje: "Debe inscribirse con un acudiente en la recepción."
    };
  }

  return { ok: true, mensaje: "" };
}

export function validateMember(member) {
  const requiredCheck = validateRequiredFields(member);
  if (!requiredCheck.ok) {
    return requiredCheck;
  }

  const documentCheck = validateDocument(member.document);
  if (!documentCheck.ok) {
    return documentCheck;
  }

  const ageCheck = validateBirthDateAndAge(member.birthDate);
  if (!ageCheck.ok) {
    return ageCheck;
  }

  return { ok: true, mensaje: "Validación exitosa." };
}