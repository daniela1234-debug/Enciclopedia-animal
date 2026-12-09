import React, { useState } from 'react';
import { ShieldAlert, ArrowRight, Info, CheckCircle2 } from 'lucide-react';
import { CONSERVATION_IMAGE_PATH, HABITATS, IUCN_META } from '../data/habitats';
import { AnimalSheet, IucnCategory } from '../types/animal';
import { AnimalIllustration } from './AnimalIllustration';

interface ConservationViewProps {
  animals: AnimalSheet[];
  onOpenAnimal: (animal: AnimalSheet) => void;
}

const THREAT_CATEGORIES: IucnCategory[] = ['CR', 'EN', 'VU', 'NT', 'DD', 'LC', 'NE', 'PENDING'];

export const ConservationView: React.FC<ConservationViewProps> = ({ animals, onOpenAnimal }) => {
  const [selectedCat, setSelectedCat] = useState<'threatened' | IucnCategory>('threatened');

  const threatenedAnimals = animals.filter((a) =>
    ['CR', 'EN', 'VU'].includes(a.conservation.category)
  );

  const visibleAnimals =
    selectedCat === 'threatened'
      ? threatenedAnimals
      : animals.filter((a) => a.conservation.category === selectedCat);

  const topThreats = [
    {
      title: 'Pérdida y fragmentación de hábitats',
      detail: 'Afecta a especies de selvas, sabanas, arrecifes y humedales (orangután de Borneo, jaguar, elefante africano, tortuga del desierto).',
    },
    {
      title: 'Cambio climático y retroceso de hielo marino',
      detail: 'Impacta directamente a fauna polar (oso polar, pingüino emperador, morsa, búho nival) y ecosistemas coralinos (tortuga carey, pez payaso).',
    },
    {
      title: 'Caza ilegal, tráfico y captura incidental',
      detail: 'Presiona poblaciones de addax, elefante africano, tortuga carey y cetáceos/tortugas en artes de pesca.',
    },
    {
      title: 'Contaminación y especies invasoras',
      detail: 'Plásticos, ruido submarino, pesticidas y depredadores subsidiados afectan redes tróficas marinas y terrestres.',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="bg-[#173D32] text-[#F4EEDC] rounded-3xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E58A54]">
              <ShieldAlert className="w-4 h-4" />
              CONSERVACIÓN Y ALERTAS · LISTA ROJA DE LA UICN
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              PROTECT OUR WILDLIFE
            </h1>
            <p className="text-sm sm:text-base text-[#F4EEDC]/85 leading-relaxed">
              Consulta las evaluaciones oficiales de conservación, fechas de evaluación, tendencias
              poblacionales y acciones realistas para proteger cada ecosistema. Las amenazas pueden
              variar significativamente entre poblaciones regionales de una misma especie.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-white/15">
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-[#FCA5A5]">
                  {animals.filter((a) => a.conservation.category === 'CR').length}
                </div>
                <div className="text-xs text-[#F4EEDC]/75">En peligro crítico (CR)</div>
              </div>
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-[#FDBA74]">
                  {animals.filter((a) => a.conservation.category === 'EN').length}
                </div>
                <div className="text-xs text-[#F4EEDC]/75">En peligro (EN)</div>
              </div>
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-[#FDE68A]">
                  {animals.filter((a) => a.conservation.category === 'VU').length}
                </div>
                <div className="text-xs text-[#F4EEDC]/75">Vulnerable (VU)</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[220px] bg-[#123128]">
            <img
              src={CONSERVATION_IMAGE_PATH}
              alt="Ilustración Protect Our Wildlife"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Category Filter Strip */}
      <section className="bg-white rounded-2xl border border-[#173D32]/12 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#173D32]">
            Filtrar por categoría oficial UICN
          </h2>
          <span className="text-xs text-[#173D32]/70">
            Mostrando {visibleAnimals.length} especies
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat('threatened')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              selectedCat === 'threatened'
                ? 'bg-[#173D32] text-white'
                : 'bg-[#F4EEDC] text-[#173D32]'
            }`}
          >
            Amenazadas (CR + EN + VU: {threatenedAnimals.length})
          </button>
          {THREAT_CATEGORIES.map((code) => {
            const count = animals.filter((a) => a.conservation.category === code).length;
            if (count === 0) return null;
            const meta = IUCN_META[code];
            const active = selectedCat === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setSelectedCat(code)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer border transition-colors"
                style={{
                  backgroundColor: active ? meta.textColor : meta.bgColor,
                  color: active ? '#FFFFFF' : meta.textColor,
                  borderColor: meta.color,
                }}
              >
                {code} — {meta.name} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {visibleAnimals.map((animal) => {
            const meta = IUCN_META[animal.conservation.category];
            const hab = HABITATS[animal.habitat];
            return (
              <div
                key={animal.id}
                className="rounded-2xl border border-[#173D32]/12 p-4 bg-[#F4EEDC]/35 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0 border border-[#173D32]/10 bg-white">
                    <AnimalIllustration
                      id={animal.id}
                      habitat={animal.habitat}
                      animalGroup={animal.general.animalGroup}
                      commonName={animal.commonName}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className="inline-block px-2 py-0.5 rounded-md text-[11px] font-bold mb-1"
                      style={{ backgroundColor: meta.bgColor, color: meta.textColor }}
                    >
                      {meta.code} · {animal.conservation.categoryFullName}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#173D32] truncate">
                      {animal.commonName}
                    </h3>
                    <div className="text-xs text-[#173D32]/70 truncate">
                      {hab.name} · Eval.: {animal.conservation.assessmentDate}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-[#173D32]/85 space-y-1">
                  <p>
                    <strong>Tendencia:</strong> {animal.conservation.populationTrend}
                  </p>
                  <p className="line-clamp-2">
                    <strong>Amenaza clave:</strong> {animal.threats[0]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAnimal(animal)}
                  className="w-full py-2 px-3 rounded-xl bg-white border border-[#173D32]/15 text-xs font-semibold text-[#173D32] hover:bg-[#173D32] hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Revisar evaluación y acciones
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Threats & How to Help */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#173D32]">
            Principales amenazas documentadas
          </h2>
          <div className="space-y-3">
            {topThreats.map((t) => (
              <div key={t.title} className="p-4 rounded-xl bg-[#FFF4ED]/70 border border-[#E58A54]/30">
                <div className="font-semibold text-sm text-[#9A3412]">{t.title}</div>
                <p className="text-xs text-[#173D32]/85 mt-1 leading-relaxed">{t.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#173D32]/70 inline-flex items-start gap-1.5">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#2187A5]" />
            Nota científica: Una amenaza general para una especie no afecta por igual a todas sus
            subpoblaciones locales (por ejemplo, ciertas poblaciones de elefante africano en África
            austral crecen mientras otras declinan).
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#173D32]">
            Acciones concretas para estudiantes y comunidades
          </h2>
          <ul className="space-y-3 text-sm text-[#173D32]/90">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#398254] shrink-0 mt-0.5" />
              <span>
                <strong>Consumo responsable:</strong> evitar productos derivados de tráfico ilegal
                (carey, marfil, mascotas exóticas) y preferir madera/aceite de palma certificados.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#398254] shrink-0 mt-0.5" />
              <span>
                <strong>Reducción de plásticos y contaminación:</strong> proteger playas tortugueras,
                praderas marinas y cuencas fluviales.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#398254] shrink-0 mt-0.5" />
              <span>
                <strong>Acción climática:</strong> ahorrar energía y promover movilidad limpia para
                frenar el deshielo polar y el blanqueamiento coralino.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#398254] shrink-0 mt-0.5" />
              <span>
                <strong>Educación ambiental verificada:</strong> compartir datos contrastados con la
                UICN y apoyar iniciativas científicas locales.
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};
