import { Cabecera, Pie, TituloPagina, Encabezado, Rejilla, Invitacion, experiencia, bloque } from "../../components/sitio";

export const metadata = {
  title: "Nosotros | Alto Páramo Limitada",
  description: "Firma de dos socios de la Región de O'Higgins dedicada a inversiones y asesorías.",
};

const forma = [
  ["Trato directo", "Somos una firma de dos socios: conversas con quienes hacen el trabajo."],
  ["Alcance claro", "Antes de comenzar sabes qué haremos, en qué plazo y a qué costo."],
  ["Reserva", "La información de tu negocio se usa solo para el trabajo que nos encargas."],
];

export default function Nosotros() {
  return (
    <>
      <Cabecera />
      <main>
        <TituloPagina titulo="Una firma de la Región de O'Higgins">
          Alto Páramo Limitada es una sociedad de dos socios dedicada a inversiones y asesorías. Acompañamos a quienes
          están comenzando un negocio y a empresas que ya están en marcha.
        </TituloPagina>

        <section className={bloque}>
          <div className="ancho">
            <Encabezado sobretitulo="Trayectoria" titulo="Experiencia en empresas, negocios propios y aulas">
              Más de 13 años en control de gestión, finanzas corporativas y contraloría, con reporte a directorio y
              gestión de equipos.
            </Encabezado>
            <Rejilla elementos={experiencia} columnas="md:grid-cols-3" />
          </div>
        </section>

        <section className={`${bloque} bg-carbon text-calido`}>
          <div className="ancho">
            <Encabezado sobretitulo="Nuestra forma de trabajar" titulo="Lo que puedes esperar" oscuro>
              Tres compromisos que mantenemos en cada encargo.
            </Encabezado>
            <Rejilla elementos={forma} columnas="md:grid-cols-3" oscuro />
          </div>
        </section>

        <Invitacion />
      </main>
      <Pie />
    </>
  );
}
