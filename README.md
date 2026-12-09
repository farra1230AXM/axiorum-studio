# Axiorum Studio V0.2.0 Cloud Edition

1. Crea un repositorio GitHub y sube el contenido de esta carpeta (incluida .github). En Settings > Pages selecciona GitHub Actions. Ejecuta el workflow Deploy Pages.
2. Crea una clave en https://aistudio.google.com/apikey. Comprueba que el modelo de imagen está disponible y su precio; no se garantiza cuota gratuita.
3. Instala Node.js. Desde worker ejecuta `npx wrangler login`. Edita ALLOWED_ORIGIN en wrangler.toml con el origen exacto de Pages (sin ruta ni barra final). Ejecuta `npx wrangler deploy`, `npx wrangler secret put GEMINI_API_KEY` y `npx wrangler secret put STUDIO_TOKEN` (elige un código largo aleatorio). Nunca subas secretos a GitHub.
4. Abre Pages en el móvil. Captura una foto, configura vestuario y nombre, introduce URL del Worker y código privado en Producción y genera.

Prueba privada: no publiques el código de acceso. Las fotos se envían a Gemini; revisa sus condiciones y tratamiento de datos antes de usar fotos de menores. No se guarda una galería en servidor. Configura límites de gasto/cuota en el proveedor. El modelo es configurable y su disponibilidad no ha sido comprobada en vivo. La IA puede modificar la plantilla; la composición pixel-perfect y fuente Signature definitiva siguen pendientes. La exportación es 1080x1920 mediante Canvas. No se ha realizado una generación real ni despliegue en cuentas externas.
