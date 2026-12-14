# GymApp

GymApp es una aplicación web para que el administrador de un gimnasio gestione la inscripción, consulta y eliminación de socios.

**Versión:** 1.0.0

## Funcionalidades

- Inicio de sesión de administrador.
- Registro, listado y eliminación de socios.
- Validación de campos, documentos únicos y edad mínima de 18 años.
- Cierre de sesión y expiración de la sesión después de 30 minutos.

## Tecnologías

- HTML, CSS y JavaScript con módulos ES.
- JSON Server como API local.
- SweetAlert2 para alertas y confirmaciones.
- Animate.css para animaciones del listado.

## Requisitos

- Node.js y npm.
- Un servidor web local para abrir las páginas (por ejemplo, la extensión Live Server de VS Code).

## Instalación y ejecución

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Inicia JSON Server desde la raíz del proyecto:

   ```bash
   npm run api
   ```

   La API estará disponible en `http://localhost:3000`.

3. En otra terminal, inicia un servidor web local desde la raíz del proyecto y abre `pages/login.html`. No abras la página directamente como archivo `file://`, porque la aplicación utiliza módulos ES.

## Usuario de prueba

- **Usuario:** `admin`
- **Contraseña:** `Gym2026*`

Las credenciales en texto plano y la autenticación simulada del cliente son únicamente para este ejercicio. No deben usarse en producción; una aplicación real necesita autenticación y autorización en un servidor seguro.
