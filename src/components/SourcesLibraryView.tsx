import React, { useMemo, useState } from 'react';
import { Search, ExternalLink, CheckCircle2, AlertTriangle, Plus } from 'lucide-react';
import { AnimalSheet, ScientificSource } from '../types/animal';

interface SourcesLibraryViewProps {
  animals: AnimalSheet[];
  onOpenAnimal: (animal: AnimalSheet) => void;
  onToggleSourceVerified: (animalId: string, sourceId: string) => void;
  onAddSourceToAnimal: (animalId: string, source: Omit<ScientificSource, 'id'>) => void;
}

interface FlatSource {
  animal: AnimalSheet;
  source: ScientificSource;
}

export const SourcesLibraryView: React.FC<SourcesLibraryViewProps> = ({
  animals,
  onOpenAnimal,
  onToggleSourceVerified,
  onAddSourceToAnimal,
}) => {
  const [search, setSearch] = useState('');
  const [institutionFilter, setInstitutionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'verified' | 'pending'>('all');

  const [targetAnimalId, setTargetAnimalId] = useState(animals[0]?.id || '');
  const [newInst, setNewInst] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newScope, setNewScope] = useState('');

  const allSources = useMemo<FlatSource[]>(() => {
    const rows: FlatSource[] = [];
    animals.forEach((a) => {
      a.sources.forEach((s) => rows.push({ animal: a, source: s }));
    });
    return rows;
  }, [animals]);

  const institutions = useMemo(() => {
    const set = new Set<string>();
    allSources.forEach((r) => set.add(r.source.institution));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'es'));
  }, [allSources]);

  const animalsWithoutSources = animals.filter((a) => a.sources.length === 0);

  const filteredSources = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allSources.filter(({ animal, source }) => {
      if (q) {
        const hit =
          source.institution.toLowerCase().includes(q) ||
          source.title.toLowerCase().includes(q) ||
          animal.commonName.toLowerCase().includes(q) ||
          source.claimScope.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (institutionFilter !== 'all' && source.institution !== institutionFilter) return false;
      if (statusFilter === 'verified' && !source.verified) return false;
      if (statusFilter === 'pending' && source.verified) return false;
      return true;
    });
  }, [allSources, search, institutionFilter, statusFilter]);

  const handleAssociateSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetAnimalId || !newInst.trim() || !newTitle.trim()) return;
    onAddSourceToAnimal(targetAnimalId, {
      institution: newInst.trim(),
      title: newTitle.trim(),
      url: newUrl.trim(),
      sourceType: 'Fuente científica asociada',
      accessedDate: new Date().toISOString().slice(0, 10),
      publishedOrAssessedDate: 'Consultar documento',
      verified: false,
      claimScope: newScope.trim() || 'Especificar qué campo o dato respalda',
    });
    setNewInst('');
    setNewTitle('');
    setNewUrl('');
    setNewScope('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#2187A5]">RIGOR DOCUMENTAL</p>
            <h1 className="font-display text-3xl font-bold text-[#173D32]">
              Biblioteca de fuentes científicas
            </h1>
            <p className="text-sm text-[#173D32]/80 max-w-3xl">
              Organiza, verifica y asocia referencias académicas y de organismos oficiales (UICN,
              WWF, NOAA, National Geographic, universidades) especificando exactamente qué datos
              respalda cada enlace.
            </p>
          </div>
          <div className="text-xs font-mono-tabular font-semibold text-[#173D32]">
            {allSources.length} referencias ·{' '}
            {allSources.filter((s) => !s.source.verified).length} pendientes
          </div>
        </div>

        {/* Missing sources alert */}
        {animalsWithoutSources.length > 0 && (
          <div className="p-4 rounded-2xl bg-[#FFF4ED] border border-[#E58A54] space-y-2">
            <div className="text-sm font-bold text-[#9A3412] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Fichas sin referencias científicas registradas ({animalsWithoutSources.length})
            </div>
            <div className="flex flex-wrap gap-2">
              {animalsWithoutSources.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => onOpenAnimal(a)}
                  className="px-3 py-1 rounded-lg bg-white border border-[#E58A54]/50 text-xs font-semibold text-[#9A3412] hover:underline cursor-pointer"
                >
                  {a.commonName}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search & Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#173D32]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por institución, título o especie..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#173D32]/20 bg-[#F4EEDC]/45 text-sm"
            />
          </div>
          <div className="md:col-span-4">
            <select
              value={institutionFilter}
              onChange={(e) => setInstitutionFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#173D32]/20 bg-white text-sm"
            >
              <option value="all">Todas las instituciones</option>
              {institutions.map((inst) => (
                <option key={inst} value={inst}>
                  {inst}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'verified' | 'pending')}
              className="w-full px-3 py-2.5 rounded-xl border border-[#173D32]/20 bg-white text-sm"
            >
              <option value="all">Todas ({allSources.length})</option>
              <option value="verified">Solo verificadas</option>
              <option value="pending">Pendientes de verificación</option>
            </select>
          </div>
        </div>
      </div>

      {/* Associate new source form */}
      <form
        onSubmit={handleAssociateSource}
        className="bg-white rounded-2xl border border-[#173D32]/12 p-5 space-y-3"
      >
        <div className="text-sm font-bold text-[#173D32]">
          Asociar nueva fuente a una ficha existente
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <select
            value={targetAnimalId}
            onChange={(e) => setTargetAnimalId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#173D32]/20 bg-white text-xs"
          >
            {animals.map((a) => (
              <option key={a.id} value={a.id}>
                {a.commonName}
              </option>
            ))}
          </select>
          <input
            type="text"
            required
            placeholder="Institución / Autor"
            value={newInst}
            onChange={(e) => setNewInst(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#173D32]/20 text-xs"
          />
          <input
            type="text"
            required
            placeholder="Título del documento"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#173D32]/20 text-xs"
          />
          <input
            type="url"
            placeholder="URL directa (https://...)"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#173D32]/20 text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#398254] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Asociar fuente
          </button>
        </div>
        <input
          type="text"
          placeholder="Alcance específico: qué dato o sección de la ficha respalda esta fuente"
          value={newScope}
          onChange={(e) => setNewScope(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-[#173D32]/20 text-xs"
        />
      </form>

      {/* Sources List */}
      <div className="bg-white rounded-2xl border border-[#173D32]/12 divide-y divide-[#173D32]/10 overflow-hidden">
        {filteredSources.map(({ animal, source }) => (
          <div
            key={`${animal.id}-${source.id}`}
            className="p-4 sm:p-5 flex flex-wrap items-start justify-between gap-4"
          >
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-[#173D32]">{source.institution}</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onOpenAnimal(animal)}
                  className="font-semibold text-[#398254] hover:underline cursor-pointer"
                >
                  Ficha: {animal.commonName}
                </button>
                <span aria-hidden="true">·</span>
                <span className="text-[#173D32]/65">Consulta: {source.accessedDate}</span>
              </div>
              <div className="text-sm font-semibold text-[#173D32]">{source.title}</div>
              <div className="text-xs text-[#173D32]/75">
                Alcance respaldado: {source.claimScope}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleSourceVerified(animal.id, source.id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  source.verified
                    ? 'bg-[#DCFCE7] text-[#166534]'
                    : 'bg-[#FFEDD5] text-[#9A3412]'
                }`}
              >
                {source.verified ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verificada
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Pendiente (marcar verificada)
                  </>
                )}
              </button>

              {source.url && (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F4EEDC] text-[#2187A5] text-xs font-semibold hover:underline"
                >
                  Abrir enlace
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
