import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Heart,
  Pencil,
  Copy,
  Trash2,
  Share2,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { HABITATS, IUCN_META } from '../data/habitats';
import { AnimalSheet, SheetStatus } from '../types/animal';
import { AnimalIllustration } from './AnimalIllustration';
import { ExportModal } from './ExportModal';

interface AnimalSheetViewProps {
  animal: AnimalSheet;
  onBack: () => void;
  onEdit: (animal: AnimalSheet) => void;
  onDuplicate: (animal: AnimalSheet) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onUpdateStatus: (id: string, status: SheetStatus) => { ok: boolean; reason?: string };
}

const SHEET_SECTIONS = [
  { id: 'sec-a', label: 'A. General' },
  { id: 'sec-b', label: 'B. Distribución' },
  { id: 'sec-c', label: 'C. Físico' },
  { id: 'sec-d', label: 'D. Dieta' },
  { id: 'sec-e', label: 'E. Conducta' },
  { id: 'sec-f', label: 'F. Reproducción' },
  { id: 'sec-g', label: 'G. Adaptaciones' },
  { id: 'sec-h', label: 'H–I. UICN y Amenazas' },
  { id: 'sec-j', label: 'J. Conservación' },
  { id: 'sec-k', label: 'K. Datos curiosos' },
  { id: 'sec-l', label: 'L. Fuentes' },
];

export const AnimalSheetView: React.FC<AnimalSheetViewProps> = ({
  animal,
  onBack,
  onEdit,
  onDuplicate,
  onDelete,
  onToggleFavorite,
  onUpdateStatus,
}) => {
  const habitat = HABITATS[animal.habitat];
  const iucn = IUCN_META[animal.conservation.category];
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [readingMode, setReadingMode] = useState<'complete' | 'student'>('complete');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const handleStatusChange = (newStatus: SheetStatus) => {
    const res = onUpdateStatus(animal.id, newStatus);
    if (!res.ok) {
      setStatusError(res.reason || 'No se pudo cambiar el estado.');
    } else {
      setStatusError(null);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#173D32]/15 text-sm font-semibold text-[#173D32] hover:bg-[#F4EEDC] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleFavorite(animal.id)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#173D32]/15 text-xs font-semibold text-[#173D32] hover:bg-[#F4EEDC] cursor-pointer"
          >
            <Heart
              className="w-4 h-4"
              fill={animal.isFavorite ? '#E58A54' : 'none'}
              stroke={animal.isFavorite ? '#E58A54' : '#173D32'}
            />
            {animal.isFavorite ? 'Favorita' : 'Marcar favorita'}
          </button>

          <button
            type="button"
            onClick={() => onEdit(animal)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#173D32]/15 text-xs font-semibold text-[#173D32] hover:bg-[#F4EEDC] cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            Editar ficha
          </button>

          <button
            type="button"
            onClick={() => onDuplicate(animal)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#173D32]/15 text-xs font-semibold text-[#173D32] hover:bg-[#F4EEDC] cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            Duplicar plantilla
          </button>

          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#B91C1C]/25 text-xs font-semibold text-[#991B1B] hover:bg-[#FEE2E2]/50 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Eliminar
          </button>

          <button
            type="button"
            onClick={() => setShowExportModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#173D32] text-white text-xs font-semibold hover:bg-[#173D32]/90 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            EXPORTAR PARA GOOGLE SITES
          </button>
        </div>
      </div>

      {/* Delete Confirmation Banner */}
      {showDeleteConfirm && (
        <div className="no-print bg-[#FEE2E2] border border-[#B91C1C]/30 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-[#991B1B]">
            <strong>¿Confirmar eliminación?</strong> Esta acción eliminará la ficha de{' '}
            <em>{animal.commonName}</em> de tu biblioteca local.
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDeleteConfirm(false)}
              className="px-3.5 py-1.5 rounded-lg bg-white text-xs font-semibold text-[#173D32] cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => onDelete(animal.id)}
              className="px-3.5 py-1.5 rounded-lg bg-[#991B1B] text-white text-xs font-semibold cursor-pointer"
            >
              Sí, eliminar ficha
            </button>
          </div>
        </div>
      )}

      {/* Editorial Status & Verification Warnings */}
      <div className="no-print bg-white rounded-2xl border border-[#173D32]/12 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-[#173D32]/70">Estado editorial:</span>
          <div className="flex flex-wrap gap-1.5">
            {(['Borrador', 'En revisión', 'Verificada', 'Lista para publicar'] as SheetStatus[]).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => handleStatusChange(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    animal.status === st
                      ? 'bg-[#173D32] text-white'
                      : 'bg-[#F4EEDC]/70 text-[#173D32] hover:bg-[#E9DFC4]'
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#173D32]/70">Vista:</span>
          <div className="inline-flex p-1 rounded-xl bg-[#F4EEDC]">
            <button
              type="button"
              onClick={() => setReadingMode('complete')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                readingMode === 'complete' ? 'bg-white text-[#173D32]' : 'text-[#173D32]/70'
              }`}
            >
              Ficha científica (A–L)
            </button>
            <button
              type="button"
              onClick={() => setReadingMode('student')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                readingMode === 'student' ? 'bg-white text-[#173D32]' : 'text-[#173D32]/70'
              }`}
            >
              Modo estudiantes
            </button>
          </div>
        </div>
      </div>

      {statusError && (
        <div className="no-print bg-[#FFF4ED] border border-[#E58A54] rounded-2xl p-4 text-sm text-[#9A3412] flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{statusError}</span>
        </div>
      )}

      {(animal.needsVerificationFields.length > 0 || animal.sources.some((s) => !s.verified)) && (
        <div className="bg-[#FFF4ED] border border-[#E58A54]/60 rounded-2xl p-4 text-sm text-[#9A3412] space-y-1">
          <div className="font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Revisión científica pendiente
          </div>
          {animal.needsVerificationFields.length > 0 && (
            <p className="text-xs">
              Campos marcados por verificar:{' '}
              <strong>{animal.needsVerificationFields.join(', ')}</strong>.
            </p>
          )}
          {animal.sources.some((s) => !s.verified) && (
            <p className="text-xs">
              Esta ficha contiene enlaces o referencias pendientes de validación humana antes de
              aprobar su publicación.
            </p>
          )}
        </div>
      )}

      {/* Official Sheet Header */}
      <article
        className="bg-white rounded-3xl border overflow-hidden"
        style={{ borderColor: habitat.borderColor, borderTop: `6px solid ${habitat.color}` }}
      >
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-[#173D32]/10">
          <div className="lg:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden border border-[#173D32]/12 bg-[#F4EEDC]">
            <AnimalIllustration
              svgRef={svgRef}
              id={animal.id}
              habitat={animal.habitat}
              animalGroup={animal.general.animalGroup}
              commonName={animal.commonName}
            />
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span style={{ color: habitat.textColor }}>{habitat.name}</span>
              <span aria-hidden="true" className="text-[#173D32]/40">
                ·
              </span>
              <span className="text-[#173D32]/75">{animal.general.animalGroup}</span>
              <span aria-hidden="true" className="text-[#173D32]/40">
                ·
              </span>
              <span className="text-[#173D32]/75">Actualizada: {animal.updatedAt}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#173D32]">
              {animal.commonName}
            </h1>
            <p className="text-lg italic text-[#173D32]/75">{animal.scientificName}</p>

            {animal.speciesScopeNote && (
              <p className="text-xs text-[#173D32]/75 bg-[#F4EEDC]/70 p-3 rounded-xl">
                <strong>Nota taxonómica:</strong> {animal.speciesScopeNote}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold"
                style={{ backgroundColor: iucn.bgColor, color: iucn.textColor }}
              >
                <span className="font-mono-tabular">{iucn.code}</span>
                <span>— {animal.conservation.categoryFullName}</span>
              </div>
              <span className="text-xs text-[#173D32]/70">
                Evaluación UICN: {animal.conservation.assessmentDate}
              </span>
            </div>

            {/* Student-friendly summary block */}
            <div
              className="p-4 rounded-2xl border mt-3"
              style={{ backgroundColor: habitat.softBg, borderColor: habitat.borderColor }}
            >
              <div
                className="text-xs font-semibold mb-1 inline-flex items-center gap-1.5"
                style={{ color: habitat.textColor }}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Resumen educativo para estudiantes
              </div>
              <p className="text-sm text-[#173D32] leading-relaxed">{animal.studentSummary}</p>
            </div>
          </div>
        </div>

        {/* Section Quick Nav */}
        {readingMode === 'complete' && (
          <nav
            aria-label="Secciones de la ficha"
            className="no-print px-6 py-3 bg-[#F4EEDC]/55 border-b border-[#173D32]/10 flex items-center gap-2 overflow-x-auto"
          >
            {SHEET_SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToSection(s.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#173D32]/80 hover:bg-white hover:text-[#173D32] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </nav>
        )}

        {/* Simplified Student Mode vs Full A-L Sections */}
        {readingMode === 'student' ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 rounded-2xl bg-[#F4EEDC]/50 border border-[#173D32]/10">
                <h2 className="font-display text-lg font-bold text-[#173D32] mb-2">
                  Dónde vive y qué come
                </h2>
                <p className="text-sm text-[#173D32]/85 mb-2">
                  <strong>Hábitat:</strong> {animal.general.primaryHabitat}
                </p>
                <p className="text-sm text-[#173D32]/85 mb-2">
                  <strong>Regiones:</strong> {animal.distribution.continents.join(', ')}
                </p>
                <p className="text-sm text-[#173D32]/85">
                  <strong>Dieta ({animal.diet.dietType}):</strong> {animal.diet.primaryDiet}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F4EEDC]/50 border border-[#173D32]/10">
                <h2 className="font-display text-lg font-bold text-[#173D32] mb-2">
                  Superpoderes de adaptación
                </h2>
                <ul className="space-y-2 text-sm text-[#173D32]/85">
                  {[
                    ...animal.adaptations.structural,
                    ...animal.adaptations.physiological,
                    ...animal.adaptations.behavioral,
                  ]
                    .slice(0, 3)
                    .map((ad, idx) => (
                      <li key={idx}>
                        <strong>{ad.title}:</strong> {ad.description}
                      </li>
                    ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-[#F4EEDC]/50 border border-[#173D32]/10">
                <h2 className="font-display text-lg font-bold text-[#173D32] mb-2">
                  Cómo protegerlo
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#173D32]/85">
                  {[
                    ...animal.conservationActions.individual,
                    ...animal.conservationActions.environmentalEducation,
                  ]
                    .slice(0, 3)
                    .map((act, idx) => (
                      <li key={idx}>{act}</li>
                    ))}
                </ul>
              </div>
            </div>

            <div
              className="p-5 rounded-2xl border"
              style={{ backgroundColor: habitat.softBg, borderColor: habitat.borderColor }}
            >
              <h2 className="font-display text-lg font-bold text-[#173D32] mb-3">
                Datos curiosos comprobados
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#173D32]">
                {animal.funFacts.map((fact, idx) => (
                  <li key={idx} className="bg-white/85 p-4 rounded-xl border border-[#173D32]/10">
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 space-y-8">
            {/* A. Información general */}
            <section id="sec-a" className="space-y-3 scroll-mt-6 print-break-inside-avoid">
              <h2
                className="font-display text-xl font-bold pb-2 border-b"
                style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
              >
                A. Información general y taxonomía
              </h2>
              <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-[#173D32]/60">Reino</dt>
                  <dd className="font-semibold">{animal.general.kingdom}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#173D32]/60">Filo</dt>
                  <dd className="font-semibold">{animal.general.phylum}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#173D32]/60">Clase</dt>
                  <dd className="font-semibold">{animal.general.className}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#173D32]/60">Orden</dt>
                  <dd className="font-semibold">{animal.general.order}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#173D32]/60">Familia</dt>
                  <dd className="font-semibold">{animal.general.family}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#173D32]/60">Género</dt>
                  <dd className="font-semibold italic">{animal.general.genus}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#173D32]/60">Especie</dt>
                  <dd className="font-semibold italic">{animal.general.species}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#173D32]/60">Grupo animal</dt>
                  <dd className="font-semibold">{animal.general.animalGroup}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs text-[#173D32]/60">Hábitat principal</dt>
                  <dd className="font-semibold">{animal.general.primaryHabitat}</dd>
                </div>
              </dl>
            </section>

            {/* B. Distribución geográfica */}
            <section id="sec-b" className="space-y-3 scroll-mt-6 print-break-inside-avoid">
              <h2
                className="font-display text-xl font-bold pb-2 border-b"
                style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
              >
                B. Distribución geográfica
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-xs text-[#173D32]/60 mb-1">Continentes / Océanos</div>
                  <p className="font-medium">{animal.distribution.continents.join(', ')}</p>
                </div>
                <div>
                  <div className="text-xs text-[#173D32]/60 mb-1">Países o regiones documentadas</div>
                  <p className="font-medium">{animal.distribution.regions.join(', ')}</p>
                </div>
                <div>
                  <div className="text-xs text-[#173D32]/60 mb-1">Ecosistemas específicos</div>
                  <p className="font-medium">{animal.distribution.ecosystems.join(', ')}</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F4EEDC]/60 text-sm space-y-1">
                <p>
                  <strong>Cobertura geográfica:</strong> {animal.distribution.mapSummary}
                </p>
                <p className="text-[#173D32]/85">{animal.distribution.explanation}</p>
              </div>
            </section>

            {/* C & D */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <section id="sec-c" className="space-y-3 scroll-mt-6 print-break-inside-avoid">
                <h2
                  className="font-display text-xl font-bold pb-2 border-b"
                  style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
                >
                  C. Características físicas
                </h2>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Tamaño aproximado:</strong> {animal.physical.sizeApprox}
                  </p>
                  <p>
                    <strong>Peso aproximado:</strong> {animal.physical.weightApprox}
                  </p>
                  <p>
                    <strong>Coloración:</strong> {animal.physical.coloration}
                  </p>
                  <p>
                    <strong>Cobertura corporal:</strong> {animal.physical.skinType}
                  </p>
                  <div>
                    <strong>Características especiales:</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      {animal.physical.specialFeatures.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong>Rasgos de identificación:</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      {animal.physical.identifyingTraits.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-xs text-[#173D32]/75 italic pt-1">
                    Variación documentada: {animal.physical.variationNote}
                  </p>
                </div>
              </section>

              <section id="sec-d" className="space-y-3 scroll-mt-6 print-break-inside-avoid">
                <h2
                  className="font-display text-xl font-bold pb-2 border-b"
                  style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
                >
                  D. Alimentación
                </h2>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Categoría trófica:</strong> {animal.diet.dietType}
                  </p>
                  <p>
                    <strong>Dieta principal:</strong> {animal.diet.primaryDiet}
                  </p>
                  <div>
                    <strong>Alimentos documentados:</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      {animal.diet.foods.map((food, i) => (
                        <li key={i}>{food}</li>
                      ))}
                    </ul>
                  </div>
                  <p>
                    <strong>Estrategia de obtención:</strong> {animal.diet.foragingMethod}
                  </p>
                  <p>
                    <strong>Papel en la cadena alimenticia:</strong> {animal.diet.foodChainRole}
                  </p>
                </div>
              </section>
            </div>

            {/* E & F */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <section id="sec-e" className="space-y-3 scroll-mt-6 print-break-inside-avoid">
                <h2
                  className="font-display text-xl font-bold pb-2 border-b"
                  style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
                >
                  E. Comportamiento
                </h2>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Vida social:</strong> {animal.behavior.socialBehavior}
                  </p>
                  <p>
                    <strong>Patrón de actividad:</strong> {animal.behavior.activityPattern}
                  </p>
                  <p>
                    <strong>Desplazamiento:</strong> {animal.behavior.movementHabits}
                  </p>
                  <p>
                    <strong>Comunicación:</strong> {animal.behavior.communication}
                  </p>
                  <p>
                    <strong>Territorialidad:</strong> {animal.behavior.territoriality}
                  </p>
                  <p>
                    <strong>Relación con otras especies:</strong> {animal.behavior.interspeciesRelations}
                  </p>
                </div>
              </section>

              <section id="sec-f" className="space-y-3 scroll-mt-6 print-break-inside-avoid">
                <h2
                  className="font-display text-xl font-bold pb-2 border-b"
                  style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
                >
                  F. Reproducción
                </h2>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Tipo de reproducción:</strong> {animal.reproduction.reproductionType}
                  </p>
                  <p>
                    <strong>Sistema de apareamiento:</strong> {animal.reproduction.matingSystem}
                  </p>
                  <p>
                    <strong>Gestación / incubación:</strong>{' '}
                    {animal.reproduction.gestationOrIncubation}
                  </p>
                  <p>
                    <strong>Crías o huevos habituales:</strong> {animal.reproduction.offspringCount}
                  </p>
                  <p>
                    <strong>Cuidados parentales:</strong> {animal.reproduction.parentalCare}
                  </p>
                  <p>
                    <strong>Desarrollo de las crías:</strong>{' '}
                    {animal.reproduction.offspringDevelopment}
                  </p>
                  <p className="text-xs text-[#173D32]/75 italic pt-1">
                    Variación poblacional: {animal.reproduction.populationVariationNote}
                  </p>
                </div>
              </section>
            </div>

            {/* G. Adaptaciones */}
            <section id="sec-g" className="space-y-4 scroll-mt-6 print-break-inside-avoid">
              <h2
                className="font-display text-xl font-bold pb-2 border-b"
                style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
              >
                G. Adaptaciones documentadas
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#F4EEDC]/55 border border-[#173D32]/10 space-y-2.5">
                  <h3 className="font-display text-base font-bold text-[#173D32]">
                    1. Estructurales o físicas
                  </h3>
                  {animal.adaptations.structural.map((a, idx) => (
                    <div key={idx} className="text-sm">
                      <div className="font-semibold text-[#173D32]">{a.title}</div>
                      <p className="text-[#173D32]/80 text-xs leading-relaxed">{a.description}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-2xl bg-[#F4EEDC]/55 border border-[#173D32]/10 space-y-2.5">
                  <h3 className="font-display text-base font-bold text-[#173D32]">
                    2. Fisiológicas
                  </h3>
                  {animal.adaptations.physiological.map((a, idx) => (
                    <div key={idx} className="text-sm">
                      <div className="font-semibold text-[#173D32]">{a.title}</div>
                      <p className="text-[#173D32]/80 text-xs leading-relaxed">{a.description}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-2xl bg-[#F4EEDC]/55 border border-[#173D32]/10 space-y-2.5">
                  <h3 className="font-display text-base font-bold text-[#173D32]">
                    3. Conductuales
                  </h3>
                  {animal.adaptations.behavioral.map((a, idx) => (
                    <div key={idx} className="text-sm">
                      <div className="font-semibold text-[#173D32]">{a.title}</div>
                      <p className="text-[#173D32]/80 text-xs leading-relaxed">{a.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* H & I. Conservación y Amenazas */}
            <section id="sec-h" className="grid grid-cols-1 lg:grid-cols-2 gap-8 scroll-mt-6 print-break-inside-avoid">
              <div className="space-y-3">
                <h2
                  className="font-display text-xl font-bold pb-2 border-b"
                  style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
                >
                  H. Estado de conservación (UICN)
                </h2>
                <div
                  className="p-4 rounded-2xl"
                  style={{ backgroundColor: iucn.bgColor, color: iucn.textColor }}
                >
                  <div className="font-display text-lg font-bold">
                    {iucn.code} — {animal.conservation.categoryFullName}
                  </div>
                  <div className="text-xs mt-1">
                    Evaluación: {animal.conservation.assessmentDate} · Tendencia poblacional:{' '}
                    <strong>{animal.conservation.populationTrend}</strong>
                  </div>
                </div>
                <p className="text-sm text-[#173D32]/85 leading-relaxed">
                  {animal.conservation.meaning}
                </p>
              </div>

              <div className="space-y-3">
                <h2
                  className="font-display text-xl font-bold pb-2 border-b"
                  style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
                >
                  I. Amenazas documentadas
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#173D32]/85">
                  {animal.threats.map((threat, i) => (
                    <li key={i}>{threat}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* J. Conservación y cómo ayudar */}
            <section id="sec-j" className="space-y-4 scroll-mt-6 print-break-inside-avoid">
              <h2
                className="font-display text-xl font-bold pb-2 border-b"
                style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
              >
                J. Conservación y cómo ayudar
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-[#EAF4ED]/70 border border-[#398254]/20">
                  <div className="font-semibold text-[#1D5231] mb-1.5">Acciones individuales</div>
                  <ul className="list-disc pl-4 space-y-1 text-xs">
                    {animal.conservationActions.individual.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-[#EAF4ED]/70 border border-[#398254]/20">
                  <div className="font-semibold text-[#1D5231] mb-1.5">Acciones comunitarias</div>
                  <ul className="list-disc pl-4 space-y-1 text-xs">
                    {animal.conservationActions.community.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-[#EAF4ED]/70 border border-[#398254]/20">
                  <div className="font-semibold text-[#1D5231] mb-1.5">
                    Protección de ecosistemas e iniciativas
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-xs">
                    {[
                      ...animal.conservationActions.ecosystemProtection,
                      ...animal.conservationActions.environmentalEducation,
                      ...animal.conservationActions.initiatives,
                    ].map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* K. Datos curiosos */}
            <section id="sec-k" className="space-y-3 scroll-mt-6 print-break-inside-avoid">
              <h2
                className="font-display text-xl font-bold pb-2 border-b"
                style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
              >
                K. Datos curiosos verificados
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {animal.funFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border text-sm leading-relaxed"
                    style={{ backgroundColor: habitat.softBg, borderColor: habitat.borderColor }}
                  >
                    <span className="font-mono-tabular text-xs font-bold block mb-1" style={{ color: habitat.textColor }}>
                      0{idx + 1}.
                    </span>
                    {fact}
                  </div>
                ))}
              </div>
            </section>

            {/* L. Fuentes y referencias */}
            <section id="sec-l" className="space-y-3 scroll-mt-6 print-break-inside-avoid">
              <h2
                className="font-display text-xl font-bold pb-2 border-b"
                style={{ color: habitat.textColor, borderColor: habitat.borderColor }}
              >
                L. Fuentes científicas y referencias
              </h2>
              {animal.sources.length === 0 ? (
                <p className="text-sm text-[#9A3412] bg-[#FFF4ED] p-4 rounded-xl">
                  Esta ficha aún no tiene fuentes registradas. Añade referencias verificables desde
                  el editor antes de marcarla como Verificada.
                </p>
              ) : (
                <ul className="divide-y divide-[#173D32]/10 border border-[#173D32]/12 rounded-2xl overflow-hidden">
                  {animal.sources.map((src) => (
                    <li key={src.id} className="p-4 bg-[#F4EEDC]/30 flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-[#173D32]">{src.institution}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#173D32]/70">{src.sourceType}</span>
                          <span aria-hidden="true">·</span>
                          {src.verified ? (
                            <span className="inline-flex items-center gap-1 text-[#166534] font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Fuente verificada
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[#9A3412] font-semibold">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              Pendiente de verificación
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-semibold text-[#173D32]">{src.title}</div>
                        <div className="text-xs text-[#173D32]/75">
                          Alcance respaldado: {src.claimScope} · Publicación/Evaluación:{' '}
                          {src.publishedOrAssessedDate} · Consulta: {src.accessedDate}
                        </div>
                      </div>
                      {src.url && (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2187A5] hover:underline shrink-0"
                        >
                          Consultar enlace
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </article>

      {showExportModal && (
        <ExportModal
          animal={animal}
          svgElement={svgRef.current}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
};
