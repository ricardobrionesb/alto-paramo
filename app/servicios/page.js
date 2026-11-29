import { Cabecera, Pie, TituloPagina, Invitacion } from "../../components/sitio";

export const metadata = {
  title: "Servicios | Alto Páramo Limitada",
  description:
    "Diseño y validación de negocios, financiamiento, escalamiento, formalización, directorio y asesoría financiera.",
};

const servicios = [
  {
    titulo: "Diseño de nuevos negocios",
    para: "Tienes una oportunidad o una idea y quieres darle forma antes de invertir.",
    hacemos: "Definimos contigo la propuesta de valor, los clientes, la fuente de ingresos y la estructura de costos.",
    recibes: "Un modelo de negocio escrito, con sus supuestos principales y una primera estimación económica.",
  },
  {
    titulo: "Validación de negocios",
    para: "Ya definiste la idea, pero aún no sabes si los clientes pagarán por ella.",
    hacemos: "Identificamos los supuestos más riesgosos y diseñamos pruebas acotadas para contrastarlos.",
    recibes: "Los resultados de las pruebas y una recomendación: avanzar, ajustar o detenerse.",
  },
  {
    titulo: "Búsqueda de financiamiento",
    para: "Necesitas recursos para partir, invertir o sostener el crecimiento.",
    hacemos: "Estimamos cuánto necesitas, revisamos alternativas y preparamos los antecedentes para presentarte.",
    recibes: "Proyecciones financieras, plan de negocios y material para bancos, fondos o inversionistas.",
  },
  {
    titulo: "Escalamiento",
    para: "Tu negocio funciona y quieres crecer sin perder rentabilidad ni caja.",
    hacemos: "Analizamos la rentabilidad por producto o línea, la capacidad, los procesos y los recursos requeridos.",
    recibes: "Un plan de crecimiento con prioridades, necesidades de caja e indicadores de seguimiento.",
  },
  {
    titulo: "Formalización y directorio",
    para: "Quieres ordenar la empresa, separar roles o tomar las decisiones con un directorio.",
    hacemos: "Ordenamos la estructura y los roles, y ayudamos a instalar el directorio y su forma de trabajo.",
    recibes: "Definición de funciones, calendario de reuniones y un formato de reporte para el directorio.",
  },
  {
    titulo: "Asesoría financiera y de gestión",
    para: "Necesitas información confiable para decidir mes a mes.",
    hacemos: "Revisamos presupuesto, flujo de caja, costos y control interno.",
    recibes: "Herramientas de control e indicadores adaptados al tamaño de tu empresa.",
  },
];

const apartados = [
  ["Para quién", "para"],
  ["Qué hacemos", "hacemos"],
  ["Qué recibes", "recibes"],
];

export default function Servicios() {
  return (
    <>
      <Cabecera />
      <main>
        <TituloPagina titulo="Servicios">
          Seis áreas de trabajo, que puedes contratar por separado o como parte de un mismo proceso. El alcance, los
          plazos y los honorarios se acuerdan antes de comenzar.
        </TituloPagina>
        {servicios.map((servicio, indice) => (
          <section key={servicio.titulo} className={`py-14 sm:py-20 ${indice % 2 ? "bg-calido" : ""}`}>
            <div className="ancho grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
              <h2 className="text-balance text-[clamp(2rem,3.5vw,2.7rem)]">{servicio.titulo}</h2>
              <dl>
                {apartados.map(([nombre, campo]) => (
                  <div key={campo} className="grid gap-1 border-t border-linea py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="font-semibold">{nombre}</dt>
                    <dd className="text-suave">{servicio[campo]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}
        <Invitacion />
      </main>
      <Pie />
    </>
  );
}
