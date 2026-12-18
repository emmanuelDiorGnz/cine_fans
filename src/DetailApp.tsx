import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Film, MonitorPlay } from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PosterCard } from './components/PosterCard';
import { PosterVisual } from './components/PosterVisual';
import { PWAInstallButton } from './components/PWAInstallButton';
import { CATALOG_TITLES, getTitleById, PLATFORMS } from './data/catalog';

type OfferFilter = 'all' | 'subscription' | 'transactional';

export default function DetailApp() {
  const [offerFilter, setOfferFilter] = useState<OfferFilter>('all');

  const item = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return getTitleById(params.get('id'));
  }, []);

  useEffect(() => {
    document.title = `${item.title} — Dónde ver y precios | CINE FANS`;
  }, [item.title]);

  const filteredOffers = useMemo(() => {
    return item.platforms.filter((offer) => {
      if (offerFilter === 'subscription') {
        return offer.availabilityType !== 'Alquiler / Compra digital';
      }
      if (offerFilter === 'transactional') {
        return offer.availabilityType === 'Alquiler / Compra digital';
      }
      return true;
    });
  }, [item.platforms, offerFilter]);

  const relatedTitles = useMemo(() => {
    return CATALOG_TITLES.filter(
      (candidate) =>
        candidate.id !== item.id &&
        (candidate.category === item.category || candidate.tags.includes(item.category)),
    ).slice(0, 3);
  }, [item]);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <Header currentPage="detail" />

      <main className="mx-auto max-w-[1200px] px-6 py-10">
        {/* Back Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#27272A] pb-5">
          <a
            href="./index.html"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D4D4D8] transition-colors hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver a CINE FANS</span>
          </a>

          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <span>{item.type === 'pelicula' ? 'Película' : 'Serie'}</span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.year}</span>
          </div>
        </div>

        {/* Hero Title & Poster Split */}
        <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <PosterVisual item={item} priority />
          </div>

          <div className="flex flex-col justify-between lg:col-span-8">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#F2B705]">
                {item.type === 'pelicula' ? 'Ficha de película' : 'Ficha de serie'}
              </p>

              <h1 className="mt-3 font-display text-4xl leading-tight font-bold tracking-tight text-balance text-[#F4F4F5] sm:text-5xl">
                {item.title}
              </h1>

              <p className="mt-2 text-base text-[#A1A1AA]">
                Título original: <span className="italic text-[#D4D4D8]">{item.originalTitle}</span>
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#27272A] py-5 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-[#A1A1AA]">{item.directorRole}</p>
                  <p className="mt-1 text-sm font-semibold text-[#F4F4F5]">{item.director}</p>
                </div>
                <div>
                  <p className="text-xs text-[#A1A1AA]">Año de estreno</p>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#F4F4F5]">
                    {item.year}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#A1A1AA]">
                    {item.type === 'pelicula' ? 'Duración' : 'Formato'}
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#F4F4F5]">
                    {item.durationOrSeasons}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#A1A1AA]">País</p>
                  <p className="mt-1 text-sm font-semibold text-[#F4F4F5]">{item.country}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h2 className="text-sm font-semibold tracking-wide text-[#F4F4F5]">Sinopsis</h2>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#D4D4D8]">
                    {item.synopsis}
                  </p>
                </div>

                <div className="rounded-xl border border-[#27272A] bg-[#121215] p-5">
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#F2B705]">
                    Nota editorial CINE FANS
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">{item.curatorialNote}</p>
                </div>
              </div>
            </div>

            {/* Quick jump CTA */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#plataformas"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#FACC15]"
              >
                <MonitorPlay className="h-4 w-4" aria-hidden="true" />
                <span>Ver todas las plataformas ({item.platforms.length})</span>
              </a>
              <PWAInstallButton />
              <span className="text-xs text-[#A1A1AA]">
                Géneros: {item.tags.join(' · ')}
              </span>
            </div>
          </div>
        </section>

        {/* Platforms & Subscription Pricing Section */}
        <section id="plataformas" className="scroll-mt-24 pt-16">
          <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#27272A] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#F2B705]">
                Suscripciones y enlaces oficiales
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                Dónde ver {item.title}
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Todas las plataformas disponibles con sus precios de suscripción mensual, anual y enlace
                directo para darte de alta.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar modalidad de acceso"
              className="inline-flex self-start rounded-lg border border-[#27272A] bg-[#121215] p-1"
            >
              {(
                [
                  { id: 'all', label: `Todas (${item.platforms.length})` },
                  { id: 'subscription', label: 'En suscripción' },
                  { id: 'transactional', label: 'Alquiler / Compra' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setOfferFilter(tab.id)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    offerFilter === tab.id
                      ? 'bg-[#F2B705] text-[#09090B] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredOffers.length > 0 ? (
            <div className="space-y-6">
              {filteredOffers.map((offer) => {
                const platform = PLATFORMS[offer.platformId];
                if (!platform) return null;

                return (
                  <article
                    key={platform.id}
                    className="rounded-2xl border border-[#27272A] bg-[#121215] p-6 sm:p-7"
                  >
                    {/* Platform Card Header */}
                    <div className="flex flex-col justify-between gap-5 border-b border-[#27272A] pb-6 md:flex-row md:items-center">
                      <div className="flex items-start gap-4">
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#27272A] bg-[#09090B] font-mono text-sm font-bold tracking-wider"
                          style={{ color: platform.accentColor }}
                        >
                          {platform.shortCode}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-2xl font-semibold text-[#F4F4F5]">
                              {platform.name}
                            </h3>
                            <span className="text-xs text-[#A1A1AA]">·</span>
                            <span
                              className={`text-xs font-medium ${
                                offer.availabilityType === 'Alquiler / Compra digital'
                                  ? 'text-[#D4D4D8]'
                                  : 'text-[#F2B705]'
                              }`}
                            >
                              {offer.availabilityType}
                            </span>
                          </div>

                          <p className="mt-1 text-sm text-[#A1A1AA]">{platform.tagline}</p>

                          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#D4D4D8]">
                            <span>{offer.audioQuality}</span>
                            <span aria-hidden="true">·</span>
                            <span>{offer.languages}</span>
                            {offer.extraCostNote && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono text-[#F2B705]">{offer.extraCostNote}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <a
                        href={platform.subscribeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F2B705] px-5 py-3 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#FACC15] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                      >
                        <span>Suscribirse en {platform.name}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>

                    {/* All Subscription Plans: Monthly + Annual */}
                    <div className="mt-6">
                      <p className="mb-3 text-xs font-medium tracking-[0.14em] uppercase text-[#A1A1AA]">
                        Planes de suscripción disponibles en {platform.name}
                      </p>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {platform.plans.map((plan) => (
                          <div
                            key={plan.planName}
                            className="flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#09090B] p-4"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-sm font-semibold text-[#F4F4F5]">{plan.planName}</h4>
                                <Check className="h-4 w-4 shrink-0 text-[#F2B705]" aria-hidden="true" />
                              </div>

                              <div className="mt-4 space-y-2 border-t border-[#27272A] pt-3">
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-xs text-[#A1A1AA]">Precio al mes</span>
                                  <span className="font-mono text-base font-semibold tabular-nums text-[#F4F4F5]">
                                    {plan.monthlyPrice}
                                  </span>
                                </div>

                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-xs text-[#A1A1AA]">Precio al año</span>
                                  <span className="font-mono text-sm font-medium tabular-nums text-[#F2B705]">
                                    {plan.annualPrice}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="mt-4 border-t border-[#27272A] pt-3 text-xs text-[#A1A1AA] space-y-1">
                              <p className="text-[#D4D4D8]">{plan.annualSavingNote}</p>
                              <p>
                                {plan.quality} · {plan.screens}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#27272A] bg-[#121215] px-6 py-12 text-center">
              <Film className="mx-auto h-6 w-6 text-[#A1A1AA]" aria-hidden="true" />
              <p className="mt-3 text-base font-medium text-[#F4F4F5]">
                No hay opciones bajo esta modalidad concreta para este título.
              </p>
              <button
                type="button"
                onClick={() => setOfferFilter('all')}
                className="mt-4 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#09090B] cursor-pointer"
              >
                Ver todas las plataformas
              </button>
            </div>
          )}
        </section>

        {/* Quick Side-by-Side Comparison Table */}
        <section className="mt-14">
          <div className="mb-5">
            <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
              Tabla comparativa rápida
            </h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Tarifas de entrada mensual y anual de cada plataforma donde aparece {item.title}.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#27272A] bg-[#121215]">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#27272A] text-xs font-medium text-[#A1A1AA]">
                  <th className="px-5 py-4">Plataforma</th>
                  <th className="px-5 py-4">Modalidad</th>
                  <th className="px-5 py-4">Suscripción mensual</th>
                  <th className="px-5 py-4">Suscripción anual</th>
                  <th className="px-5 py-4 text-right">Acceso directo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272A]">
                {item.platforms.map((offer) => {
                  const platform = PLATFORMS[offer.platformId];
                  const basePlan = platform.plans[0];
                  return (
                    <tr key={platform.id} className="hover:bg-white/[0.02]">
                      <td className="px-5 py-4 font-semibold text-[#F4F4F5]">{platform.name}</td>
                      <td className="px-5 py-4 text-[#D4D4D8]">
                        {offer.availabilityType}
                        {offer.extraCostNote ? ` (${offer.extraCostNote})` : ''}
                      </td>
                      <td className="px-5 py-4 font-mono tabular-nums text-[#F4F4F5]">
                        Desde {basePlan.monthlyPrice}
                      </td>
                      <td className="px-5 py-4 font-mono tabular-nums text-[#F2B705]">
                        {basePlan.annualPrice}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <a
                          href={platform.subscribeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-[#F2B705] hover:underline whitespace-nowrap"
                        >
                          <span>Ir a {platform.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Related Titles */}
        {relatedTitles.length > 0 && (
          <section className="mt-16 border-t border-[#27272A] pt-12">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#F2B705]">
                  Recomendaciones afines
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#F4F4F5]">
                  Más títulos en {item.category}
                </h2>
              </div>
              <a
                href={`./index.html?categoria=${encodeURIComponent(item.category)}#catalogo`}
                className="text-sm font-medium text-[#D4D4D8] hover:text-[#F2B705] whitespace-nowrap"
              >
                Ver categoría completa →
              </a>
            </div>

            <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTitles.map((rel) => (
                <PosterCard key={rel.id} item={rel} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <OfflineIndicator />
    </div>
  );
}
