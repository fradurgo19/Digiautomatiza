/**
 * Genera PDFs comerciales Digiautomatiza (brochure completo + 1 por servicio).
 * Uso: node scripts/generate-brochures-pdf.mjs
 */
import { jsPDF } from 'jspdf';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'public', 'brochures');

const BRAND = {
  emerald700: [4, 120, 87],
  emerald600: [5, 150, 105],
  emerald500: [16, 185, 129],
  lime: [132, 204, 22],
  ink: [17, 24, 39],
  muted: [107, 114, 128],
  white: [255, 255, 255],
  soft: [236, 253, 245],
  line: [229, 231, 235],
  dark: [17, 24, 39],
};

const CONTACT = {
  email: 'digiautomatiza1@gmail.com',
  phone: '+57 313 368 3567',
  web: 'www.digiautomatiza.co',
  site: 'https://www.digiautomatiza.co',
};

const SERVICIOS = [
  {
    slug: 'paginas-web',
    titulo: 'Paginas Web',
    pitch: 'Presencia digital premium que convierte visitas en clientes.',
    beneficios: [
      'Arquitectura escalable y segura lista para crecer.',
      'SEO y Core Web Vitals optimizados desde el dia uno.',
      'Integraciones con CRM, pagos, chatbots y analitica.',
    ],
    ideal: 'Empresas que necesitan catalogo vivo, portal o sitio corporativo de alto impacto.',
  },
  {
    slug: 'aplicaciones-web',
    titulo: 'Aplicaciones Web',
    pitch: 'Digitalizamos procesos criticos en semanas, no en meses.',
    beneficios: [
      'Power Apps, React, Node.js, TypeScript y Java.',
      'Hasta 60% menos tiempo operativo con UX clara.',
      'Integracion con ERP, Power Platform, SAP y BD corporativas.',
    ],
    ideal: 'Equipos que quieren tableros, flujos internos o portales a medida.',
  },
  {
    slug: 'chatbot-ia',
    titulo: 'Chatbot con IA',
    pitch: 'Asesores inteligentes que responden, califican y venden 24/7.',
    beneficios: [
      'Modelos hibridos GPT / Llama con conocimiento de tu negocio.',
      'Tono de marca controlado y respuestas coherentes.',
      'WhatsApp, web, redes y contact centers en un solo flujo.',
    ],
    ideal: 'Empresas que buscan leads calificados sin subir la nomina de soporte.',
  },
  {
    slug: 'automatizacion',
    titulo: 'Automatizacion',
    pitch: 'Que la informacion fluya sola entre tus sistemas.',
    beneficios: [
      'n8n, Power Automate, Zapier y APIs propietarias.',
      'Monitoreo en tiempo real de cuellos de botella.',
      'Gobernanza, logs y auditorias corporativas.',
    ],
    ideal: 'Logistica, finanzas, RRHH y marketing con tareas repetitivas.',
  },
  {
    slug: 'analisis-datos',
    titulo: 'Analisis de Datos',
    pitch: 'De datos dispersos a decisiones rentables.',
    beneficios: [
      'Dashboards ejecutivos en Power BI o Looker.',
      'Alertas predictivas y escenarios simulados.',
      'Conectores a ERP, CRM, warehouses y nube.',
    ],
    ideal: 'Direcciones comerciales, financieras y de operaciones orientadas a KPI.',
  },
  {
    slug: 'sap-hana',
    titulo: 'Soporte SAP ERP & HANA',
    pitch: 'Excel y SAP sin digitacion manual ni errores.',
    beneficios: [
      'Bots de carga/extraccion entre Excel y SAP.',
      'Scripts SAP GUI y OData con rollback automatico.',
      'Monitoreo 24/7 con alertas a responsables.',
    ],
    ideal: 'Finanzas, logistica y compras que viven en Excel y necesitan trazabilidad SAP.',
  },
];

const STATS = [
  { number: '100+', label: 'Proyectos' },
  { number: '50+', label: 'Clientes' },
  { number: '99%', label: 'Exito' },
  { number: '24/7', label: 'Soporte' },
];

const PROCESO = [
  { num: '01', title: 'Diagnostico', desc: 'Entendemos tu operacion y el ROI esperado.' },
  { num: '02', title: 'Diseno', desc: 'Arquitectura y roadmap claros, sin sorpresas.' },
  { num: '03', title: 'Entrega', desc: 'Implementacion agil con demos semanales.' },
  { num: '04', title: 'Escala', desc: 'Soporte, mejora continua y acompanamiento.' },
];

function ensureOutDir() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

function setFill(doc, rgb) {
  doc.setFillColor(...rgb);
}

function setText(doc, rgb) {
  doc.setTextColor(...rgb);
}

function setDraw(doc, rgb) {
  doc.setDrawColor(...rgb);
}

function drawHeaderBand(doc, subtitle) {
  const pageW = doc.internal.pageSize.getWidth();
  setFill(doc, BRAND.emerald600);
  doc.rect(0, 0, pageW, 42, 'F');
  setFill(doc, BRAND.emerald700);
  doc.rect(0, 38, pageW, 4, 'F');

  setText(doc, BRAND.white);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('Digiautomatiza', 14, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Innovacion Digital  ·  Automatizacion  ·  Inteligencia de Negocio', 14, 26);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(subtitle, 14, 35);
}

function drawFooter(doc) {
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  setFill(doc, BRAND.soft);
  doc.rect(0, pageH - 22, pageW, 22, 'F');
  setText(doc, BRAND.emerald700);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`${CONTACT.email}  |  ${CONTACT.phone}  |  ${CONTACT.web}`, pageW / 2, pageH - 12, {
    align: 'center',
  });
  setText(doc, BRAND.muted);
  doc.setFontSize(7);
  doc.text('Digitalizacion · Automatizacion · Inteligencia de Negocio', pageW / 2, pageH - 6, {
    align: 'center',
  });
}

function ensureSpace(doc, y, needed) {
  const pageH = doc.internal.pageSize.getHeight();
  if (y + needed > pageH - 28) {
    doc.addPage();
    drawHeaderBand(doc, 'Portafolio comercial');
    drawFooter(doc);
    return 52;
  }
  return y;
}

function drawWrapped(doc, text, x, y, maxWidth, lineHeight = 5) {
  const lines = doc.splitTextToSize(text, maxWidth);
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

function drawStats(doc, y) {
  const pageW = doc.internal.pageSize.getWidth();
  const gap = 4;
  const boxW = (pageW - 28 - gap * 3) / 4;
  STATS.forEach((stat, i) => {
    const x = 14 + i * (boxW + gap);
    setFill(doc, BRAND.soft);
    setDraw(doc, BRAND.emerald500);
    doc.roundedRect(x, y, boxW, 18, 2, 2, 'FD');
    setText(doc, BRAND.emerald700);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(stat.number, x + boxW / 2, y + 8, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(stat.label.toUpperCase(), x + boxW / 2, y + 14, { align: 'center' });
  });
  return y + 24;
}

function drawServiceCard(doc, servicio, y, full = false) {
  const pageW = doc.internal.pageSize.getWidth();
  const contentW = pageW - 28;
  const beneficiosHeight = servicio.beneficios.length * 5 + 8;
  const cardH = full ? 52 + beneficiosHeight : 28 + beneficiosHeight;

  y = ensureSpace(doc, y, cardH + 4);

  setFill(doc, [249, 250, 251]);
  setDraw(doc, BRAND.line);
  doc.roundedRect(14, y, contentW, cardH, 2, 2, 'FD');

  setFill(doc, BRAND.emerald600);
  doc.rect(14, y, 2.5, cardH, 'F');

  let cursor = y + 7;
  setText(doc, BRAND.emerald700);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(servicio.titulo, 20, cursor);

  cursor += 6;
  setText(doc, BRAND.ink);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  cursor = drawWrapped(doc, servicio.pitch, 20, cursor, contentW - 12, 4.5);

  cursor += 2;
  setText(doc, BRAND.ink);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  for (const b of servicio.beneficios) {
    cursor = drawWrapped(doc, `•  ${b}`, 22, cursor, contentW - 16, 4.5);
    cursor += 0.8;
  }

  if (full) {
    cursor += 2;
    setText(doc, BRAND.muted);
    doc.setFontSize(8);
    cursor = drawWrapped(doc, `Ideal para: ${servicio.ideal}`, 20, cursor, contentW - 12, 4);
  }

  return y + cardH + 4;
}

function drawProcess(doc, y) {
  const pageW = doc.internal.pageSize.getWidth();
  const gap = 4;
  const boxW = (pageW - 28 - gap * 3) / 4;
  y = ensureSpace(doc, y, 32);

  PROCESO.forEach((p, i) => {
    const x = 14 + i * (boxW + gap);
    setFill(doc, BRAND.soft);
    setDraw(doc, BRAND.emerald500);
    doc.roundedRect(x, y, boxW, 28, 2, 2, 'FD');
    setFill(doc, BRAND.emerald600);
    doc.roundedRect(x + 3, y + 3, 10, 7, 1, 1, 'F');
    setText(doc, BRAND.white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(p.num, x + 8, y + 8, { align: 'center' });
    setText(doc, BRAND.ink);
    doc.setFontSize(9);
    doc.text(p.title, x + 3, y + 16);
    setText(doc, BRAND.muted);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    const lines = doc.splitTextToSize(p.desc, boxW - 6);
    doc.text(lines.slice(0, 2), x + 3, y + 21);
  });
  return y + 34;
}

function drawWhyUs(doc, y) {
  const pageW = doc.internal.pageSize.getWidth();
  const contentW = pageW - 28;
  y = ensureSpace(doc, y, 36);
  setFill(doc, BRAND.dark);
  doc.roundedRect(14, y, contentW, 34, 2, 2, 'F');
  setText(doc, BRAND.emerald500);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('POR QUE DIGIAUTOMATIZA', 20, y + 8);
  setText(doc, BRAND.white);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('• Equipo full-stack senior: SAP, Power Platform, n8n e IA.', 20, y + 15);
  doc.text('• ROI visible: menos horas operativas, menos errores, mas conversion.', 20, y + 21);
  doc.text('• Acompanamiento punta a punta: diagnostico → go-live → soporte.', 20, y + 27);
  return y + 40;
}

function drawCta(doc, y) {
  const pageW = doc.internal.pageSize.getWidth();
  y = ensureSpace(doc, y, 24);
  setText(doc, BRAND.ink);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Listo para cotizar o agendar una sesion de diagnostico?', pageW / 2, y, { align: 'center' });

  const btnW = 78;
  const btnX = (pageW - btnW) / 2;
  setFill(doc, BRAND.emerald600);
  doc.roundedRect(btnX, y + 4, btnW, 10, 2, 2, 'F');
  setText(doc, BRAND.white);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('Consultoria gratuita', pageW / 2, y + 10.5, { align: 'center' });

  setText(doc, BRAND.muted);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(CONTACT.site, pageW / 2, y + 20, { align: 'center' });
  return y + 26;
}

function buildBrochureCompleto() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  drawHeaderBand(doc, 'Brochure comercial 2025 — Portafolio completo');
  drawFooter(doc);

  let y = 52;
  setText(doc, BRAND.ink);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  y = drawWrapped(
    doc,
    'Soluciones de digitalizacion, automatizacion e inteligencia de negocio listas para generar ROI medible. Material oficial para el equipo comercial Digiautomatiza.',
    14,
    y,
    182,
    5
  );
  y += 6;
  y = drawStats(doc, y);

  setText(doc, BRAND.emerald700);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Portafolio de servicios', 14, y);
  y += 7;

  for (const servicio of SERVICIOS) {
    y = drawServiceCard(doc, servicio, y, true);
  }

  y = ensureSpace(doc, y, 10);
  setText(doc, BRAND.emerald700);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Como trabajamos', 14, y);
  y += 6;
  y = drawProcess(doc, y);
  y = drawWhyUs(doc, y);
  drawCta(doc, y);

  return doc;
}

function buildBrochureServicio(servicio) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  drawHeaderBand(doc, `Ficha comercial — ${servicio.titulo}`);
  drawFooter(doc);

  let y = 52;
  setText(doc, BRAND.emerald700);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(servicio.titulo, 14, y);
  y += 8;

  setText(doc, BRAND.ink);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  y = drawWrapped(doc, servicio.pitch, 14, y, 182, 5.5);
  y += 6;

  y = drawServiceCard(doc, servicio, y, true);
  y += 2;

  setText(doc, BRAND.emerald700);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Argumentos de venta', 14, y);
  y += 7;

  const tips = [
    `Abre con el dolor del cliente y conecta con: "${servicio.ideal}"`,
    'Ofrece diagnostico gratuito de 30 minutos con entregable claro.',
    'Cierra con un alcance inicial de 2-4 semanas y ROI esperado.',
    'Deja CTA: agendar sesion en www.digiautomatiza.co/#contacto',
  ];
  setText(doc, BRAND.ink);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  for (const tip of tips) {
    y = ensureSpace(doc, y, 10);
    y = drawWrapped(doc, `•  ${tip}`, 16, y, 178, 5);
    y += 2;
  }

  y += 4;
  y = drawWhyUs(doc, y);
  y = drawProcess(doc, y);
  drawCta(doc, y);
  return doc;
}

function savePdf(doc, filename) {
  const target = path.join(OUT_DIR, filename);
  const buffer = Buffer.from(doc.output('arraybuffer'));
  fs.writeFileSync(target, buffer);
  const kb = (buffer.length / 1024).toFixed(1);
  console.log(`✅ ${filename} (${kb} KB)`);
  return target;
}

function main() {
  ensureOutDir();
  console.log(`Generando PDFs en: ${OUT_DIR}`);

  savePdf(buildBrochureCompleto(), 'Digiautomatiza-Brochure-Comercial-Completo.pdf');

  for (const servicio of SERVICIOS) {
    savePdf(
      buildBrochureServicio(servicio),
      `Digiautomatiza-Brochure-${servicio.slug}.pdf`
    );
  }

  console.log('Listo: 7 brochures PDF generados.');
}

main();
