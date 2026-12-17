import { DATA, PHASES, phaseForCode, phaseMeta } from '../data/edtData';
import { getTechnicalDictionaryEntry, GENERAL_STANDARDS } from '../data/pdfDictionaryData';

/**
 * Genera un archivo HTML imprimible completo e independiente con los 366 elementos del Diccionario WBS
 * en el formato oficial de ingeniería, listo para guardar como PDF desde cualquier navegador.
 */
export function generateFullDictionaryHtml(): string {
  const allCodes = Object.keys(DATA);

  // Agrupar por sistema
  const phases = [
    { key: 'F0', label: '0.0 GESTIÓN', desc: 'Gestión integral, planeación, control y cierre' },
    { key: 'F1', label: '1.0 PRELIMINARES', desc: 'Demolición, movimiento de tierras, recalces y habilitación' },
    { key: 'F2', label: '2.0 SUB-ESTRUCTURA', desc: 'Pilas, dados, instalaciones técnicas, vigas de amarre y contrapiso' },
    { key: 'F3', label: '3.0 SUPER-ESTRUCTURA', desc: 'Arranques, muros de carga DMO, losas de entrepiso, escaleras y cubierta' },
  ];

  const nowStr = new Date().toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const cardsHtml = allCodes.map((code) => {
    const entry = getTechnicalDictionaryEntry(code);
    const pKey = phaseForCode(code);
    const meta = phaseMeta[pKey] || phaseMeta.F0;

    const opsList = (entry.operations || [])
      .map((op, idx) => `<tr><td style="width:24px; text-align:center; font-weight:bold; color:#2563eb; padding:3px 6px; border:1px solid #e2e8f0;">${idx + 1}</td><td style="padding:3px 6px; border:1px solid #e2e8f0; color:#1e293b;">${op}</td></tr>`)
      .join('');

    const matList = (entry.materials || [])
      .map((m) => `<span style="display:inline-block; background:#f1f5f9; color:#334155; border:1px solid #cbd5e1; padding:2px 6px; border-radius:3px; margin:2px; font-size:10px;">${m}</span>`)
      .join(' ');

    const evList = (entry.evidence || [])
      .map((e) => `<li style="margin-bottom:2px;">${e}</li>`)
      .join('');

    const exclList = (entry.exclusions || [])
      .map((ex) => `<li style="margin-bottom:2px; color:#991b1b;">${ex}</li>`)
      .join('');

    return `
      <article class="ficha-card" style="page-break-inside:avoid; break-inside:avoid; border:1.5px solid #0f172a; margin-bottom:20px; background:#ffffff; font-size:11px; line-height:1.4;">
        <!-- Cabecera Institucional Ficha -->
        <table style="width:100%; border-collapse:collapse; background:#f8fafc; border-bottom:1.5px solid #0f172a;">
          <tr>
            <td style="padding:6px 10px; border-right:1px solid #cbd5e1; width:25%;">
              <div style="font-size:9px; font-weight:bold; color:#64748b; text-transform:uppercase;">PROYECTO</div>
              <div style="font-size:11px; font-weight:bold; color:#0f172a;">SONORA MONTANA – ETAPA 1</div>
              <div style="font-size:9px; color:#1d4ed8; font-weight:600;">Muros de Carga Portante / DMO</div>
            </td>
            <td style="padding:6px 10px; border-right:1px solid #cbd5e1; text-align:center;">
              <div style="font-size:9px; font-weight:bold; color:#64748b; text-transform:uppercase;">FORMATO OFICIAL DE DICCIONARIO WBS</div>
              <div style="font-size:13px; font-weight:900; color:#0f172a; margin:1px 0;">${entry.name}</div>
              <div style="font-size:9px; color:#2563eb; font-weight:bold;">Nivel EDT: ${entry.level || 'Paquete de Trabajo'}</div>
            </td>
            <td style="padding:6px 10px; text-align:right; width:22%;">
              <div style="font-size:9px; font-weight:bold; color:#64748b;">CÓDIGO EDT / WBS</div>
              <div style="font-size:14px; font-family:monospace; font-weight:900; color:#0f172a; background:#e2e8f0; display:inline-block; padding:2px 8px; border-radius:3px; margin:2px 0;">${entry.code}</div>
              <div style="font-size:9px; color:#64748b;">Doc: FT-EDT-SM-01</div>
            </td>
          </tr>
        </table>

        <!-- Fila de Metadatos de Ingeniería Estructural -->
        <table style="width:100%; border-collapse:collapse; background:#f1f5f9; border-bottom:1px solid #cbd5e1; font-size:9px;">
          <tr>
            <td style="padding:4px 10px; border-right:1px solid #cbd5e1;">
              <strong style="color:#334155;">Sistema Estructural:</strong>
              <span style="color:#0f172a; font-weight:600;">Sistema de muros de carga portante en el que las cargas verticales y horizontales son transmitidas o soportadas por el mismo (NSR-10 A.3.2 / Muros de concreto reforzado DMO)</span>
            </td>
            <td style="padding:4px 10px; width:26%; text-align:right; white-space:nowrap;">
              <strong style="color:#475569;">Fase EDT:</strong> <span style="background:${meta.color}; color:#ffffff; padding:1px 5px; border-radius:3px; font-weight:bold; font-size:8.5px;">${meta.label}</span>
            </td>
          </tr>
        </table>

        <!-- Bloque 1: Definición y Alcance -->
        <table style="width:100%; border-collapse:collapse;">
          <tr>
            <td style="padding:6px 10px; border-bottom:1px solid #e2e8f0; width:50%; vertical-align:top; border-right:1px solid #e2e8f0;">
              <div style="font-size:9px; font-weight:bold; color:#2563eb; text-transform:uppercase; margin-bottom:2px;">1. DEFINICIÓN TÉCNICA</div>
              <p style="margin:0; color:#1e293b; text-align:justify;">${entry.definition || 'Conforme a especificaciones de diseño estructural.'}</p>
            </td>
            <td style="padding:6px 10px; border-bottom:1px solid #e2e8f0; width:50%; vertical-align:top;">
              <div style="font-size:9px; font-weight:bold; color:#2563eb; text-transform:uppercase; margin-bottom:2px;">2. ALCANCE INCLUIDO</div>
              <p style="margin:0; color:#1e293b; text-align:justify;">${entry.scope || 'Ejecución y control integral del componente.'}</p>
            </td>
          </tr>
        </table>

        <!-- Bloque 2: Matriz de Responsabilidades Funcionales -->
        <div style="padding:6px 10px; background:#f8fafc; border-bottom:1px solid #e2e8f0;">
          <div style="font-size:9px; font-weight:bold; color:#0f172a; text-transform:uppercase; margin-bottom:4px;">3. MATRIZ DE RESPONSABILIDADES FUNCIONALES (Art. 18 / Pág. 1)</div>
          <table style="width:100%; border-collapse:collapse; font-size:10.5px;">
            <tr>
              <td style="width:33.3%; padding:3px 6px; border:1px solid #cbd5e1; background:#ffffff;">
                <strong style="color:#0369a1; font-size:9.5px; display:block; text-transform:uppercase;">Recepción:</strong>
                ${entry.responsibles?.reception || 'Almacenista / Residente de obra'}
              </td>
              <td style="width:33.3%; padding:3px 6px; border:1px solid #cbd5e1; background:#ffffff;">
                <strong style="color:#047857; font-size:9.5px; display:block; text-transform:uppercase;">Inspección / Calidad:</strong>
                ${entry.responsibles?.inspection || 'Residente de obra / Profesional estructural'}
              </td>
              <td style="width:33.3%; padding:3px 6px; border:1px solid #cbd5e1; background:#ffffff;">
                <strong style="color:#b45309; font-size:9.5px; display:block; text-transform:uppercase;">Ejecución:</strong>
                ${entry.responsibles?.execution || 'Cuadrilla operativa autorizada'}
              </td>
            </tr>
          </table>
        </div>

        <!-- Bloque 3: Operaciones y Recursos -->
        <table style="width:100%; border-collapse:collapse;">
          <tr>
            <td style="padding:6px 10px; border-bottom:1px solid #e2e8f0; width:58%; vertical-align:top; border-right:1px solid #e2e8f0;">
              <div style="font-size:9px; font-weight:bold; color:#2563eb; text-transform:uppercase; margin-bottom:4px;">4. SECUENCIA OPERATIVA CONSTRUCTIVA PASO A PASO</div>
              <table style="width:100%; border-collapse:collapse; font-size:10px;">
                <tbody>
                  ${opsList || '<tr><td style="padding:4px; color:#64748b;">Operaciones descritas en especificaciones del proyecto.</td></tr>'}
                </tbody>
              </table>
            </td>
            <td style="padding:6px 10px; border-bottom:1px solid #e2e8f0; width:42%; vertical-align:top;">
              <div style="font-size:9px; font-weight:bold; color:#b45309; text-transform:uppercase; margin-bottom:4px;">5. MATERIALES Y RECURSOS (Art. 19)</div>
              <div style="margin-bottom:8px;">${matList || '<span style="color:#64748b;">Materiales estructurales certificados.</span>'}</div>

              <div style="font-size:9px; font-weight:bold; color:#047857; text-transform:uppercase; margin-bottom:2px;">6. CRITERIO DE TERMINACIÓN (Art. 21)</div>
              <p style="margin:0 0 6px 0; font-size:10px; color:#064e3b; background:#ecfdf5; border:1px solid #a7f3d0; padding:4px 6px; border-radius:3px;">
                <strong>Ejecutar ≠ terminar:</strong> ${entry.terminationCriterion || 'Ejecutado, verificado técnicamente y formalmente liberado.'}
              </p>

              <div style="font-size:9px; font-weight:bold; color:#0f172a; text-transform:uppercase; margin-bottom:2px;">7. CONTROL ASOCIADO</div>
              <p style="margin:0; font-size:10px; color:#334155;">${entry.associatedControl || 'Inspección de calidad, control topográfico y ensayos reglamentarios.'}</p>
            </td>
          </tr>
        </table>

        <!-- Bloque 4: Evidencias, Exclusiones y Trazabilidad -->
        <table style="width:100%; border-collapse:collapse; background:#f8fafc;">
          <tr>
            <td style="padding:6px 10px; width:45%; vertical-align:top; border-right:1px solid #e2e8f0;">
              <div style="font-size:9px; font-weight:bold; color:#0f172a; text-transform:uppercase; margin-bottom:2px;">8. EVIDENCIAS DOCUMENTALES</div>
              <ul style="margin:0; padding-left:14px; font-size:9.5px; color:#334155;">
                ${evList || '<li>Protocolo de inspección y registro fotográfico</li>'}
              </ul>
            </td>
            <td style="padding:6px 10px; width:35%; vertical-align:top; border-right:1px solid #e2e8f0;">
              <div style="font-size:9px; font-weight:bold; color:#991b1b; text-transform:uppercase; margin-bottom:2px;">9. EXCLUSIONES (Art. 22)</div>
              <ul style="margin:0; padding-left:14px; font-size:9.5px;">
                ${exclList || '<li style="color:#64748b;">No incluye acabados, mampostería ni elementos no estructurales.</li>'}
              </ul>
            </td>
            <td style="padding:6px 10px; width:20%; vertical-align:top; text-align:center;">
              <div style="font-size:9px; font-weight:bold; color:#475569; text-transform:uppercase; margin-bottom:4px;">10. FIRMA DE LIBERACIÓN</div>
              <div style="height:36px; border-bottom:1px dashed #64748b; margin-bottom:2px;"></div>
              <div style="font-size:8px; color:#64748b; text-transform:uppercase;">Residente / Interventoría</div>
            </td>
          </tr>
        </table>
        <!-- Trazabilidad Art. 20 -->
        <div style="padding:4px 10px; background:#f8fafc; font-family:monospace; font-size:8.5px; color:#334155; border-top:1px solid #e2e8f0;">
          <strong>Trazabilidad (Art. 20):</strong> EDT(${entry.code}) → Sistema(Muros de Carga Portante / NSR-10) → Nivel → Elemento(${entry.name}) → Plano → Geometría → Material → Proceso → Actividad → Responsable → Inspección → Ejecución → Evidencia → Estado.
        </div>
      </article>
    `;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>DICCIONARIO DE LA EDT / WBS - PROYECTO SONORA MONTANA – ETAPA 1</title>
  <style>
    @page {
      size: letter portrait;
      margin: 12mm 10mm 12mm 10mm;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      margin: 0;
      padding: 20px;
      color: #0f172a;
      background: #f1f5f9;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .container {
      max-width: 960px;
      margin: 0 auto;
      background: #ffffff;
      padding: 24px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
    }
    @media print {
      body {
        background: #ffffff;
        padding: 0;
      }
      .container {
        padding: 0;
        box-shadow: none;
        max-width: 100%;
      }
      .no-print {
        display: none !important;
      }
      .page-break {
        page-break-before: always;
        break-before: page;
      }
    }
    .btn-action {
      background: #2563eb;
      color: #ffffff;
      border: none;
      padding: 10px 18px;
      font-size: 14px;
      font-weight: bold;
      border-radius: 6px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .btn-action:hover {
      background: #1d4ed8;
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Barra de acciones en pantalla (oculta al imprimir) -->
    <div class="no-print" style="margin-bottom:24px; padding:16px; background:#0f172a; color:#ffffff; border-radius:8px; display:flex; align-items:center; justify-content:between; flex-wrap:wrap; gap:12px;">
      <div>
        <h1 style="font-size:16px; margin:0 0 4px 0; font-weight:bold;">Dossier Completo de Diccionario EDT / WBS (${allCodes.length} Componentes)</h1>
        <p style="font-size:12px; margin:0; color:#94a3b8;">Proyecto Sonora Montana – Etapa 1 · Sistema Estructural Muros Portantes DMO</p>
      </div>
      <div style="display:flex; gap:10px;">
        <button class="btn-action" onclick="window.print()">
          🖨️ Imprimir / Guardar como PDF
        </button>
        <button class="btn-action" style="background:#475569;" onclick="window.close()">
          ✕ Cerrar
        </button>
      </div>
    </div>

    <!-- Portada Oficial del Documento -->
    <header style="border:2px solid #0f172a; padding:32px 24px; text-align:center; margin-bottom:30px; background:#f8fafc;">
      <div style="font-size:11px; font-weight:bold; letter-spacing:2px; color:#475569; text-transform:uppercase; margin-bottom:8px;">REPÚBLICA DE COLOMBIA · CONSTRUCCIÓN SISMO RESISTENTE (NSR-10)</div>
      <h1 style="font-size:26px; font-weight:900; color:#0f172a; margin:0 0 8px 0; text-transform:uppercase; letter-spacing:-0.5px;">DICCIONARIO DE LA EDT / WBS</h1>
      <h2 style="font-size:18px; font-weight:bold; color:#2563eb; margin:0 0 8px 0;">PROYECTO SONORA MONTANA – ETAPA 1</h2>
      <p style="font-size:13px; color:#334155; margin:0 0 16px 0; font-weight:500;">
        Sistema estructural mediante muros portantes de concreto reforzado / DMO (Disipación Moderada de Energía)
      </p>
      <div style="border-top:1px solid #cbd5e1; border-bottom:1px solid #cbd5e1; padding:8px 0; font-size:11px; color:#64748b; display:flex; justify-content:space-around;">
        <span><strong>Documento:</strong> DOC-EDT-SM-01</span>
        <span><strong>Versión:</strong> 1.0 Oficial</span>
        <span><strong>Fecha de Emisión:</strong> ${nowStr}</span>
        <span><strong>Paquetes de Trabajo:</strong> ${allCodes.length} Fichas</span>
      </div>
    </header>

    <!-- Propósito del Diccionario (Pág. 1) -->
    <section style="border:1px solid #cbd5e1; padding:16px; margin-bottom:24px; background:#ffffff; font-size:11px; line-height:1.5;">
      <h3 style="font-size:13px; font-weight:bold; color:#0f172a; margin:0 0 8px 0; text-transform:uppercase; border-bottom:1px solid #e2e8f0; padding-bottom:4px;">
        1. PROPÓSITO DEL DICCIONARIO DE LA EDT
      </h3>
      <p style="margin:0 0 8px 0; color:#334155; text-align:justify;">
        El presente Diccionario de la EDT establece la definición técnica, alcance, límites, responsables, materiales, operaciones, controles, criterios de terminación y evidencias correspondientes a cada componente de la Estructura de Descomposición del Trabajo del proyecto.
      </p>
      <p style="margin:0 0 8px 0; color:#334155; text-align:justify;">
        El diccionario constituye el documento complementario de la EDT y tiene como finalidad evitar interpretaciones diferentes de cada código, establecer claramente qué actividades pertenecen a cada componente y definir las condiciones bajo las cuales una actividad puede considerarse ejecutada y terminada.
      </p>
      <div style="background:#f1f5f9; padding:8px 12px; border-left:3px solid #2563eb; margin:8px 0; font-weight:600; color:#0f172a;">
        Estructura general: Proyecto → Sistema → Componente → Proceso → Actividad → Subactividad → Operación.
      </div>
      <div style="margin-top:10px;">
        <strong style="color:#0f172a;">Los responsables se identifican mediante tres funciones:</strong>
        <ul style="margin:4px 0 0 0; padding-left:18px; color:#475569;">
          <li><strong>Responsable de recepción:</strong> persona o rol encargado de recibir, revisar inicialmente y dejar constancia de la llegada de materiales, equipos o elementos necesarios para la actividad.</li>
          <li><strong>Responsable de inspección:</strong> persona o rol encargado de verificar que los trabajos, materiales y condiciones de ejecución cumplan con planos, especificaciones, procedimientos y criterios de calidad.</li>
          <li><strong>Responsable de ejecución:</strong> persona o equipo encargado de realizar físicamente las operaciones constructivas.</li>
        </ul>
      </div>
    </section>

    <!-- Marco Normativo Transversal (Artículos 18 al 23) -->
    <section style="border:1px solid #cbd5e1; padding:16px; margin-bottom:24px; background:#f8fafc; font-size:10.5px; line-height:1.45;">
      <h3 style="font-size:12px; font-weight:bold; color:#0f172a; margin:0 0 8px 0; text-transform:uppercase; border-bottom:1px solid #e2e8f0; padding-bottom:4px;">
        CRITERIOS GENERALES Y TRANSVERSALES DE GESTIÓN (Artículos 18 al 23)
      </h3>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div style="border:1px solid #e2e8f0; background:#ffffff; padding:10px; border-radius:4px;">
          <strong style="color:#2563eb; display:block; margin-bottom:2px;">Art. 18: Criterio General de Responsabilidades</strong>
          <span style="color:#475569;">Separación estricta entre recepción (almacén), inspección técnica (residencia/calidad) y ejecución física (oficiales/cuadrillas).</span>
        </div>
        <div style="border:1px solid #e2e8f0; background:#ffffff; padding:10px; border-radius:4px;">
          <strong style="color:#2563eb; display:block; margin-bottom:2px;">Art. 19: Criterio General de Materiales</strong>
          <span style="color:#475569;">Insumos en términos cualitativos. Las cubicaciones y especificaciones comerciales provienen de la integración con planos y APU.</span>
        </div>
        <div style="border:1px solid #e2e8f0; background:#ffffff; padding:10px; border-radius:4px;">
          <strong style="color:#2563eb; display:block; margin-bottom:2px;">Art. 20: Criterio de Trazabilidad</strong>
          <span style="color:#475569;">Cadena: Código EDT → Sistema → Nivel → Elemento → Plano → Geometría → Material → Proceso → Actividad → Responsable → Inspección → Ejecución → Cantidad → Evidencia → Estado.</span>
        </div>
        <div style="border:1px solid #e2e8f0; background:#ffffff; padding:10px; border-radius:4px;">
          <strong style="color:#047857; display:block; margin-bottom:2px;">Art. 21: Criterio de Terminación (Ejecutar ≠ terminar)</strong>
          <span style="color:#475569;">Una partida solo concluye cuando se cumplen las 8 condiciones: operaciones, materiales, verificación, inspección, corrección de desviaciones, evidencias, aceptación y liberación formal.</span>
        </div>
        <div style="border:1px solid #e2e8f0; background:#ffffff; padding:10px; border-radius:4px;">
          <strong style="color:#dc2626; display:block; margin-bottom:2px;">Art. 22: Límites del Diccionario</strong>
          <span style="color:#475569;">Excluye arquitectura, acabados, mampostería, muros divisorios, columnas ni pórticos independientes.</span>
        </div>
        <div style="border:1px solid #e2e8f0; background:#ffffff; padding:10px; border-radius:4px;">
          <strong style="color:#475569; display:block; margin-bottom:2px;">Art. 23: Función en el Modelo de Gestión</strong>
          <span style="color:#475569;">Base semántica para la programación (CPM/PERT/LOB), presupuestos (APU/ACU), Curva S y control de avance físico.</span>
        </div>
      </div>
    </section>

    <div class="page-break"></div>

    <!-- Fichas Técnicas de Todos los Elementos (366 Nodos) -->
    <main>
      <div style="font-size:14px; font-weight:900; color:#0f172a; text-transform:uppercase; margin-bottom:16px; border-bottom:2px solid #0f172a; padding-bottom:6px;">
        FICHAS TÉCNICAS OFICIALES POR PAQUETE DE TRABAJO (WBS DICTIONARY)
      </div>
      ${cardsHtml}
    </main>

    <!-- Pie del Documento -->
    <footer style="margin-top:30px; border-top:1.5px solid #0f172a; padding-top:12px; font-size:10px; color:#64748b; text-align:center;">
      PROYECTO SONORA MONTANA – ETAPA 1 · DICCIONARIO DE LA EDT / WBS OFICIAL · GENERADO POR EL SISTEMA EDT INTERACTIVO
    </footer>
  </div>
</body>
</html>`;
}

/**
 * Dispara la descarga directa de un archivo HTML autónomo imprimible con todo el diccionario
 */
export function downloadFullDictionaryHtml(): void {
  const html = generateFullDictionaryHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Diccionario_Completo_EDT_Sonora_Montana.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
