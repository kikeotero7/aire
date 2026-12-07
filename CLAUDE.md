# Aire · instrucciones para Claude

Lee primero `PROYECTO.md` (qué es, decisiones y pendientes), `VENTAS.md` y `GOOGLE_PLAY.md`.
Se edita siempre la fuente (`app.html`, `landing.html`, `legal.html`) y después se ejecuta `./build.sh`.

## Legal

Revisión con la skill `krea-legal-apps` (secciones 2, 3 y 3 bis) del **02-12-2026**. No sustituye a un abogado.

### Ficha
- **Datos:** nombre o apodo, edad y años fumando (opcionales), hábito (tabaco/vaper), fecha de dejarlo, consumo, gasto, antojos, deslices, ánimo y metas. **Son datos de salud**, pero se guardan **solo en el `localStorage` del móvil**: no salen a ningún servidor. La copia de seguridad es un código que guarda el propio usuario.
- **Si compra:** Lemon Squeezy (vendedor registrado, EE. UU.) trata nombre, email, país y pago. El Worker de licencias (Cloudflare) guarda claim → licencia 30 días. Aviso de venta por Telegram sin datos personales.
- **Otros terceros:** ninguno al navegar. Desde el 05-12-2026 las tipografías se sirven desde `fonts/` (antes, Google Fonts).
- **Público:** particulares, mayores de 18, sobre todo España. Pago único 9,99 € (sin suscripción). Garantía voluntaria de 14 días.
- **IA:** ninguna. Airi tiene mensajes escritos a mano y la voz es la síntesis del propio móvil (`speechSynthesis`), sin servidor.
- **Titular:** KREAVANCE (Kike); faltan sus datos en `legal.html` hasta el alta.
- **Estado:** publicada en pruebas con conocidos; **el cobro no está activo** (`checkoutUrl` y `apiBase` vacíos).

### Tabla (✅ cumple · ❌ falta · ➖ no aplica · ❓ decide Kike)

| # | Punto | Estado | Nota / propuesta |
|---|---|---|---|
| 1 | Aviso legal | ❌ | Existe en `/legal/#aviso`, pero con huecos: nombre, NIF, dirección y email. Bloqueado hasta el alta de autónomo. **No cobrar ni salir de la prueba sin rellenarlo.** |
| 2 | Política de privacidad | ✅ | Clara y ajustada a lo que hace la app. Al rellenar el email, poner `contacto@kreavance.es`. |
| 3 | Condiciones de venta | ✅ | Pago único, prueba, entrega, garantía, ley aplicable. Pendiente de la revisión de la gestoría (ya en `PROYECTO.md`). |
| 4 | Política de cookies | ✅ | Solo almacenamiento técnico; lo dice. |
| 5 | Desistimiento y reembolsos | ✅ | Explicado en condiciones (art. 103 m) + garantía de 14 días). Visible antes de pagar en la web (FAQ) y en el muro de pago. |
| 6 | Información sobre la IA | ➖ | No hay IA en la app. |
| 7 | Versión y fecha en los documentos | ✅ | Arreglado: «Versión 1.0 · 17-10-2026». Si cambia algo importante, subir la versión. |
| 8 | Enlaces legales en la entrada y en el pie | ✅ | Pie de la web y Ajustes ya los tenían. Arreglado: añadidos en la pantalla de bienvenida de la app. |
| 9 | Casillas separadas y sin marcar | ✅ | No hay registro ni casillas de consentimiento (no se recoge nada en servidor). Arreglado: casilla propia y sin marcar para la renuncia al desistimiento antes de pagar. |
| 10 | Registro trazable de aceptaciones | ❓ | Hoy no se guarda nada. Propuesta: que Lemon Squeezy registre la aceptación de sus condiciones en el pago y, al activar el cobro, que el Worker guarde junto al pedido «renuncia aceptada · versión 1.0 · fecha» (sin IP). |
| 11 | Consentimiento de datos de salud | ✅ | No hace falta mientras los datos no salgan del móvil (el titular no los trata). Si algún día hay cuenta, sincronización o Web Push con datos, pedir consentimiento explícito aparte y hacer EIPD. |
| 12 | Minimización | ✅ | Edad y años fumando son opcionales; sin cuenta. |
| 13 | Derechos desde la app | ✅ | «Borrar todos mis datos» y «Copia de seguridad» (exportar) en Ajustes; datos editables. Los de la compra, por email. |
| 14 | Proveedores con contrato de encargado y transferencias | ❓ | Lemon Squeezy y Cloudflare (EE. UU.). Propuesta: al darse de alta, aceptar el DPA de Cloudflare en el panel y guardar el de Lemon Squeezy; Lemon Squeezy, como vendedor registrado, puede ser responsable propio (que lo confirme la gestoría). |
| 15 | Contenido con licencia (imágenes, fuentes) | ❓ | Fuentes en `fonts/` con su OFL ✅. Falta apuntar el origen de las imágenes (Airi, portadas, pulmones; algunas parecen generadas con IA en Figma). Propuesta: una línea por imagen en `PROYECTO.md` con herramienta y licencia. |
| 16 | Edad mínima | ✅ | 18 años en el legal; ahora también en la bienvenida. El campo edad no deja menos de 18. |
| 17 | Accesibilidad (Ley 11/2023 / EAA) | ✅ | Imágenes con `alt` (las decorativas, vacío), etiquetas en formularios, foco visible, modo oscuro y `prefers-reduced-motion`. Sin auditoría completa de contraste. |
| 18 | Seguridad (`krea-auditoria-seguridad`) | ❓ | No consta que se haya pasado. Propuesta: pasarla al Worker antes de activar el cobro. |
| 19 | Registro de actividades y EIPD | ❓ | Con los datos de salud solo en el móvil, probablemente no hace falta EIPD; registro de actividades breve sí (ventas y licencias). Propuesta: confirmarlo con la gestoría al revisar los textos. |
| 20 | Baja de correos de marketing | ➖ | No se envían correos comerciales; solo los de servicio de Lemon Squeezy (factura y licencia). |
| 21 | Plazo de conservación y borrado programado | ✅ | Claims del Worker se borran solos a los 30 días; datos de la app los borra el usuario; contables 6 años. Consultas: «hasta resolverlas», sin plazo fijo (❓ Kike: propuesta, borrar correos de soporte a los 12 meses). |
| 22 | Datos que van a la IA | ➖ | No hay IA. |
| 23 | Lista pública de servicios que tocan los datos | ✅ | En la privacidad: Lemon Squeezy y Cloudflare, con país (Google Fonts ya no se usa). Falta Telegram, pero no recibe datos personales. Si se aloja el correo en OVH (Zimbra), añadirlo. |
| 24 | SDK y rastreo de terceros | ✅ | Sin analítica, publicidad, mapas, vídeos ni CDN. Arreglado el 05-12-2026: tipografías alojadas en `fonts/` y apartado 5 de la privacidad cambiado (versión 1.1). Comprobado: ninguna petición a otros dominios en web, app y legal. |
| 25 | Menores de 14 (tutor) | ➖ | Solo mayores de 18; no se piden datos a menores. |
| 26 | Plan de brechas de seguridad | ❓ | No existe. Propuesta: una nota de una página (`BRECHAS.md`) con: quién lo lleva (Kike), qué datos hay (Worker: licencias; Lemon Squeezy), aviso a la AEPD en 72 h y a los compradores si hay riesgo. |
| 27 | Cancelar tan fácil como contratar / botón de desistimiento | ➖/❓ | No hay suscripción: nada que cancelar. El botón de desistimiento de la Directiva 2023/2673 podría aplicar a la compra; con la renuncia del art. 103 m) y la garantía de 14 días, propuesta: un enlace «Pedir la devolución» en Ajustes que abra un correo a `contacto@kreavance.es` con el número de licencia. Que lo confirme la gestoría. |
| 28 | Aviso de renovación automática | ➖ | Pago único, sin renovaciones; la prueba no cobra nada al terminar. |
| 29 | Política de reembolsos visible antes de pagar y en la cuenta | ✅ | En el muro de pago, en la FAQ y en las condiciones. Ajustes no la repite (cabría con el enlace del punto 27). |
| 30 | Temporizadores u ofertas falsas | ✅ | El precio de lanzamiento tenía fecha real (30-11-2026) y desaparece solo; ya pasó. «Quedan N días» de prueba es real. |
| 31 | Aceptar/Rechazar igual de visibles; nada premarcado | ✅ | «Ahora no» visible en el muro de pago; casilla nueva sin marcar. La casilla «Que Airi me hable en voz alta» va marcada, pero es una preferencia, no un consentimiento. |
| 32 | Reseñas reales | ➖ | No hay reseñas ni valoraciones. |
| 33 | Promesas que se cumplen | ❓ | Nada de «garantizado» ni «el mejor». Duda: «Desbloquea Aire **para siempre**» depende de que el servicio exista. Propuesta: «Pago único, sin suscripción» o añadir en condiciones qué pasa si se cierra Aire. Datos de salud citados a OMS/CDC ✅. |
| 34 | Logos de otras marcas | ➖ | No hay. |
| 35 | Licencias del código de terceros | ✅ | Sin librerías: todo el código es propio. Fuentes con licencia OFL (`fonts/OFL-*.txt`). |
| 36 | Contenido generado con IA marcado | ❓ | Si las fotos de portada (personas realistas) son de IA, propuesta: pie discreto «Imágenes creadas con IA» en la web y la app. |
| 37 | Contenido de usuarios (denuncia, DSA) | ➖ | Los usuarios no publican nada; todo es privado en su móvil. |

**Lo más grave antes de cobrar:** rellenar el aviso legal y el NIF del pie (punto 1 y tabla de abajo), contratos de proveedores (14) y plan de brechas (26).

### Lo que el navegador manda fuera y las 6 piezas mínimas (05-12-2026)

| Pieza | Estado | Nota |
|---|---|---|
| Gestor de cookies | ➖ | Solo almacenamiento técnico (`localStorage` y caché sin conexión); sin analítica ni píxeles, así que no hace falta aviso. Si se añade analítica, gestor con «Aceptar», «Rechazar» y «Configurar» igual de grandes. |
| Fuentes en nuestro servidor | ✅ | `fonts/fonts.css` + 8 `.woff2` (latin y latin-ext) + `OFL-*.txt`. El service worker (`aire-v20`) las guarda para usar sin conexión. Ningún `fonts.googleapis`/`fonts.gstatic` en el repo. |
| Mapas, vídeos, librerías o iconos de fuera | ➖ | No hay. |
| Analítica y píxeles | ➖ | No hay. Comprobado en el navegador: cero peticiones a otros dominios al abrir web, app y legal. |
| Formulario con información básica y casilla | ➖ | No hay formularios que manden datos: el perfil se queda en el móvil. Contacto solo por email. |
| Aviso legal con titular y NIF en el pie | ❌ | El pie de la web, la app (Ajustes y bienvenida) y la legal enlaza al aviso legal, pero no muestra nombre ni NIF, y el aviso legal aún tiene los huecos. ❓ Kike, al darse de alta: propuesta «© 2026 [Nombre] (KREAVANCE) · NIF [NIF]» en los tres pies. |
| Desistimiento antes de «Pagar» | ❓ | Antes del botón: casilla de activación inmediata con renuncia (art. 103 m) y 14 días de garantía de devolución. Falta el **modelo de formulario de desistimiento** (anexo B LGDCU). Propuesta: añadirlo en `/legal/#condiciones` y enlazarlo junto a la casilla; que lo confirme la gestoría, porque con la renuncia el derecho no aplica. |
| Imágenes con origen apuntado | ❓ | Igual que el punto 15: falta `img/CREDITOS.md` con la herramienta (Figma/IA) y licencia de cada imagen. Lo sabe Kike. |
