import { Cabecera, Pie, Encabezado, Rejilla, experiencia, boton, bloque } from "../components/sitio";

const publicos = [
  ["Emprendedores", "Tienes una idea o un negocio joven y necesitas saber si funciona, cuánto requiere y dónde conseguirlo."],
  ["Empresas en marcha", "Tu empresa ya opera y quieres formalizarla, instalar un directorio, ordenar las finanzas o crecer con control."],
];

const servicios = [
  ["Diseño de nuevos negocios", "Propuesta de valor, clientes, modelo de ingresos y estructura de costos antes de invertir."],
  ["Validación de negocios", "Pruebas acotadas con clientes reales para confirmar o descartar supuestos a tiempo."],
  ["Búsqueda de financiamiento", "Proyecciones, plan de negocios y preparación para presentarse ante bancos, fondos o inversionistas."],
  ["Escalamiento", "Rentabilidad por producto, capacidad, procesos y recursos necesarios para crecer sin perder la caja."],
  ["Formalización y directorio", "Constitución y orden de la empresa, definición de roles, puesta en marcha del directorio y su reportería."],
  ["Asesoría financiera y de gestión", "Presupuesto, flujo de caja, costos, indicadores y control interno."],
];

const pasos = [
  ["Reunión inicial", "Escuchamos tu situación y lo que quieres lograr."],
  ["Diagnóstico", "Revisamos cifras, procesos y mercado para identificar lo prioritario."],
  ["Plan de trabajo", "Proponemos alcance, entregables, plazos y honorarios."],
  ["Acompañamiento", "Ejecutamos junto a tu equipo y damos seguimiento a los resultados."],
];

export default function Inicio() {
  return (
    <>
      <Cabecera />

      <main>
        <div id="inicio" className="bg-carbon pt-12 pb-[68px] text-center text-calido sm:pt-20 sm:pb-[104px]">
          <div className="ancho">
            <img src="/img/montana.svg" alt="" width="260" height="173" className="mx-auto h-auto w-[min(260px,60%)]" />
            <p className="mt-4 font-serif text-[clamp(2.2rem,5vw,3.4rem)] italic leading-[1.15]">Alto Páramo Limitada</p>
            <p className="font-serif text-2xl text-dorado">Inversiones y Asesorías</p>
            <h1 className="mx-auto mt-14 mb-6 max-w-[22ch] text-balance text-[clamp(2.5rem,6vw,4.5rem)]">
              Decisiones de negocio con números claros
            </h1>
            <p className="mx-auto mb-10 max-w-[60ch] text-xl leading-relaxed text-claro">
              Acompañamos a emprendedores y empresas en marcha a probar, financiar, ordenar y hacer crecer sus
              negocios, desde la Región de O&apos;Higgins.
            </p>
            <a href="#contacto" className={`${boton} border-calido bg-calido text-carbon`}>
              Conversemos
            </a>
            <a href="#servicios" className={boton}>
              Ver servicios
            </a>
          </div>
        </div>

        <section className={bloque}>
          <div className="ancho">
            <Encabezado sobretitulo="A quién ayudamos" titulo="Para quien comienza y para quien ya está en marcha">
              Cada etapa de un negocio exige respuestas distintas. Partimos por entender la tuya.
            </Encabezado>
            <Rejilla elementos={publicos} columnas="md:grid-cols-2" />
          </div>
        </section>

        <section id="servicios" className={`${bloque} bg-calido`}>
          <div className="ancho">
            <Encabezado sobretitulo="Servicios" titulo="Seis áreas de trabajo">
              Se pueden contratar por separado o como parte de un mismo proceso.
            </Encabezado>
            <Rejilla elementos={servicios} columnas="md:grid-cols-2 lg:grid-cols-3" />
          </div>
        </section>

        <section id="metodologia" className={bloque}>
          <div className="ancho">
            <Encabezado sobretitulo="Cómo trabajamos" titulo="Un proceso ordenado, con alcance conocido desde el principio">
              Sabrás qué haremos, en qué plazo y a qué costo antes de comprometerte.
            </Encabezado>
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {pasos.map(([titulo, texto], indice) => (
                <li key={titulo} className="border-t border-linea pt-5 text-suave">
                  <span aria-hidden="true" className="block font-serif text-[2.6rem] text-dorado-oscuro">
                    {indice + 1}
                  </span>
                  <h3 className="mb-3 text-[1.75rem] text-carbon">{titulo}</h3>
                  {texto}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="experiencia" className={`${bloque} bg-carbon text-calido`}>
          <div className="ancho">
            <Encabezado sobretitulo="Experiencia" titulo="Asesoramos desde lo que hemos hecho" oscuro>
              Más de 13 años en control de gestión, finanzas corporativas y contraloría, con reporte a directorio y
              gestión de equipos.
            </Encabezado>
            <Rejilla elementos={experiencia} columnas="md:grid-cols-3" oscuro />
          </div>
        </section>

        <section id="contacto" className={`${bloque} bg-calido text-center`}>
          <div className="ancho">
            <p className="mb-2.5 text-base font-semibold text-dorado-oscuro">Contacto</p>
            <h2 className="mb-5 text-balance text-[clamp(2.1rem,4vw,3.2rem)]">Cuéntanos en qué está tu negocio</h2>
            <p className="mx-auto mb-8 max-w-[62ch] text-suave">
              La primera conversación sirve para entender tu necesidad y ver si podemos ayudar.
            </p>
            <p className="inline-block border border-dashed border-dorado-oscuro px-5 py-3 text-base">
              Versión de prueba: el formulario, WhatsApp y el correo se activarán en las próximas etapas.
            </p>
          </div>
        </section>
      </main>

      <Pie />
    </>
  );
}
