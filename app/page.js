import Link from "next/link";
import { Cabecera, Pie, Encabezado, experiencia, boton, bloque } from "../components/sitio";
import { Montana } from "../components/montana";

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

// Altura de cada etapa en pantallas anchas: la fila sube como una ladera
const ascenso = ["lg:mt-36", "lg:mt-24", "lg:mt-12", "lg:mt-0"];

export default function Inicio() {
  return (
    <>
      <Cabecera />

      <main>
        <div id="inicio" className="overflow-hidden bg-carbon text-calido">
          <div className="mx-auto grid max-w-[1700px] lg:min-h-[min(780px,calc(100svh-72px))]">
            <div className="ancho z-[1] self-start pt-14 sm:pt-24 lg:col-start-1 lg:row-start-1 lg:self-center lg:py-16">
              <h1 className="mb-7 max-w-[13ch] text-balance text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[1.04]">
                Decisiones de negocio con números claros
              </h1>
              <p className="mb-10 max-w-[34ch] text-xl leading-relaxed text-claro">
                Acompañamos a emprendedores y empresas en marcha a probar, financiar, ordenar y hacer crecer sus
                negocios, desde la Región de O&apos;Higgins.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#contacto" className={`${boton} border-calido bg-calido text-carbon`}>
                  Conversemos
                </a>
                <a href="#servicios" className={boton}>
                  Ver servicios
                </a>
              </div>
            </div>
            <Montana className="mt-8 h-auto w-full self-end text-calido lg:col-start-1 lg:row-start-1 lg:mt-0 lg:w-[62%] lg:justify-self-end" />
          </div>
        </div>

        <section className={bloque}>
          <div className="ancho">
            <Encabezado titulo="Para quien comienza y para quien ya está en marcha">
              Cada etapa de un negocio exige respuestas distintas. Partimos por entender la tuya.
            </Encabezado>
            <div className="grid gap-12 md:grid-cols-2 md:gap-20">
              {publicos.map(([titulo, texto]) => (
                <div key={titulo}>
                  <h3 className="mb-4 text-[clamp(2rem,3.2vw,2.6rem)]">{titulo}</h3>
                  <p className="max-w-[46ch] text-suave">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="servicios" className={`${bloque} bg-calido`}>
          <div className="ancho">
            <Encabezado titulo="Seis áreas de trabajo">
              Se pueden contratar por separado o como parte de un mismo proceso.
            </Encabezado>
            <ul className="mb-12 grid gap-x-20 md:grid-cols-2">
              {servicios.map(([titulo, texto]) => (
                <li key={titulo} className="border-t border-linea py-7">
                  <h3 className="mb-2 text-[1.75rem]">{titulo}</h3>
                  <p className="text-suave">{texto}</p>
                </li>
              ))}
            </ul>
            <Link href="/servicios" className={`${boton} border-carbon`}>
              Ver el detalle de los servicios
            </Link>
          </div>
        </section>

        <section id="metodologia" className={bloque}>
          <div className="ancho">
            <Encabezado titulo="Un proceso ordenado, con alcance conocido desde el principio">
              Sabrás qué haremos, en qué plazo y a qué costo antes de comprometerte.
            </Encabezado>
            <ol className="grid items-start gap-x-6 gap-y-8 lg:grid-cols-4">
              {pasos.map(([titulo, texto], indice) => (
                <li
                  key={titulo}
                  className={`border-l border-dorado-oscuro pl-6 text-suave lg:border-t lg:border-l-0 lg:pt-5 lg:pr-4 lg:pl-0 ${ascenso[indice]}`}
                >
                  <span aria-hidden="true" className="block font-serif text-[2.6rem] leading-tight text-dorado-oscuro">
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
            <Encabezado titulo="Asesoramos desde lo que hemos hecho" oscuro>
              Más de 13 años en control de gestión, finanzas corporativas y contraloría, con reporte a directorio y
              gestión de equipos.
            </Encabezado>
            <dl>
              {experiencia.map(([titulo, texto]) => (
                <div key={titulo} className="grid gap-2 border-t border-[#55534c] py-7 md:grid-cols-[1fr_2fr] md:gap-10">
                  <dt className="font-serif text-[1.75rem] leading-[1.12]">{titulo}</dt>
                  <dd className="max-w-[60ch] text-claro">{texto}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contacto" className={`${bloque} bg-calido`}>
          <div className="ancho">
            <h2 className="mb-5 text-balance text-[clamp(2.1rem,4vw,3.2rem)]">Cuéntanos en qué está tu negocio</h2>
            <p className="mb-8 max-w-[62ch] text-suave">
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
