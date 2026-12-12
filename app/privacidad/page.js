import { Cabecera, Pie, TituloPagina, bloque } from "../../components/sitio";

export const metadata = {
  title: "Política de privacidad | Alto Páramo Limitada",
  description: "Cómo usamos los datos que nos dejas en el formulario de contacto.",
};

const apartados = [
  ["Quiénes somos", "Alto Páramo Limitada, Inversiones y Asesorías, de la Región de O'Higgins, Chile."],
  [
    "Qué datos recibimos",
    "El mensaje que escribes en el formulario y, solo si quieres, tu correo y tu teléfono. Si no dejas un dato de contacto, no podremos responderte.",
  ],
  [
    "Para qué los usamos",
    "Para leer tu mensaje y responderte o contactarte. No los usamos para publicidad ni los entregamos a terceros para otros fines.",
  ],
  [
    "Cómo viajan",
    "Tu mensaje se envía por correo electrónico a la firma mediante un servicio de envío de correo (Resend), y este sitio está alojado en Vercel. Ambos procesan los datos solo para entregar el mensaje y pueden hacerlo en servidores fuera de Chile.",
  ],
  [
    "Cuánto tiempo los conservamos",
    "El sitio no guarda tu mensaje en una base de datos. Queda en la bandeja de correo de la firma mientras sea necesario para atenderte.",
  ],
  [
    "Tus derechos",
    "Puedes pedir que te informemos qué datos tuyos tenemos, que los corrijamos o que los eliminemos. Escríbenos por el formulario de contacto.",
  ],
  ["Cookies", "Este sitio no usa cookies de seguimiento ni de publicidad."],
];

export default function Privacidad() {
  return (
    <>
      <Cabecera />
      <main>
        <TituloPagina titulo="Política de privacidad">
          Qué datos nos dejas al escribirnos, para qué los usamos y cómo puedes pedir que los eliminemos.
        </TituloPagina>
        <section className={bloque}>
          <div className="ancho">
            <dl>
              {apartados.map(([titulo, texto]) => (
                <div key={titulo} className="grid gap-2 border-t border-linea py-7 md:grid-cols-[1fr_2fr] md:gap-10">
                  <dt className="font-serif text-[1.75rem] leading-[1.12]">{titulo}</dt>
                  <dd className="max-w-[60ch] text-suave">{texto}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-base text-suave">Última actualización: diciembre de 2026.</p>
          </div>
        </section>
      </main>
      <Pie />
    </>
  );
}
