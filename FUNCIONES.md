# Aire · ficha

- **Qué es y para quién:** app (PWA instalable) para dejar de fumar o de vapear, para particulares mayores de 18, sobre todo en España. Titular: **KREAVANCE** (los datos del titular van solo en los textos legales).
- **Dirección pública y dónde vive:** web `https://aire.kreadigitalstudio.es`, app en `/app/`, textos legales en `/legal/`. Alojada en GitHub Pages (repo `kikeotero7/aire`) con DNS en OVH. Servidor de licencias preparado en Cloudflare Workers (`worker/`), **sin desplegar**. Google Play: preparado en `GOOGLE_PLAY.md`, sin publicar.

## Funciones

| Función | Estado |
|---|---|
| Web de venta con calculadora de ahorro, hitos de salud, precio y preguntas | hecha |
| Ficha inicial: tabaco, vaper o los dos; consumo, gasto, edad y años (opcionales) | hecha |
| Contador en vivo, dinero ahorrado, cigarrillos evitados y vida recuperada | hecha |
| Botón SOS: respiración guiada de 3 minutos (gratis siempre) | hecha |
| Check-in diario, estado de ánimo y diario de antojos con detonantes y horas | hecha |
| Hitos de salud (10 de tabaco y 10 de vaper) con pulmones que se colorean | hecha |
| Modo juego: puntos, 7 niveles, reto del día y logros bronce/plata/oro | hecha |
| Airi, la mascota, con mensajes y voz del propio móvil (`speechSynthesis`) | hecha |
| Avisos dentro de la app (campana y número en el icono) | hecha |
| Avisos con la app cerrada (Web Push) | pendiente |
| Copia de seguridad con código y «Borrar todos mis datos» | hecha |
| Prueba gratis de 15 días y bloqueo al acabar (menos el SOS) | hecha |
| Códigos de invitación (solo la huella en el código) | hecha |
| Compra de Aire Pro (Lemon Squeezy + licencias en Cloudflare) | a medias: código hecho, cuentas sin crear y cobro apagado |
| Casilla de activación inmediata (renuncia al desistimiento) antes de pagar | hecha |
| Funciona sin conexión (service worker) | hecha |

## Usuarios y roles

- Un solo tipo de usuario, **sin cuenta ni contraseña**: todo vive en su móvil.
- Kike: administra el código y, cuando se active, Lemon Squeezy y Cloudflare.

## Datos

Datos de salud (hábito de fumar o vapear, antojos, ánimo) **solo en el `localStorage` del móvil**. Si se compra: Lemon Squeezy trata nombre, email, país y pago; el Worker guarda el vínculo pedido → licencia 30 días. Detalle completo en la sección «Legal» de `CLAUDE.md`.

## Servicios de fuera

| Servicio | Para qué | País | Estado |
|---|---|---|---|
| GitHub Pages | Alojar web y app | EE. UU. | activo |
| OVH | Dominio y DNS | Francia (UE) | activo |
| Lemon Squeezy | Cobro como vendedor registrado | EE. UU. | sin dar de alta |
| Cloudflare Workers | Servidor de licencias | EE. UU. / global | sin desplegar |
| Telegram | Aviso de venta a Kike, sin datos del cliente | — | sin configurar |

Sin IA, mapas, vídeos, analítica ni píxeles. Las tipografías se sirven desde `fonts/` (desde el 05-12-2026).

## Cobros

Pago único de 9,99 € (IVA incluido) por Lemon Squeezy; sin suscripción. Garantía voluntaria de devolución de 14 días. **Cobro apagado** hasta el alta de Kike.

## Estado de alta (skill `krea-alta-proyecto`, 05-12-2026)

### 1. Antes de construir

| Punto | Estado |
|---|---|
| Sección «Legal» en `CLAUDE.md` | ✅ |
| Referencias, personalidad y efectos con OK de Kike | no aplica (la app ya estaba construida antes de la norma; aplicar en el próximo rediseño) |
| Servicios sin cuota ni sorpresas | ✅ GitHub Pages y Cloudflare gratis; Lemon Squeezy cobra solo por venta |
| Nada de fuera desde el navegador | ✅ fuentes en `fonts/`; sin librerías ni iconos externos |

### 2. Mientras se construye

| Punto | Estado |
|---|---|
| Entrada y cuentas (`krea-entrada-apps`) | no aplica (no hay cuentas ni contraseñas) |
| Borrar la cuenta y descargar mis datos desde dentro | ✅ «Borrar todos mis datos» y «Copia de seguridad» en Ajustes |
| Casillas separadas y sin marcar, y registro de aceptaciones | ✅ casilla de renuncia sin marcar · ❌ sin registro de la aceptación (ver «Legal», punto 10) |
| Formularios con información básica y casilla | no aplica (ningún formulario manda datos) |
| Aviso de IA | no aplica (sin IA) |
| Correos desde `no-responder@kreavance.es`; comerciales con baja | no aplica (los únicos correos son los de Lemon Squeezy: factura y licencia) |
| Errores en lenguaje claro | ✅ avisos en español sencillo |
| Copias de seguridad de la base de datos | no aplica (no hay base de datos; el usuario hace su copia con un código) |

### 3. Antes de publicar

| Punto | Estado |
|---|---|
| Aviso legal con titular, NIF, dirección y correo, en todos los pies | ❌ enlazado en pies, bienvenida y Ajustes, pero con los datos del titular en blanco y sin NIF en el pie |
| Privacidad con datos, finalidad, plazos y proveedores con país | ✅ |
| Condiciones de venta | ✅ (pendiente de revisión de la gestoría) |
| Cookies | ✅ solo técnicas, dicho en la política |
| Ninguna petición a terceros; sin `fonts.googleapis` | ✅ comprobado en el navegador el 05-12-2026 |
| Desistimiento, formulario y reembolso antes de «Pagar» | ❌ casilla y garantía de 14 días antes de pagar; falta el modelo de formulario de desistimiento (anexo B) |
| Licencias y origen de imágenes, fuentes y código | ❌ fuentes con OFL y código propio ✅; falta apuntar el origen de las imágenes |
| Sin reseñas falsas, promesas imposibles, temporizadores falsos ni logos ajenos | ✅ (duda abierta sobre «para siempre», ver «Legal», punto 33) |
| Edad mínima | ✅ 18 años |
| Seguridad: RLS, claves y validación | no aplica RLS (sin base de datos) · ❌ pasar `krea-auditoria-seguridad` al Worker antes de cobrar |
| HTTPS con redirección y cabeceras de seguridad | ❌ «Enforce HTTPS» sin activar en GitHub Pages; GitHub Pages no permite cabeceras propias (HSTS, CSP…) |
| Límites de intentos | ❌ revisar en el Worker (`/activate`, `/claim`) antes de cobrar |
| Chequeo de seguridad de KREAVANCE Clients (`chequeo_web`) | ❌ sin pasar |
| Móvil, tableta, ordenador y modo oscuro | ✅ |
| Accesibilidad | ✅ textos alternativos, etiquetas, foco visible, movimiento reducido (sin auditoría de contraste completa) |
| Velocidad | ✅ imágenes WebP con ancho y alto; carga perezosa en la de salud · sin medir con Lighthouse |
| SEO básico | ✅ título y descripción por página, `robots.txt` y `sitemap.xml` (05-12-2026) · ❌ sin datos estructurados · ficha de Google Business: no aplica (no es un negocio con local) |
| Formularios y correos probados | no aplica hasta activar el cobro (probar la compra en modo test) |
| Revisión de Codex en cada PR | ✅ |
| Captura enseñada a Kike y su OK | ❌ no consta en el repo; enseñarle captura antes de activar el cobro |

### 4. Tiendas (Google Play, previsto)

| Punto | Estado |
|---|---|
| Ficha «Seguridad de los datos» igual que la privacidad y el código | ❌ por hacer al subirla (guía en `GOOGLE_PLAY.md`) |
| URL pública de la privacidad | ✅ `/legal/#privacidad` |
| Borrar cuenta desde la app y por web | no aplica (no hay cuentas) |
| Clasificación por edades | ❌ por hacer en Play Console |
| Estado de comerciante de la UE con datos de empresa | ❌ por hacer al cobrar, con `contacto@kreavance.es` |
| Prueba cerrada de 12 personas × 14 días | ❌ pendiente |
| App Store | no aplica (no está previsto) |

### 5. Entrega al cliente

No aplica: Aire es de KREAVANCE, no de un cliente.

### 6. El camino del usuario

| Paso | Estado |
|---|---|
| Llega: nada de fuera, legal a un clic | ✅ |
| Se registra | no aplica (sin registro; pide solo lo necesario y lo opcional lo marca) |
| Usa la app: ve y cambia sus datos | ✅ |
| Paga: precio con IVA, desistimiento y reembolso antes, justificante | ❌ cobro apagado; falta el formulario de desistimiento y probar la compra |
| Se va: borra sus datos desde dentro | ✅ (sin suscripción que cancelar) |

## Pendiente de Kike

- Darse de alta (autónomo o sociedad) y rellenar titular, NIF, dirección y `contacto@kreavance.es` en `legal.html`; decidir el texto del pie con NIF.
- Activar «Enforce HTTPS» en GitHub → Settings → Pages.
- Crear Lemon Squeezy (producto, licencias, descuento) y Cloudflare (Worker, KV, secretos) y pegar las URLs en `CONFIG` de `app.html`.
- Aceptar los contratos de encargado (DPA) de Cloudflare y Lemon Squeezy.
- Decir de dónde sale cada imagen (herramienta y licencia) para apuntarlo en `img/CREDITOS.md`.
- Gestoría: revisar textos legales, el formulario de desistimiento con la renuncia, registro de actividades y EIPD.
- Google Play Console (25 $), prueba cerrada con 12 personas y ficha de seguridad de los datos.
- Decisiones abiertas de la sección «Legal» de `CLAUDE.md` (puntos 10, 14, 26, 27, 33 y 36).
