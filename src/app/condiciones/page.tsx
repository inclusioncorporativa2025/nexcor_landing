import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Condiciones de Servicio",
  description:
    "Condiciones generales de uso del sitio web nexcor.es y de los servicios de tecnología, IA y automatización de NexCor.",
  path: "/condiciones",
});

export default function CondicionesPage() {
  return (
    <LegalPage title="Condiciones de Servicio" updatedAt="25 de agosto de 2026">
      <h2>1. Información general</h2>
      <p>
        Las presentes Condiciones de Servicio (en adelante, las
        &quot;Condiciones&quot;) regulan el acceso y uso del sitio web{" "}
        <a href="https://nexcor.es">nexcor.es</a> (en adelante, el
        &quot;Sitio Web&quot;), titularidad de <strong>NexCor IA Solutions</strong>{" "}
        (en adelante, &quot;NexCor&quot;), con domicilio en C/ Travesía de Vigo
        207 B, local 3, así como la relación con los servicios de tecnología,
        inteligencia artificial, automatización y desarrollo de software
        ofrecidos por la empresa.
      </p>
      <p>
        El acceso al Sitio Web atribuye la condición de usuario e implica la
        aceptación plena de estas Condiciones. Si no está de acuerdo con ellas,
        debe abstenerse de utilizar el Sitio Web.
      </p>

      <h2>2. Objeto</h2>
      <p>
        NexCor proporciona a través del Sitio Web información corporativa sobre
        sus servicios y canales de contacto para que empresas y profesionales
        puedan solicitar información, evaluar soluciones tecnológicas o iniciar
        una relación comercial.
      </p>
      <p>
        Salvo pacto expreso por escrito, el contenido del Sitio Web tiene
        carácter informativo y no constituye una oferta contractual vinculante.
      </p>

      <h2>3. Servicios profesionales</h2>
      <p>
        Los servicios de NexCor —incluyendo consultoría, desarrollo de software,
        automatización, integración de inteligencia artificial y proyectos
        digitales a medida— se regirán por propuestas, presupuestos, contratos
        o acuerdos específicos suscritos con cada cliente. En caso de conflicto
        entre estas Condiciones y un contrato particular, prevalecerá lo
        acordado en el documento contractual.
      </p>

      <h2>4. Uso permitido del Sitio Web</h2>
      <p>El usuario se compromete a utilizar el Sitio Web de forma lícita y a:</p>
      <ul>
        <li>
          No realizar actividades que puedan dañar, inutilizar, sobrecargar o
          deteriorar el Sitio Web o impedir su normal utilización.
        </li>
        <li>
          No intentar acceder sin autorización a sistemas, datos o recursos de
          NexCor o de terceros.
        </li>
        <li>
          No utilizar el Sitio Web para transmitir contenido ilícito,
          difamatorio, fraudulento o que vulnere derechos de terceros.
        </li>
        <li>
          Facilitar información veraz y actualizada cuando utilice formularios
          de contacto u otros medios de comunicación.
        </li>
      </ul>

      <h2>5. Propiedad intelectual e industrial</h2>
      <p>
        Todos los contenidos del Sitio Web —incluyendo textos, diseño, código,
        logotipos, imágenes, marcas, gráficos y elementos visuales— son
        propiedad de NexCor o de terceros licenciantes y están protegidos por la
        legislación aplicable en materia de propiedad intelectual e industrial.
      </p>
      <p>
        Queda prohibida su reproducción, distribución, comunicación pública,
        transformación o cualquier otro uso no autorizado expresamente por
        NexCor.
      </p>

      <h2>6. Enlaces a terceros</h2>
      <p>
        El Sitio Web puede incluir enlaces a sitios web de terceros. NexCor no
        controla ni asume responsabilidad por el contenido, políticas o
        prácticas de dichos sitios. El acceso a ellos se realiza bajo la
        exclusiva responsabilidad del usuario.
      </p>

      <h2>7. Limitación de responsabilidad</h2>
      <p>
        NexCor trabaja para mantener el Sitio Web operativo y actualizado, pero
        no garantiza la ausencia de errores, interrupciones, virus u otros
        elementos lesivos derivados del uso de Internet.
      </p>
      <p>
        En la medida permitida por la ley, NexCor no será responsable de daños
        indirectos, lucro cesante o perjuicios derivados del uso o imposibilidad
        de uso del Sitio Web, salvo en casos de dolo o negligencia grave
        debidamente acreditados.
      </p>

      <h2>8. Protección de datos</h2>
      <p>
        El tratamiento de datos personales se describe en nuestra{" "}
        <a href="/privacidad">Política de Privacidad</a>. Le recomendamos
        leerla antes de facilitar cualquier dato a través del Sitio Web.
      </p>

      <h2>9. Modificaciones</h2>
      <p>
        NexCor se reserva el derecho de modificar en cualquier momento el
        Sitio Web y las presentes Condiciones. Las modificaciones serán
        aplicables desde su publicación en esta página. El uso continuado del
        Sitio Web tras dichos cambios implicará su aceptación.
      </p>

      <h2>10. Legislación aplicable y jurisdicción</h2>
      <p>
        Estas Condiciones se rigen por la legislación española. Para la
        resolución de cualquier controversia derivada del acceso o uso del
        Sitio Web, las partes se someten a los Juzgados y Tribunales que
        correspondan conforme a la normativa aplicable, sin perjuicio de los
        derechos imperativos que puedan asistir a consumidores y usuarios.
      </p>

      <h2>11. Contacto</h2>
      <p>
        Para cualquier consulta relacionada con estas Condiciones, puede
        escribirnos a <a href="mailto:info@nexcor.es">info@nexcor.es</a>.
        Teléfono: <a href="tel:+34886137361">886 137 361</a>.
      </p>
    </LegalPage>
  );
}
