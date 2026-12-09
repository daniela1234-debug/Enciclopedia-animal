import React, { useMemo, useState } from 'react';
import {
  X,
  Copy,
  Download,
  FileText,
  Image as ImageIcon,
  Code2,
  Printer,
  Check,
} from 'lucide-react';
import { AnimalSheet, ExportLayoutMode } from '../types/animal';
import {
  buildFormattedText,
  buildGoogleSitesHtml,
  exportSheetToPng,
  triggerFileDownload,
} from '../utils/exporter';

interface ExportModalProps {
  animal: AnimalSheet;
  svgElement: SVGSVGElement | null;
  onClose: () => void;
}

const LAYOUT_OPTIONS: { id: ExportLayoutMode; label: string; desc: string }[] = [
  { id: 'full', label: '1. Ficha completa', desc: 'Todas las secciones A–L en formato web adaptable.' },
  { id: 'summary', label: '2. Tarjeta resumida', desc: 'Resumen educativo y datos clave para estudiantes.' },
  { id: 'habitat', label: '3. Ficha visual de hábitat', desc: 'Enfocada en ecosistema y adaptaciones.' },
  { id: 'fun-facts', label: '4. Tarjeta de datos curiosos', desc: 'Bloque destacado con curiosidades verificadas.' },
  { id: 'conservation', label: '5. Tarjeta de conservación', desc: 'Estado UICN, amenazas y cómo ayudar.' },
];

export const ExportModal: React.FC<ExportModalProps> = ({
  animal,
  svgElement,
  onClose,
}) => {
  const [mode, setMode] = useState<ExportLayoutMode>('full');
  const [copiedType, setCopiedType] = useState<'html' | 'text' | null>(null);
  const [pngBusy, setPngBusy] = useState(false);

  const svgMarkup = useMemo(() => {
    if (!svgElement) return '';
    return new XMLSerializer().serializeToString(svgElement);
  }, [svgElement]);

  const htmlOutput = useMemo(
    () => buildGoogleSitesHtml(animal, mode, svgMarkup),
    [animal, mode, svgMarkup]
  );

  const textOutput = useMemo(
    () => buildFormattedText(animal, mode),
    [animal, mode]
  );

  const copyToClipboard = async (content: string, type: 'html' | 'text') => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = content;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    }
  };

  const handlePngDownload = async () => {
    setPngBusy(true);
    try {
      await exportSheetToPng(animal, mode, svgElement);
    } finally {
      setPngBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#173D32]/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Exportar ficha para Google Sites"
    >
      <div className="bg-[#F4EEDC] w-full max-w-5xl max-h-[92vh] rounded-3xl border border-[#173D32]/20 overflow-hidden flex flex-col">
        <div className="px-6 py-4 bg-white border-b border-[#173D32]/12 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#173D32]">
              Exportar para Google Sites — {animal.commonName}
            </h2>
            <p className="text-xs text-[#173D32]/70">
              Genera código HTML adaptable (&quot;Insertar &gt; Insertar código&quot;), PNG, PDF,
              JSON, texto con formato o la ilustración SVG.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar exportador"
            className="w-9 h-9 rounded-full bg-[#F4EEDC] flex items-center justify-center text-[#173D32] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
          {/* Left: Options & Downloads */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white p-4 rounded-2xl border border-[#173D32]/10 space-y-2">
              <div className="text-xs font-bold text-[#173D32] mb-2">
                Elige el formato visual de la ficha
              </div>
              {LAYOUT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMode(opt.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                    mode === opt.id
                      ? 'bg-[#173D32] text-white border-[#173D32]'
                      : 'bg-[#F4EEDC]/45 text-[#173D32] border-[#173D32]/10 hover:bg-[#F4EEDC]'
                  }`}
                >
                  <div className="text-sm font-semibold">{opt.label}</div>
                  <div
                    className={`text-xs ${
                      mode === opt.id ? 'text-[#F4EEDC]/80' : 'text-[#173D32]/70'
                    }`}
                  >
                    {opt.desc}
                  </div>
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="bg-white p-4 rounded-2xl border border-[#173D32]/10 space-y-2.5">
              <div className="text-xs font-bold text-[#173D32] mb-1">
                Opciones de exportación disponibles
              </div>

              <button
                type="button"
                onClick={() => copyToClipboard(htmlOutput, 'html')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#173D32] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#173D32]/90 cursor-pointer"
              >
                {copiedType === 'html' ? (
                  <>
                    <Check className="w-4 h-4" />
                    HTML copiado para Google Sites
                  </>
                ) : (
                  <>
                    <Code2 className="w-4 h-4" />
                    Copiar código HTML (Google Sites)
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => copyToClipboard(textOutput, 'text')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#398254] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#2E6B44] cursor-pointer"
              >
                {copiedType === 'text' ? (
                  <>
                    <Check className="w-4 h-4" />
                    Texto con formato copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copiar texto con formato
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    triggerFileDownload(`${animal.slug}-${mode}.html`, htmlOutput, 'text/html')
                  }
                  className="py-2 px-3 rounded-xl bg-[#F4EEDC] text-[#173D32] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#E7DEC1] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  HTML (.html)
                </button>
                <button
                  type="button"
                  onClick={handlePngDownload}
                  disabled={pngBusy}
                  className="py-2 px-3 rounded-xl bg-[#F4EEDC] text-[#173D32] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#E7DEC1] cursor-pointer disabled:opacity-50"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  {pngBusy ? 'Generando...' : 'Imagen PNG'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setTimeout(() => window.print(), 150);
                  }}
                  className="py-2 px-3 rounded-xl bg-[#F4EEDC] text-[#173D32] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#E7DEC1] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Imprimir / PDF
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerFileDownload(
                      `${animal.slug}.json`,
                      JSON.stringify(animal, null, 2),
                      'application/json'
                    )
                  }
                  className="py-2 px-3 rounded-xl bg-[#F4EEDC] text-[#173D32] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#E7DEC1] cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Datos JSON
                </button>
              </div>

              {svgMarkup && (
                <button
                  type="button"
                  onClick={() =>
                    triggerFileDownload(`${animal.slug}-ilustracion.svg`, svgMarkup, 'image/svg+xml')
                  }
                  className="w-full py-2 px-3 rounded-xl border border-[#173D32]/20 text-[#173D32] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#F4EEDC]/50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Descargar recurso gráfico SVG
                </button>
              )}

              <p className="text-[11px] text-[#173D32]/70 leading-relaxed pt-2 border-t border-[#173D32]/10">
                Nota: Google Sites no ofrece publicación automática directa sin una integración
                autorizada; usa &quot;Copiar código HTML&quot; y pégalo en Google Sites mediante{' '}
                <strong>Insertar → Insertar → Insertar código</strong>.
              </p>
            </div>
          </div>

          {/* Right: Live Preview */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#173D32]/12 overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 bg-[#F4EEDC]/60 border-b border-[#173D32]/10 text-xs font-semibold text-[#173D32]">
              Vista previa de inserción adaptable para Google Sites
            </div>
            <iframe
              title="Vista previa HTML de la ficha"
              srcDoc={htmlOutput}
              className="w-full flex-1 min-h-[460px] border-0 bg-[#F4EEDC]"
              sandbox="allow-same-origin"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
