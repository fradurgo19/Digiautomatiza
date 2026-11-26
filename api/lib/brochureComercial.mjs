/**
 * Brochure comercial Digiautomatiza — plantilla HTML email-safe.
 * Diseñada para comerciales: vender servicios y enviar por correo.
 * Compatible con Gmail, Outlook y clientes móviles (tablas + estilos inline).
 */

const LOGO_URL =
  'https://res.cloudinary.com/dbufrzoda/image/upload/v1760908611/Captura_de_pantalla_2025-10-19_122805_v4gvpt.png';
const SITE_URL = 'https://www.digiautomatiza.co';
const CONTACT_EMAIL = 'digiautomatiza1@gmail.com';
const CONTACT_PHONE = '+57 313 368 3567';
const CONTACT_PHONE_TEL = '+573133683567';
const LINKEDIN_URL =
  'https://www.linkedin.com/company/automatizaci%C3%B3nconpowerplatform/?viewAsMember=true';
const FACEBOOK_URL =
  'https://www.facebook.com/p/Digiautomatiza-Innovaci%C3%B3n-Digital-61583996005929';

const SERVICIOS = [
  {
    icono: '🌐',
    titulo: 'Páginas Web',
    pitch: 'Presencia digital premium que convierte visitas en clientes.',
    beneficios: [
      'Arquitectura escalable y segura lista para crecer.',
      'SEO y Core Web Vitals optimizados desde el día uno.',
      'Integraciones con CRM, pagos, chatbots y analítica.',
    ],
    ideal: 'Empresas que necesitan catálogo vivo, portal o sitio corporativo de alto impacto.',
  },
  {
    icono: '💻',
    titulo: 'Aplicaciones Web',
    pitch: 'Digitalizamos procesos críticos en semanas, no en meses.',
    beneficios: [
      'Power Apps, React, Node.js, TypeScript y Java.',
      'Hasta 60% menos tiempo operativo con UX clara.',
      'Integración con ERP, Power Platform, SAP y BD corporativas.',
    ],
    ideal: 'Equipos que quieren tableros, flujos internos o portales a medida.',
  },
  {
    icono: '🤖',
    titulo: 'Chatbot con IA',
    pitch: 'Asesores inteligentes que responden, califican y venden 24/7.',
    beneficios: [
      'Modelos híbridos GPT / Llama con conocimiento de tu negocio.',
      'Tono de marca controlado y respuestas coherentes.',
      'WhatsApp, web, redes y contact centers en un solo flujo.',
    ],
    ideal: 'Empresas que buscan leads calificados sin subir la nómina de soporte.',
  },
  {
    icono: '⚙️',
    titulo: 'Automatización',
    pitch: 'Que la información fluya sola entre tus sistemas.',
    beneficios: [
      'n8n, Power Automate, Zapier y APIs propietarias.',
      'Monitoreo en tiempo real de cuellos de botella.',
      'Gobernanza, logs y auditorías corporativas.',
    ],
    ideal: 'Logística, finanzas, RRHH y marketing con tareas repetitivas.',
  },
  {
    icono: '📊',
    titulo: 'Análisis de Datos',
    pitch: 'De datos dispersos a decisiones rentables.',
    beneficios: [
      'Dashboards ejecutivos en Power BI o Looker.',
      'Alertas predictivas y escenarios simulados.',
      'Conectores a ERP, CRM, warehouses y nube.',
    ],
    ideal: 'Direcciones comerciales, financieras y de operaciones orientadas a KPI.',
  },
  {
    icono: '🏭',
    titulo: 'Soporte SAP ERP & HANA',
    pitch: 'Excel ↔ SAP sin digitación manual ni errores.',
    beneficios: [
      'Bots de carga/extracción entre Excel y SAP.',
      'Scripts SAP GUI y OData con rollback automático.',
      'Monitoreo 24/7 con alertas a responsables.',
    ],
    ideal: 'Finanzas, logística y compras que viven en Excel y necesitan trazabilidad SAP.',
  },
];

const STATS = [
  { number: '100+', label: 'Proyectos' },
  { number: '50+', label: 'Clientes' },
  { number: '99%', label: 'Éxito' },
  { number: '24/7', label: 'Soporte' },
];

const PROCESO = [
  { num: '01', title: 'Diagnóstico', desc: 'Entendemos tu operación y el ROI esperado.' },
  { num: '02', title: 'Diseño', desc: 'Arquitectura y roadmap claros, sin sorpresas.' },
  { num: '03', title: 'Entrega', desc: 'Implementación ágil con demos semanales.' },
  { num: '04', title: 'Escala', desc: 'Soporte, mejora continua y acompañamiento.' },
];

/**
 * Escapa texto plano del comercial para insertarlo de forma segura en HTML.
 */
function escapeHtml(texto) {
  return String(texto || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderMensajePersonalizado(mensaje) {
  const limpio = (mensaje || '').trim();
  if (!limpio) {
    return `
      <p style="margin:0;font-size:15px;line-height:1.7;color:#1f2937;">
        Compartimos contigo el portafolio de <strong style="color:#047857;">Digiautomatiza</strong>:
        soluciones de digitalización, automatización e inteligencia de negocio listas para generar ROI medible.
      </p>
    `;
  }
  const conSaltos = escapeHtml(limpio).replaceAll('\n', '<br>');
  return `
    <p style="margin:0;font-size:15px;line-height:1.7;color:#1f2937;">
      ${conSaltos}
    </p>
  `;
}

function renderServicio(servicio) {
  const beneficios = servicio.beneficios
    .map(
      (b) =>
        `<li style="margin:0 0 6px 0;font-size:13px;line-height:1.5;color:#374151;">${escapeHtml(b)}</li>`
    )
    .join('');

  return `
    <tr>
      <td style="padding:0 0 16px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;">
          <tr>
            <td style="padding:18px 20px;">
              <p style="margin:0 0 6px 0;font-size:17px;font-weight:700;color:#047857;">
                ${servicio.icono} ${escapeHtml(servicio.titulo)}
              </p>
              <p style="margin:0 0 12px 0;font-size:14px;line-height:1.55;color:#1f2937;font-weight:600;">
                ${escapeHtml(servicio.pitch)}
              </p>
              <ul style="margin:0 0 12px 18px;padding:0;">
                ${beneficios}
              </ul>
              <p style="margin:0;font-size:12px;line-height:1.5;color:#6b7280;">
                <strong style="color:#059669;">Ideal para:</strong> ${escapeHtml(servicio.ideal)}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

function renderStats() {
  const celdas = STATS.map(
    (s) => `
      <td width="25%" align="center" style="padding:8px 4px;vertical-align:top;">
        <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;padding:12px 6px;">
          <p style="margin:0;font-size:20px;font-weight:800;color:#047857;line-height:1.2;">${escapeHtml(s.number)}</p>
          <p style="margin:4px 0 0 0;font-size:11px;color:#065f46;text-transform:uppercase;letter-spacing:0.4px;">${escapeHtml(s.label)}</p>
        </div>
      </td>
    `
  ).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${celdas}</tr></table>`;
}

function renderProceso() {
  return PROCESO.map(
    (p) => `
      <tr>
        <td style="padding:8px 0;border-bottom:1px solid #e5e7eb;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td width="48" valign="top" style="padding-right:12px;">
                <div style="width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg,#059669,#84cc16);color:#fff;font-weight:800;font-size:13px;text-align:center;line-height:40px;">
                  ${escapeHtml(p.num)}
                </div>
              </td>
              <td valign="top">
                <p style="margin:0 0 2px 0;font-size:14px;font-weight:700;color:#111827;">${escapeHtml(p.title)}</p>
                <p style="margin:0;font-size:13px;color:#6b7280;line-height:1.45;">${escapeHtml(p.desc)}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `
  ).join('');
}

/**
 * Construye el brochure HTML completo listo para enviar.
 * @param {string} [mensajePersonalizado] Nota del comercial (texto plano).
 * @returns {string} HTML email-safe
 */
export function getBrochureComercialHtml(mensajePersonalizado = '') {
  const year = new Date().getFullYear();
  const serviciosHtml = SERVICIOS.map((s) => renderServicio(s)).join('');

  return `<!-- DIGIAUTO-BROCHURE-V1 -->
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>Digiautomatiza — Brochure Comercial</title>
</head>
<body style="margin:0;padding:0;background-color:#f0fdf4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0fdf4;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 28px rgba(5,150,105,0.12);">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#059669 0%,#047857 55%,#065f46 100%);padding:36px 28px;text-align:center;">
              <img src="${LOGO_URL}" alt="Digiautomatiza" width="88" height="88" style="height:72px;width:auto;border-radius:12px;margin-bottom:14px;box-shadow:0 8px 24px rgba(0,0,0,0.22);" />
              <h1 style="margin:0 0 6px 0;font-size:28px;line-height:1.2;font-weight:800;color:#ffffff;letter-spacing:-0.4px;">
                Digiautomatiza
              </h1>
              <p style="margin:0 0 14px 0;font-size:12px;color:#d1fae5;letter-spacing:1px;text-transform:uppercase;font-weight:600;">
                Innovación Digital · Automatización · Inteligencia de Negocio
              </p>
              <p style="margin:0;font-size:15px;line-height:1.55;color:#ecfdf5;max-width:480px;margin-left:auto;margin-right:auto;">
                Portafolio comercial 2025 — soluciones listas para vender valor medible a tu cliente.
              </p>
            </td>
          </tr>

          <!-- Mensaje personalizado -->
          <tr>
            <td style="padding:28px 28px 8px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-left:4px solid #10b981;border-radius:10px;">
                <tr>
                  <td style="padding:20px 22px;">
                    <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;color:#047857;letter-spacing:0.6px;text-transform:uppercase;">
                      Mensaje de nuestro equipo comercial
                    </p>
                    ${renderMensajePersonalizado(mensajePersonalizado)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Stats -->
          <tr>
            <td style="padding:20px 28px 8px 28px;">
              ${renderStats()}
            </td>
          </tr>

          <!-- Servicios -->
          <tr>
            <td style="padding:20px 28px 8px 28px;">
              <h2 style="margin:0 0 6px 0;font-size:20px;font-weight:800;color:#047857;">
                Portafolio de servicios
              </h2>
              <p style="margin:0 0 16px 0;font-size:14px;line-height:1.55;color:#6b7280;">
                Seis líneas de producto diseñadas para cerrar oportunidades en digitalización, automatización e IA.
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${serviciosHtml}
              </table>
            </td>
          </tr>

          <!-- Proceso -->
          <tr>
            <td style="padding:8px 28px 8px 28px;">
              <h2 style="margin:0 0 12px 0;font-size:18px;font-weight:800;color:#047857;">
                Cómo trabajamos contigo
              </h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:4px 16px;">
                ${renderProceso()}
              </table>
            </td>
          </tr>

          <!-- Diferenciadores -->
          <tr>
            <td style="padding:20px 28px 8px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#111827;border-radius:12px;">
                <tr>
                  <td style="padding:22px 24px;">
                    <p style="margin:0 0 10px 0;font-size:11px;font-weight:700;color:#6ee7b7;letter-spacing:0.7px;text-transform:uppercase;">
                      Por qué Digiautomatiza
                    </p>
                    <p style="margin:0 0 8px 0;font-size:14px;line-height:1.55;color:#f3f4f6;">
                      ✓ Equipo full-stack senior con experiencia en SAP, Power Platform, n8n e IA.
                    </p>
                    <p style="margin:0 0 8px 0;font-size:14px;line-height:1.55;color:#f3f4f6;">
                      ✓ Entregas con ROI visible: menos horas operativas, menos errores, más conversión.
                    </p>
                    <p style="margin:0;font-size:14px;line-height:1.55;color:#f3f4f6;">
                      ✓ Acompañamiento de punta a punta: diagnóstico → go-live → soporte continuo.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:24px 28px 12px 28px;text-align:center;">
              <p style="margin:0 0 14px 0;font-size:15px;line-height:1.5;color:#374151;">
                ¿Listo para cotizar o agendar una sesión de diagnóstico?
              </p>
              <a href="${SITE_URL}/#contacto" target="_blank" rel="noopener noreferrer"
                style="display:inline-block;padding:14px 28px;background:linear-gradient(135deg,#059669,#84cc16);color:#ffffff;text-decoration:none;border-radius:10px;font-size:15px;font-weight:700;box-shadow:0 6px 16px rgba(5,150,105,0.35);">
                Solicitar consultoría gratuita
              </a>
              <p style="margin:14px 0 0 0;font-size:12px;color:#9ca3af;">
                También puedes responder este correo o escribirnos por WhatsApp.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:linear-gradient(135deg,#ecfdf5,#d1fae5);padding:26px 28px;text-align:center;border-top:1px solid #a7f3d0;">
              <p style="margin:0 0 8px 0;font-size:15px;font-weight:800;color:#047857;">Digiautomatiza</p>
              <p style="margin:0 0 4px 0;font-size:13px;color:#059669;">
                📧 <a href="mailto:${CONTACT_EMAIL}" style="color:#059669;text-decoration:none;">${CONTACT_EMAIL}</a>
              </p>
              <p style="margin:0 0 4px 0;font-size:13px;color:#059669;">
                📱 <a href="tel:${CONTACT_PHONE_TEL}" style="color:#059669;text-decoration:none;">${CONTACT_PHONE}</a>
              </p>
              <p style="margin:0 0 12px 0;font-size:12px;color:#6b7280;">
                🌐 <a href="${SITE_URL}" style="color:#6b7280;text-decoration:none;">www.digiautomatiza.co</a>
                &nbsp;·&nbsp;
                <a href="${LINKEDIN_URL}" style="color:#6b7280;text-decoration:none;">LinkedIn</a>
                &nbsp;·&nbsp;
                <a href="${FACEBOOK_URL}" style="color:#6b7280;text-decoration:none;">Facebook</a>
              </p>
              <p style="margin:0;font-size:11px;color:#9ca3af;line-height:1.5;">
                Digitalización · Automatización · Inteligencia de Negocio<br />
                © ${year} Digiautomatiza. Todos los derechos reservados.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export const BROCHURE_ASUNTO_DEFAULT =
  'Digiautomatiza | Portafolio de transformación digital para tu empresa';
