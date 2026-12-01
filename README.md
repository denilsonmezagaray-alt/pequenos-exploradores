# Pequeños Exploradores LMS — Demo v2

Proyecto de demostración en React + TypeScript + Vite. Interfaz infantil, acceso familiar e institucional, roles, solicitudes de acceso, administración de usuarios, matrículas, aulas, actividades, evidencias, observaciones, comunicaciones, reportes y aula virtual simulada.

## Requisitos
Node.js 20 o superior, npm y Visual Studio Code.

## Ejecutar
```bash
npm install
npm run dev
```
Abrir la dirección `http://localhost:5173/` que muestra Vite.

## Credenciales DEMO
- Administrativo institucional: usuario `admin`, contraseña `admin`.
- Docente institucional: usuario `docente`, contraseña `admin`.
- Apoderado institucional o familiar: usuario `padre`, contraseña `admin`.

El rol debe seleccionarse correctamente en el acceso institucional. En el acceso familiar se utiliza el rol apoderado.

## Funciones de prueba
- Inicio con castillo ilustrado en CSS, mascota Lumi, narración y música ambiental original sintetizada con Web Audio API (inicia al pulsar Música ON).
- Acceso de familias e instituciones.
- Formularios de solicitud de cuenta docente o apoderado, sujetos a aprobación desde el perfil administrativo.
- Creación de usuarios, asignación de aula, registro de matrículas y registros de gestión educativa.
- Entrada infantil solo desde una sesión adulta; nueve destinos visuales, ocho categorías con dos retos por categoría, estrellas, pistas y retroalimentación.
- Aula Virtual Mágica simulada, sin transmisión de audio/video.
- Selección visual de suscripciones, sin pagos reales.

## Limitaciones y seguridad
**No usar con información real de menores.** Es una demo exclusivamente local y en memoria. Las cuentas, las contraseñas de ejemplo, la aprobación, la separación de roles y el control de salida infantil NO son controles seguros de producción. Al recargar la página se reinician los cambios. Google OAuth, cobros, videollamadas WebRTC, aislamiento de instituciones, persistencia y controles de privacidad requieren backend y servicios reales. La contraseña `admin` es únicamente para pruebas.

## Nota de instalación
Si `npm install` no termina, verifica conexión a Internet y acceso al registro npm; el ZIP contiene el código fuente, no la carpeta `node_modules`.

## Cambios de versión 3
- El castillo ahora forma parte del fondo del escenario mágico, detrás del contenido principal.
- **Modalidad familiar**: usuario de prueba `familia`, contraseña `admin`; sin videoclases ni módulo de sesiones. Acceso infantil únicamente después de ingresar como adulto.
- **Modalidad institucional**: usuarios `admin`, `docente`, `padre`, contraseña `admin` para cada uno; roles y módulos institucionales, con Aula Virtual Mágica simulada.
- Las cuentas se distinguen mediante un campo `space` y el acceso exige que coincida con la modalidad. Esto es separación lógica de demostración en memoria, **no aislamiento de seguridad real**.
- En el mundo infantil desaparece la barra superior. Para volver al espacio adulto se pide la contraseña de la cuenta que inició la sesión. Esta comprobación en el navegador **no es segura para producción**.
- Aula Virtual Mágica institucional: botones más grandes para levantar la mano y aplaudir.
- La música se activa con interacción del usuario desde el botón Música.

No introduzcas datos personales ni contraseñas reales. Para producción se necesita backend con sesiones seguras, autorización por rol y tenant, almacenamiento y auditoría.


## Correcciones V3.1
- Acceso familiar demo: usuario `familia`, contraseña `admin` (el usuario `padre` pertenece exclusivamente a la institución).
- El botón Rellenar datos de prueba utiliza ahora el usuario correcto.
- Castillo ubicado a la derecha del escenario, como en el diseño previo.
- Suscripciones solo en modalidad familiar y Aula Virtual solo en modalidad institucional.
