import React, { useState } from 'react';
import { X, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { HABITAT_LIST, IUCN_META } from '../data/habitats';
import {
  AnimalGroup,
  AnimalSheet,
  DietCategory,
  HabitatId,
  IucnCategory,
  ScientificSource,
  SheetStatus,
} from '../types/animal';

interface AnimalEditorModalProps {
  animal: AnimalSheet;
  onSave: (updated: AnimalSheet) => void;
  onClose: () => void;
}

export const AnimalEditorModal: React.FC<AnimalEditorModalProps> = ({
  animal,
  onSave,
  onClose,
}) => {
  const [draft, setDraft] = useState<AnimalSheet>(() => JSON.parse(JSON.stringify(animal)));
  const [newSource, setNewSource] = useState<Omit<ScientificSource, 'id'>>({
    institution: '',
    title: '',
    url: '',
    sourceType: 'Evaluación científica oficial',
    accessedDate: new Date().toISOString().slice(0, 10),
    publishedOrAssessedDate: '',
    verified: false,
    claimScope: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.commonName.trim() || !draft.scientificName.trim()) {
      setErrorMsg('El nombre común y el nombre científico son obligatorios.');
      return;
    }

    if (
      (draft.status === 'Verificada' || draft.status === 'Lista para publicar') &&
      !draft.sources.some((s) => s.verified)
    ) {
      setErrorMsg(
        'Para marcar la ficha como Verificada o Lista para publicar debe tener al menos una fuente marcada como verificada.'
      );
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const updated: AnimalSheet = {
      ...draft,
      updatedAt: today,
      conservation: {
        ...draft.conservation,
        categoryFullName: IUCN_META[draft.conservation.category].name,
      },
      modificationHistory: [
        { date: today, note: 'Edición manual guardada desde el editor de fichas.' },
        ...draft.modificationHistory,
      ],
    };
    onSave(updated);
  };

  const addSource = () => {
    if (!newSource.institution.trim() || !newSource.title.trim()) return;
    setDraft((prev) => ({
      ...prev,
      sources: [
        ...prev.sources,
        { ...newSource, id: `src-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
      ],
    }));
    setNewSource({
      institution: '',
      title: '',
      url: '',
      sourceType: 'Organización científica',
      accessedDate: new Date().toISOString().slice(0, 10),
      publishedOrAssessedDate: '',
      verified: false,
      claimScope: '',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#173D32]/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Editar ficha de ${animal.commonName}`}
    >
      <div className="bg-[#F4EEDC] w-full max-w-4xl max-h-[90vh] rounded-3xl border border-[#173D32]/20 overflow-hidden flex flex-col">
        <div className="px-6 py-4 bg-white border-b border-[#173D32]/12 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#173D32]">
              Editar ficha: {draft.commonName}
            </h2>
            <p className="text-xs text-[#173D32]/70">
              Si un dato no está confirmado, déjalo indicado como &quot;Por verificar&quot;.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar editor"
            className="w-9 h-9 rounded-full bg-[#F4EEDC] flex items-center justify-center text-[#173D32] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-[#FEE2E2] text-[#991B1B] text-sm font-medium">
              {errorMsg}
            </div>
          )}

          {/* Basic + Status */}
          <div className="bg-white p-5 rounded-2xl border border-[#173D32]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Nombre común</label>
              <input
                type="text"
                value={draft.commonName}
                onChange={(e) => setDraft({ ...draft, commonName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Nombre científico</label>
              <input
                type="text"
                value={draft.scientificName}
                onChange={(e) => setDraft({ ...draft, scientificName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm italic"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Hábitat PET WORLD</label>
              <select
                value={draft.habitat}
                onChange={(e) => setDraft({ ...draft, habitat: e.target.value as HabitatId })}
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm bg-white"
              >
                {HABITAT_LIST.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Grupo animal</label>
              <select
                value={draft.general.animalGroup}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    general: { ...draft.general, animalGroup: e.target.value as AnimalGroup },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm bg-white"
              >
                {(['Mamíferos', 'Aves', 'Reptiles', 'Anfibios', 'Peces', 'Invertebrados'] as AnimalGroup[]).map(
                  (g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  )
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Estado editorial</label>
              <select
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value as SheetStatus })}
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm bg-white"
              >
                <option value="Borrador">Borrador</option>
                <option value="En revisión">En revisión</option>
                <option value="Verificada">Verificada</option>
                <option value="Lista para publicar">Lista para publicar</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Categoría UICN</label>
              <select
                value={draft.conservation.category}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    conservation: {
                      ...draft.conservation,
                      category: e.target.value as IucnCategory,
                      categoryFullName: IUCN_META[e.target.value as IucnCategory].name,
                    },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm bg-white"
              >
                {Object.values(IUCN_META).map((m) => (
                  <option key={m.code} value={m.code}>
                    {m.code} — {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">
                Resumen simplificado para estudiantes
              </label>
              <textarea
                rows={2}
                value={draft.studentSummary}
                onChange={(e) => setDraft({ ...draft, studentSummary: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
          </div>

          {/* Physical & Diet */}
          <div className="bg-white p-5 rounded-2xl border border-[#173D32]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Tamaño aproximado</label>
              <input
                type="text"
                value={draft.physical.sizeApprox}
                onChange={(e) =>
                  setDraft({ ...draft, physical: { ...draft.physical, sizeApprox: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Peso aproximado</label>
              <input
                type="text"
                value={draft.physical.weightApprox}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    physical: { ...draft.physical, weightApprox: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Tipo de alimentación</label>
              <select
                value={draft.diet.dietType}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    diet: { ...draft.diet, dietType: e.target.value as DietCategory },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm bg-white"
              >
                <option value="Herbívoro">Herbívoro</option>
                <option value="Carnívoro">Carnívoro</option>
                <option value="Omnívoro">Omnívoro</option>
                <option value="Planctívoro">Planctívoro</option>
                <option value="Otro">Otro</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Dieta principal</label>
              <input
                type="text"
                value={draft.diet.primaryDiet}
                onChange={(e) =>
                  setDraft({ ...draft, diet: { ...draft.diet, primaryDiet: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">
                Distribución geográfica (explicación)
              </label>
              <textarea
                rows={2}
                value={draft.distribution.explanation}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    distribution: { ...draft.distribution, explanation: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Fecha evaluación UICN</label>
              <input
                type="text"
                value={draft.conservation.assessmentDate}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    conservation: { ...draft.conservation, assessmentDate: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Comportamiento social</label>
              <input
                type="text"
                value={draft.behavior.socialBehavior}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    behavior: { ...draft.behavior, socialBehavior: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
          </div>

          {/* Threats & Fun facts */}
          <div className="bg-white p-5 rounded-2xl border border-[#173D32]/10 space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Amenazas documentadas (una por línea)
              </label>
              <textarea
                rows={3}
                value={draft.threats.join('\n')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    threats: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Datos curiosos verificables (uno por línea)
              </label>
              <textarea
                rows={3}
                value={draft.funFacts.join('\n')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    funFacts: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Campos marcados por verificar (separados por coma)
              </label>
              <input
                type="text"
                value={draft.needsVerificationFields.join(', ')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    needsVerificationFields: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
          </div>

          {/* Sources */}
          <div className="bg-white p-5 rounded-2xl border border-[#173D32]/10 space-y-4">
            <h3 className="font-display text-base font-bold text-[#173D32]">
              Fuentes científicas ({draft.sources.length})
            </h3>
            <div className="space-y-2">
              {draft.sources.map((src, idx) => (
                <div
                  key={src.id}
                  className="p-3 rounded-xl bg-[#F4EEDC]/50 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <strong>{src.institution}</strong> — {src.title} ({src.url || 'Sin URL'})
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const copy = [...draft.sources];
                        copy[idx] = { ...copy[idx], verified: !copy[idx].verified };
                        setDraft({ ...draft, sources: copy });
                      }}
                      className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                        src.verified
                          ? 'bg-[#DCFCE7] text-[#166534]'
                          : 'bg-[#FFEDD5] text-[#9A3412]'
                      }`}
                    >
                      {src.verified ? 'Verificada' : 'Marcar verificada'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          sources: draft.sources.filter((s) => s.id !== src.id),
                        })
                      }
                      aria-label="Quitar fuente"
                      className="text-[#991B1B] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#173D32]/10">
              <input
                type="text"
                placeholder="Institución o autor (ej. UICN)"
                value={newSource.institution}
                onChange={(e) => setNewSource({ ...newSource, institution: e.target.value })}
                className="px-3 py-2 rounded-xl border border-[#173D32]/20 text-xs"
              />
              <input
                type="text"
                placeholder="Título del documento"
                value={newSource.title}
                onChange={(e) => setNewSource({ ...newSource, title: e.target.value })}
                className="px-3 py-2 rounded-xl border border-[#173D32]/20 text-xs"
              />
              <input
                type="url"
                placeholder="URL directa (https://...)"
                value={newSource.url}
                onChange={(e) => setNewSource({ ...newSource, url: e.target.value })}
                className="px-3 py-2 rounded-xl border border-[#173D32]/20 text-xs"
              />
              <input
                type="text"
                placeholder="Qué afirma/respalda esta fuente"
                value={newSource.claimScope}
                onChange={(e) => setNewSource({ ...newSource, claimScope: e.target.value })}
                className="sm:col-span-2 px-3 py-2 rounded-xl border border-[#173D32]/20 text-xs"
              />
              <button
                type="button"
                onClick={addSource}
                className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-[#398254] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Añadir fuente
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#173D32]/20 text-sm font-semibold text-[#173D32] cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#173D32] text-white text-sm font-semibold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
