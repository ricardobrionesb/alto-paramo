"use client";

import Link from "next/link";
import { useState } from "react";
import { boton } from "./sitio";

const campo =
  "block w-full border border-carbon bg-white px-4 py-3 text-[1.1875rem] leading-snug placeholder:text-[#7a7a76] focus-visible:outline-offset-0";
const etiqueta = "mb-2 block font-semibold";

export default function FormularioContacto() {
  const [estado, setEstado] = useState("inactivo"); // inactivo | enviando | enviado | error
  const [aviso, setAviso] = useState("");

  async function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = Object.fromEntries(new FormData(formulario));
    setEstado("enviando");
    setAviso("");
    try {
      const respuesta = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const resultado = await respuesta.json().catch(() => ({}));
      if (respuesta.ok && resultado.ok) {
        formulario.reset();
        setEstado("enviado");
      } else {
        setAviso(resultado.error || "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.");
        setEstado("error");
      }
    } catch {
      setAviso("No pudimos enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.");
      setEstado("error");
    }
  }

  if (estado === "enviado") {
    return (
      <div role="status" className="max-w-[720px] border-t border-carbon pt-6">
        <h3 className="mb-3 text-[1.75rem]">Gracias, recibimos tu mensaje</h3>
        <p className="mb-6 text-suave">Si dejaste un correo o un teléfono, te contactaremos pronto.</p>
        <button type="button" onClick={() => setEstado("inactivo")} className={`${boton} border-carbon`}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="max-w-[720px]" noValidate={false}>
      <div className="mb-8">
        <label htmlFor="mensaje" className={etiqueta}>
          Tu mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          placeholder="Cuéntanos brevemente qué necesitas."
          className={campo}
        />
      </div>

      <fieldset className="mb-8">
        <legend className="mb-1 font-semibold">¿Prefieres que te contactemos nosotros?</legend>
        <p className="mb-5 text-suave">
          Déjanos tu correo, tu teléfono o ambos. Sin un dato de contacto no podremos responderte.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="correo" className={etiqueta}>
              Correo <span className="font-normal text-suave">(opcional)</span>
            </label>
            <input id="correo" name="correo" type="email" maxLength={254} autoComplete="email" className={campo} />
          </div>
          <div>
            <label htmlFor="telefono" className={etiqueta}>
              Teléfono <span className="font-normal text-suave">(opcional)</span>
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              maxLength={20}
              autoComplete="tel"
              placeholder="+56 9 1234 5678"
              className={campo}
            />
          </div>
        </div>
      </fieldset>

      {/* Campo trampa: las personas no lo ven; los programas automáticos suelen llenarlo */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          No completar este campo
          <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={estado === "enviando"}
        className={`${boton} border-carbon bg-carbon text-calido disabled:opacity-60`}
      >
        {estado === "enviando" ? "Enviando…" : "Enviar mensaje"}
      </button>

      <p className="mt-5 text-base text-suave">
        Usaremos estos datos solo para responderte. Más información en nuestra{" "}
        <Link href="/privacidad" className="underline underline-offset-4 hover:text-dorado-oscuro">
          política de privacidad
        </Link>
        .
      </p>

      <p role="alert" className={`mt-4 border-l-2 border-dorado-oscuro pl-4 ${estado === "error" ? "" : "hidden"}`}>
        {aviso}
      </p>
    </form>
  );
}
