'use client';

import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Calendar,
  Navigation,
  Package,
  Truck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  User,
} from 'lucide-react';

interface SheetDbShipment {
  tracking_code?: string;
  client?: string;
  origin?: string;
  origen?: string;
  destination?: string;
  desti?: string;
  destino?: string;
  eta?: string;
  data_prevista?: string;
  location?: string;
  ubicacio_actual?: string;
  ubicacion?: string;
  status?: string;
  estat?: string;
  estado?: string;
}

interface TrackingPageProps {
  onBackToStore?: () => void;
}

function getTimelineMetrics(rawStatus?: string): {
  label: string;
  percentage: number;
  barClass: string;
  badgeClass: string;
  stepIndex: number;
} {
  const normalized = (rawStatus || '').trim().toLowerCase();

  if (normalized.includes('lliurat') || normalized.includes('entregado') || normalized.includes('delivered')) {
    return {
      label: rawStatus || 'Lliurat',
      percentage: 100,
      barClass: 'bg-emerald-500',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      stepIndex: 2,
    };
  }

  if (
    normalized.includes('trànsit') ||
    normalized.includes('transit') ||
    normalized.includes('arrriving') ||
    normalized.includes('arriving') ||
    normalized.includes('camí')
  ) {
    return {
      label: rawStatus || 'En trànsit',
      percentage: 50,
      barClass: 'bg-sky-600',
      badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
      stepIndex: 1,
    };
  }

  // Default / "En magatzem" -> 10%
  return {
    label: rawStatus || 'En magatzem',
    percentage: 10,
    barClass: 'bg-amber-500',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    stepIndex: 0,
  };
}

export default function TrackingPage({ onBackToStore }: TrackingPageProps) {
  const [trackingCode, setTrackingCode] = useState('');
  const [shipment, setShipment] = useState<SheetDbShipment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = trackingCode.trim();
    if (!cleaned) return;

    setIsLoading(true);
    setError(null);
    setShipment(null);

    try {
      const response = await fetch(
        `https://sheetdb.io/api/v1/eyhmym314noic/search?tracking_code=${encodeURIComponent(cleaned)}`
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        setShipment(data[0]);
      } else {
        setError('Codi no trobat');
      }
    } catch {
      setError('Codi no trobat');
    } finally {
      setIsLoading(false);
    }
  };

  const timeline = shipment
    ? getTimelineMetrics(shipment.status || shipment.estat || shipment.estado)
    : null;

  const originVal = shipment?.origin || shipment?.origen || '—';
  const destinationVal = shipment?.destination || shipment?.desti || shipment?.destino || '—';
  const etaVal = shipment?.eta || shipment?.data_prevista || '—';
  const locationVal = shipment?.location || shipment?.ubicacio_actual || shipment?.ubicacion || '—';

  return (
    <section className="py-12 sm:py-20 bg-white/62 backdrop-blur-[6px] min-h-[76vh] border-b border-slate-200/80 transition-colors duration-700">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        {onBackToStore && (
          <div>
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white/90 px-3.5 py-2 rounded-lg border border-slate-200 shadow-2xs cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Tornar a la botiga</span>
            </button>
          </div>
        )}

        {/* Cercador */}
        <div className="bg-white/95 rounded-2xl border border-slate-200/90 shadow-lg p-6 sm:p-10 space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              Localitza el teu enviament
            </h1>
            <p className="text-sm text-slate-600">
              Introdueix el codi de seguiment de la teva comanda per consultar-ne l&apos;estat en temps real.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Escriu el codi (ex: tm-01, tm-02, tm-03)..."
                aria-label="Codi de seguiment"
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !trackingCode.trim()}
              className="px-6 py-3 rounded-xl text-sm font-semibold flag-accent-btn disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer shrink-0"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Cercant...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Cercar</span>
                </>
              )}
            </button>
          </form>

          {/* Error vermell */}
          {error && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-center gap-2.5"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Targeta de Resultats */}
        {shipment && timeline && (
          <div className="bg-white/95 rounded-2xl border border-slate-200/90 shadow-xl p-6 sm:p-8 space-y-8 animate-in fade-in duration-300">
            {/* Capçalera del resultat */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                  Codi d&apos;enviament
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-mono text-2xl font-bold text-slate-900">
                    {shipment.tracking_code || trackingCode.trim()}
                  </h2>
                  {shipment.client && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                      <User className="w-3.5 h-3.5 text-slate-500" />
                      {shipment.client}
                    </span>
                  )}
                </div>
              </div>

              <span
                className={`inline-flex items-center self-start sm:self-auto px-3.5 py-1.5 rounded-lg text-xs font-bold border ${timeline.badgeClass}`}
              >
                {timeline.label} · {timeline.percentage}%
              </span>
            </div>

            {/* Barra de Progrés Visual (Timeline) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span>Progrés de l&apos;enviament</span>
                <span className="font-mono text-slate-900">{timeline.percentage}%</span>
              </div>

              {/* Barra horitzontal de progrés */}
              <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80 p-0.5">
                <div
                  style={{ width: `${timeline.percentage}%` }}
                  className={`h-full rounded-full transition-all duration-700 ease-out ${timeline.barClass}`}
                />
              </div>

              {/* Fites del Timeline */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  { label: 'En magatzem', pct: '10%', icon: Package, idx: 0 },
                  { label: 'En trànsit', pct: '50%', icon: Truck, idx: 1 },
                  { label: 'Lliurat', pct: '100%', icon: CheckCircle2, idx: 2 },
                ].map((step) => {
                  const Icon = step.icon;
                  const isReached = timeline.stepIndex >= step.idx;
                  const activeColor =
                    timeline.percentage === 100
                      ? 'text-emerald-700'
                      : timeline.percentage === 50
                      ? 'text-sky-700'
                      : 'text-amber-700';

                  return (
                    <div
                      key={step.label}
                      className={`flex flex-col sm:flex-row sm:items-center gap-1.5 p-2.5 rounded-xl border text-xs ${
                        isReached
                          ? 'bg-slate-50 border-slate-200 text-slate-900 font-semibold'
                          : 'bg-white border-slate-100 text-slate-400'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isReached ? activeColor : 'text-slate-300'}`} />
                      <div className="min-w-0">
                        <span className="block truncate">{step.label}</span>
                        <span className="text-[10px] font-mono opacity-75">{step.pct}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Graella de Dades de l'Enviament */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 flag-accent-text" />
                  <span>Origen</span>
                </span>
                <p className="text-base font-bold text-slate-900">{originVal}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 flag-accent-text" />
                  <span>Destí</span>
                </span>
                <p className="text-base font-bold text-slate-900">{destinationVal}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 flag-accent-text" />
                  <span>Data prevista (ETA)</span>
                </span>
                <p className="text-base font-bold text-slate-900 font-mono">{etaVal}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 flag-accent-text" />
                  <span>Ubicació actual</span>
                </span>
                <p className="text-base font-bold text-slate-900">{locationVal}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
