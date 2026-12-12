import Link from "next/link";

const menu = [
  ["/servicios", "Servicios"],
  ["/nosotros", "Nosotros"],
  ["/#metodologia", "Cómo trabajamos"],
  ["/#contacto", "Contacto"],
];

export const experiencia = [
  ["Empresas", "Agroindustria exportadora de fruta fresca, y distribución y servicios de maquinaria."],
  ["Emprendimiento", "Negocios propios en el rubro inmobiliario, la fabricación de alimentos y el retail."],
  ["Docencia", "Cátedras universitarias de finanzas, optimización, estadística y matemáticas."],
];

export const boton =
  "inline-block rounded-[3px] border px-8 py-3.5 font-semibold hover:border-dorado";
export const bloque = "py-[68px] sm:py-[104px]";

export function Cabecera() {
  return (
    <header className="top-0 z-10 border-b border-[#333] bg-carbon text-calido sm:sticky">
      <div className="ancho flex min-h-[72px] flex-wrap items-center justify-between gap-4 py-2">
        <Link href="/" className="flex items-center gap-3">
          <img src="/img/montana.svg" alt="" width="54" height="36" />
          <span>
            <span className="block font-serif text-[1.6rem] italic leading-none">Alto Páramo Limitada</span>
            <span className="block text-base leading-snug text-dorado">Inversiones y Asesorías</span>
          </span>
        </Link>
        <nav aria-label="Principal" className="flex flex-wrap gap-x-3.5 text-base sm:gap-x-7 sm:text-[1.05rem]">
          {menu.map(([href, texto]) => (
            <Link key={href} href={href} className="py-2 hover:text-dorado">
              {texto}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Pie() {
  return (
    <footer className="border-t border-[#333] bg-carbon py-10 text-base text-[#bcb9b0]">
      <div className="ancho flex flex-wrap justify-between gap-x-8 gap-y-2">
        <p>Alto Páramo Limitada, Inversiones y Asesorías</p>
        <p>
          Región de O&apos;Higgins, Chile ·{" "}
          <Link href="/privacidad" className="underline underline-offset-4 hover:text-dorado">
            Privacidad
          </Link>
        </p>
      </div>
    </footer>
  );
}

export function TituloPagina({ titulo, children }) {
  return (
    <div className="bg-carbon py-[68px] text-calido sm:py-[88px]">
      <div className="ancho">
        <h1 className="mb-5 max-w-[22ch] text-balance text-[clamp(2.4rem,5vw,3.8rem)]">{titulo}</h1>
        <p className="max-w-[60ch] text-xl leading-relaxed text-claro">{children}</p>
      </div>
    </div>
  );
}

export function Encabezado({ titulo, children, oscuro = false }) {
  return (
    <>
      <h2 className="mb-5 max-w-[24ch] text-balance text-[clamp(2.1rem,4vw,3.2rem)]">{titulo}</h2>
      <p className={`mb-14 max-w-[62ch] ${oscuro ? "text-claro" : "text-suave"}`}>{children}</p>
    </>
  );
}

export function Rejilla({ elementos, columnas, oscuro = false }) {
  return (
    <div className={`grid gap-x-12 ${columnas}`}>
      {elementos.map(([titulo, texto]) => (
        <div key={titulo} className={`border-t pt-6 pb-11 ${oscuro ? "border-[#55534c]" : "border-carbon"}`}>
          <h3 className="mb-3 text-[1.75rem]">{titulo}</h3>
          <p className={oscuro ? "text-claro" : "text-suave"}>{texto}</p>
        </div>
      ))}
    </div>
  );
}

export function Invitacion() {
  return (
    <section className={`${bloque} bg-calido`}>
      <div className="ancho">
        <h2 className="mb-6 text-balance text-[clamp(2.1rem,4vw,3.2rem)]">Conversemos sobre tu negocio</h2>
        <Link href="/#contacto" className={`${boton} border-carbon bg-carbon text-calido`}>
          Ir a contacto
        </Link>
      </div>
    </section>
  );
}
