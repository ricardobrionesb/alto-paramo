// Recibe el formulario de contacto y lo envía por correo con Resend.
// El destinatario NO está en el código (el repositorio es público): viene de CONTACT_TO_EMAIL, configurada en Vercel.

const LIMITE_MENSAJES = 5; // por dirección y por ventana de tiempo
const VENTANA_MS = 10 * 60 * 1000;
const intentos = new Map(); // memoria de esta instancia: frena abusos simples, no es una defensa completa

const reCorreo = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const reTelefono = /^\+?[\d][\d\s()-]{5,18}\d$/;

function respuesta(cuerpo, estado = 200) {
  return Response.json(cuerpo, { status: estado, headers: { "Cache-Control": "no-store" } });
}

function demasiadosIntentos(ip) {
  const ahora = Date.now();
  const recientes = (intentos.get(ip) || []).filter((t) => ahora - t < VENTANA_MS);
  recientes.push(ahora);
  intentos.set(ip, recientes);
  if (intentos.size > 1000) intentos.clear();
  return recientes.length > LIMITE_MENSAJES;
}

const texto = (valor, max) => (typeof valor === "string" ? valor.trim().slice(0, max) : "");

export async function POST(request) {
  // Solo se acepta el envío desde este mismo sitio
  const origen = request.headers.get("origin");
  if (origen) {
    try {
      if (new URL(origen).host !== request.headers.get("host")) return respuesta({ ok: false, error: "Solicitud no válida." }, 403);
    } catch {
      return respuesta({ ok: false, error: "Solicitud no válida." }, 403);
    }
  }

  if (Number(request.headers.get("content-length")) > 10_000) {
    return respuesta({ ok: false, error: "El mensaje es demasiado largo." }, 413);
  }

  let datos;
  try {
    datos = await request.json();
  } catch {
    return respuesta({ ok: false, error: "Solicitud no válida." }, 400);
  }

  // Campo trampa lleno: se responde como si hubiera funcionado y no se envía nada
  if (texto(datos?.sitio_web, 200)) return respuesta({ ok: true });

  const mensaje = texto(datos?.mensaje, 2000);
  const correo = texto(datos?.correo, 254);
  const telefono = texto(datos?.telefono, 20);

  if (mensaje.length < 10) return respuesta({ ok: false, error: "Escribe un mensaje de al menos 10 caracteres." }, 400);
  if (correo && !reCorreo.test(correo)) return respuesta({ ok: false, error: "Revisa tu correo: no parece válido." }, 400);
  if (telefono && !reTelefono.test(telefono)) return respuesta({ ok: false, error: "Revisa tu teléfono: no parece válido." }, 400);

  const ip = (request.headers.get("x-forwarded-for") || "desconocida").split(",")[0].trim();
  if (demasiadosIntentos(ip)) {
    return respuesta({ ok: false, error: "Enviaste varios mensajes seguidos. Inténtalo de nuevo en unos minutos." }, 429);
  }

  const clave = process.env.RESEND_API_KEY;
  const destino = process.env.CONTACT_TO_EMAIL;

  if (!clave || !destino) {
    // En tu computador (sin claves) se simula el envío para poder probar la pantalla; no se guarda el contenido.
    if (process.env.NODE_ENV !== "production") {
      console.log(`[contacto] modo prueba: mensaje de ${mensaje.length} caracteres, no enviado.`);
      return respuesta({ ok: true });
    }
    console.error("[contacto] Faltan RESEND_API_KEY o CONTACT_TO_EMAIL.");
    return respuesta({ ok: false, error: "El envío no está disponible por ahora. Inténtalo más tarde." }, 503);
  }

  const cuerpo = [
    "Nuevo mensaje desde el sitio web de Alto Páramo.",
    "",
    mensaje,
    "",
    `Correo de contacto: ${correo || "no indicó"}`,
    `Teléfono de contacto: ${telefono || "no indicó"}`,
  ].join("\n");

  try {
    const envio = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Alto Páramo <onboarding@resend.dev>",
        to: [destino],
        subject: "Nuevo mensaje desde el sitio web",
        text: cuerpo,
        ...(correo ? { reply_to: correo } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!envio.ok) {
      console.error(`[contacto] Resend respondió ${envio.status}.`);
      return respuesta({ ok: false, error: "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos." }, 502);
    }
    return respuesta({ ok: true });
  } catch {
    console.error("[contacto] No se pudo contactar a Resend.");
    return respuesta({ ok: false, error: "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos." }, 502);
  }
}
