import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Política de Privacidad",
  description:
    "Política de privacidad de NexCor: tratamiento de datos personales, derechos del usuario y cumplimiento del RGPD y la LOPDGDD.",
  path: "/privacidad",
});

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de Privacidad" updatedAt="25 de agosto de 2026">
      <h2>Responsable del tratamiento de los datos</h2>
      <p>
        El responsable del tratamiento de tus datos es{" "}
        <strong>NexCor IA Solutions</strong> (en adelante, &quot;NexCor&quot;).
        Puedes ponerte en contacto con nosotros a través de los siguientes
        medios:
      </p>
      <ul>
        <li>
          <strong>Dirección:</strong> C/ Travesía de Vigo 207 B, local 3
        </li>
        <li>
          <strong>Teléfono:</strong>{" "}
          <a href="tel:+34886137361">886 137 361</a>
        </li>
        <li>
          <strong>Correo electrónico:</strong>{" "}
          <a href="mailto:info@nexcor.es">info@nexcor.es</a>
        </li>
      </ul>
      <p>
        Estamos disponibles para atenderte en todo lo relacionado con la gestión
        de tus datos personales.
      </p>

      <h2>Cumplimiento normativo</h2>
      <p>
        En NexCor nos comprometemos a cumplir con las normativas vigentes en
        materia de protección de datos, tales como el Reglamento General de
        Protección de Datos (RGPD) y la Ley Orgánica de Protección de Datos y
        Garantía de los Derechos Digitales (LOPDGDD), así como cualquier otra
        legislación que la complemente o sustituya.
      </p>

      <h2>Finalidades del tratamiento de los datos</h2>
      <p>
        Los datos personales que recojamos serán tratados para las siguientes
        finalidades:
      </p>
      <ul>
        <li>
          <strong>Atención a consultas:</strong> Responder a las consultas y
          solicitudes que recibimos a través de diferentes medios, incluyendo
          teléfono, correo electrónico o formularios web, así como para
          gestionar cualquier duda, sugerencia o reclamación relacionada con
          nuestros servicios.
        </li>
        <li>
          <strong>Prestación de servicios:</strong> Proporcionar los servicios
          solicitados, incluyendo soluciones de tecnología, inteligencia
          artificial, automatización, desarrollo de software a medida,
          asesoramiento técnico y la elaboración de informes y evaluaciones que
          sean necesarios.
        </li>
        <li>
          <strong>Gestión de la relación comercial:</strong> Mantener y
          gestionar nuestra relación contigo como cliente, incluyendo la oferta
          y contratación de servicios digitales y el seguimiento de proyectos
          contratados con NexCor.
        </li>
        <li>
          <strong>Datos de contacto y empresarios individuales:</strong> Tratar
          los datos de empresarios individuales y personas de contacto de
          empresas, ya sea para relaciones comerciales, transaccionales o de
          otra índole.
        </li>
        <li>
          <strong>Procesos de selección de personal:</strong> Gestionar los
          currículums vitae recibidos para su inclusión en los procesos de
          selección de personal que realizamos.
        </li>
        <li>
          <strong>Navegación y mejora del sitio web:</strong> Analizar el uso de
          la web, recordar preferencias —como el modo claro u oscuro— y
          garantizar la seguridad del sitio mediante cookies o tecnologías
          similares, cuando resulte necesario.
        </li>
      </ul>

      <h2>Base legal para el tratamiento</h2>
      <p>
        El tratamiento de tus datos se basa en el consentimiento que nos otorgas
        al marcar la casilla correspondiente en los formularios de nuestra web o
        en otros medios dispuestos para este fin. También puede estar basado en
        la ejecución de un contrato o en la aplicación de medidas
        precontractuales solicitadas por ti, así como en nuestro interés
        legítimo, siempre y cuando no prevalezcan tus derechos y libertades
        fundamentales.
      </p>

      <h2>Cesión de datos a terceros</h2>
      <p>
        NexCor no compartirá tus datos con terceros, salvo que exista una
        obligación legal. Se podrán ceder, en su caso, a organismos como la
        Agencia Tributaria, entidades financieras o proveedores tecnológicos
        necesarios para la correcta prestación de nuestros servicios —por
        ejemplo, hosting, correo electrónico o herramientas de gestión—.
      </p>
      <p>
        Todos los terceros que gestionen tus datos actuarán bajo las garantías
        de protección de datos estipuladas por la normativa, siempre que operen
        dentro del Espacio Económico Europeo (EEE) o con las garantías
        adecuadas previstas por el RGPD en caso de transferencias
        internacionales.
      </p>

      <h2>Seguridad de los datos</h2>
      <p>
        Adoptamos todas las medidas técnicas y organizativas necesarias para
        proteger tus datos personales y evitar su acceso no autorizado,
        alteración, pérdida o tratamiento indebido, garantizando la seguridad de
        los mismos según el estado de la tecnología y los riesgos asociados al
        tratamiento.
      </p>

      <h2>Ejercicio de derechos</h2>
      <p>
        Tienes derecho a acceder, rectificar, suprimir, oponerte, limitar el
        tratamiento y solicitar la portabilidad de tus datos. Para ejercer
        estos derechos, puedes dirigirte a:
      </p>
      <ul>
        <li>
          <strong>Dirección:</strong> C/ Travesía de Vigo 207 B, local 3
        </li>
        <li>
          <strong>Correo electrónico:</strong>{" "}
          <a href="mailto:info@nexcor.es">info@nexcor.es</a>
        </li>
      </ul>
      <p>
        Es necesario que acredites tu identidad mediante una copia de tu DNI o
        documento similar y especifiques el derecho que deseas ejercer. Si
        consideras que no has obtenido una respuesta adecuada, tienes derecho a
        presentar una reclamación ante la Agencia Española de Protección de
        Datos (
        <a
          href="https://www.aepd.es"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.aepd.es
        </a>
        ).
      </p>

      <h2>Plazo de conservación de los datos</h2>
      <p>
        Los datos se conservarán mientras se mantenga la relación contractual o
        hasta que solicites su supresión. Tras finalizar la relación,
        mantendremos los datos durante el tiempo que establezcan las
        obligaciones legales aplicables.
      </p>

      <h2>Cambios en esta política</h2>
      <p>
        NexCor podrá modificar la presente Política de Privacidad para adaptarla
        a cambios normativos o a la evolución del sitio web. La versión vigente
        estará siempre disponible en esta página con indicación de la fecha de
        actualización.
      </p>
    </LegalPage>
  );
}
