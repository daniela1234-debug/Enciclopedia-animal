import React, { useRef, useState } from 'react';
import { Download, Upload, RotateCcw, Info, Globe } from 'lucide-react';
import { AnimalSheet } from '../types/animal';
import { triggerFileDownload } from '../utils/exporter';

interface SettingsViewProps {
  animals: AnimalSheet[];
  onImportAnimals: (imported: AnimalSheet[]) => void;
  onResetCatalog: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  animals,
  onImportAnimals,
  onResetCatalog,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleBackupExport = () => {
    const today = new Date().toISOString().slice(0, 10);
    triggerFileDownload(
      `pet-world-respaldo-${today}.json`,
      JSON.stringify(animals, null, 2),
      'application/json'
    );
    setMessage('Respaldo JSON descargado correctamente.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed) || parsed.length === 0 || !parsed[0].commonName) {
          setMessage('El archivo JSON no tiene el formato oficial de fichas PET WORLD.');
          return;
        }
        onImportAnimals(parsed);
        setMessage(`Se importaron ${parsed.length} fichas correctamente.`);
      } catch {
        setMessage('No se pudo leer el archivo JSON seleccionado.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#398254]">ALMACENAMIENTO Y GOOGLE SITES</p>
          <h1 className="font-display text-3xl font-bold text-[#173D32]">
            Configuración y respaldo
          </h1>
          <p className="text-sm text-[#173D32]/80 max-w-3xl">
            Administra el guardado de tus fichas y consulta las recomendaciones técnicas para
            integrar contenidos en el sitio principal de PET WORLD en Google Sites.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#F4EEDC]/70 border border-[#173D32]/12 space-y-2 text-sm">
          <div className="font-bold text-[#173D32] flex items-center gap-2">
            <Info className="w-4 h-4 text-[#2187A5]" />
            Sobre el almacenamiento local en este navegador
          </div>
          <p className="text-[#173D32]/85 leading-relaxed">
            Las fichas creadas, ediciones, favoritos y cambios de estado se guardan de forma
            local en este navegador y dispositivo mediante <code>localStorage</code>. No existe una
            base de datos compartida entre usuarios activada en esta sesión, por lo que recomendamos
            descargar copias de respaldo JSON si trabajas desde distintos equipos. La arquitectura
            interna de almacenamiento está separada en un adaptador modular para conectar una base
            de datos compartida en la nube en el futuro.
          </p>
        </div>

        {message && (
          <div className="p-4 rounded-xl bg-[#EAF4ED] border border-[#398254]/30 text-sm font-medium text-[#1D5231]">
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border border-[#173D32]/12 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#173D32]">
              Exportar respaldo completo
            </h2>
            <p className="text-xs text-[#173D32]/75">
              Descarga todas tus fichas ({animals.length} especies) y sus fuentes en formato JSON.
            </p>
            <button
              type="button"
              onClick={handleBackupExport}
              className="w-full py-2.5 px-4 rounded-xl bg-[#173D32] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Descargar respaldo JSON
            </button>
          </div>

          <div className="p-5 rounded-2xl border border-[#173D32]/12 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#173D32]">
              Importar respaldo JSON
            </h2>
            <p className="text-xs text-[#173D32]/75">
              Restaura fichas previamente exportadas desde otro navegador o equipo.
            </p>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full py-2.5 px-4 rounded-xl bg-[#398254] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Seleccionar archivo JSON
            </button>
          </div>

          <div className="p-5 rounded-2xl border border-[#B91C1C]/20 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#991B1B]">
              Restablecer catálogo inicial
            </h2>
            <p className="text-xs text-[#173D32]/75">
              Restaura las 24 especies oficiales verificadas de PET WORLD y borra cambios locales.
            </p>
            {confirmReset ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetCatalog();
                    setConfirmReset(false);
                    setMessage('Catálogo oficial de 24 especies restablecido.');
                  }}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#991B1B] text-white text-xs font-semibold cursor-pointer"
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="py-2 px-3 rounded-xl bg-[#F4EEDC] text-xs font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="w-full py-2.5 px-4 rounded-xl border border-[#B91C1C]/30 text-[#991B1B] text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Restablecer 24 fichas
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Google Sites Integration Guide */}
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[#2187A5]">
          <Globe className="w-4 h-4" />
          Compatibilidad e inserción en Google Sites
        </div>
        <h2 className="font-display text-xl font-bold text-[#173D32]">
          Cómo usar esta herramienta junto al sitio web principal de PET WORLD
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-[#173D32]/85 leading-relaxed">
          <li>
            <strong>Publicación mediante código HTML adaptable:</strong> abre cualquier ficha y
            pulsa <em>EXPORTAR PARA GOOGLE SITES</em>. Elige entre Ficha completa, Tarjeta resumida,
            Hábitat, Datos curiosos o Conservación y copia el bloque HTML generado para pegarlo en{' '}
            <em>Insertar → Insertar código</em> en Google Sites.
          </li>
          <li>
            <strong>Inserción como aplicación web pública:</strong> si publicas esta aplicación en
            una URL pública accesible (sin restringir por sesión privada de vista previa), puedes
            insertarla por URL en Google Sites manteniendo el diseño responsive para móvil, tableta
            y computadora.
          </li>
          <li>
            <strong>Recursos visuales y documentos:</strong> también puedes descargar tarjetas en PNG,
            ilustraciones SVG o imprimir directamente a PDF para materiales de aula.
          </li>
        </ol>
      </div>
    </div>
  );
};
