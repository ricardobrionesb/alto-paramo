import { Cabecera, Pie, TituloPagina, bloque } from "../../components/sitio";

export const metadata = {
  title: "Presentación | Alto Páramo Limitada",
  description: "Presentación de seis diapositivas sobre el sitio de Alto Páramo Limitada.",
  robots: { index: false, follow: false },
};

export default function Presentacion() {
  return (
    <>
      <Cabecera />
      <main>
        <TituloPagina titulo="Presentación">
          Seis diapositivas sobre este sitio: el problema, a quién va dirigido, qué hace, cómo funciona, por qué ahora y
          qué necesitamos. Avanza con las flechas del teclado o con los botones.
        </TituloPagina>

        <section className={`${bloque} bg-calido`}>
          <div className="ancho">
            <iframe
              src="/slides.html"
              title="Presentación de Alto Páramo Limitada, seis diapositivas"
              allowFullScreen
              className="block h-[78vh] w-full border border-linea bg-carbon md:aspect-video md:h-auto"
            />
            <p className="mt-6 text-suave">
              <a href="/slides.html" className="underline underline-offset-4 hover:text-dorado-oscuro">
                Abrir la presentación en pantalla completa
              </a>
            </p>
          </div>
        </section>
      </main>
      <Pie />
    </>
  );
}
