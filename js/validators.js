// js/validators.js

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
  // Parseo manual YYYY-MM-DD para evitar desfases de zona horaria
  const parts = birthDateString.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1; // En JS los meses van de 0 a 11
  const day = Number(parts[2]);

  const birthDate = new Date(year, month, day);
  const today = new Date();

  // Normalizar "hoy" a medianoche local (00:00:00)
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // 1. Validar fecha futura
  if (birthDate > todayMidnight) {
    return {
      ok: false,
      mensaje: "La fecha de nacimiento no puede ser futura."
    };
  }

  // 2. Calcular edad exacta con mes y día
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