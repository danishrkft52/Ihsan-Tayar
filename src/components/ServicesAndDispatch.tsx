import React, { useState } from 'react';
import { MessageCircle, PhoneCall, Wrench } from 'lucide-react';
import { CONTACT, Language, TranslationContent } from '../data/translations';
import { useParallax } from '../hooks/useParallax';
import { SpinningWheelIcon, TyreMascot } from './TyreMascot';

interface ServicesAndDispatchProps {
  lang: Language;
  t: TranslationContent;
}

const SERVICE_IMAGES = {
  tyre: '/src/assets/images/service_tyre_change_1797573215863.jpg',
  battery: '/src/assets/images/service_battery_jump_1797573218061.jpg',
};

const AREA_ETA_MAP: Record<string, string> = {
  'Kepong / Jinjang / Segambut': '15–25',
  'Kuala Lumpur Pusat / Setapak / Air Panas': '15–25',
  'Damansara / Mont Kiara / Hartamas': '20–30',
  'Petaling Jaya / LDP / SS2': '25–35',
  'Subang Jaya / USJ / Sunway': '25–35',
  'Shah Alam / NKVE / Federal Highway': '30–40',
  'Cheras / Ampang / MRR2': '20–35',
  'Puchong / Seri Kembangan / MEX': '25–40',
};

export const ServicesAndDispatch: React.FC<ServicesAndDispatchProps> = ({ lang, t }) => {
  const [selectedIssue, setSelectedIssue] = useState(t.dispatchPlanner.issues[0].id);
  const [selectedArea, setSelectedArea] = useState(t.dispatchPlanner.areas[0]);
  const [selectedVehicle, setSelectedVehicle] = useState(t.dispatchPlanner.vehicles[0]);
  const [notes, setNotes] = useState('');
  const [tyreImgFailed, setTyreImgFailed] = useState(false);
  const [batteryImgFailed, setBatteryImgFailed] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const tyreParallax = useParallax({ speed: 0.12, maxOffset: 28 });
  const batteryParallax = useParallax({ speed: -0.1, maxOffset: 24 });

  const etaRange = AREA_ETA_MAP[selectedArea] || '20–35';

  const handleSelectService = (serviceId: string) => {
    const mapServiceToIssue: Record<string, string> = {
      'flat-tyre': 'puncture',
      'spare-tyre': 'spare',
      inflation: 'air',
      inspection: 'burst',
      battery: 'battery',
      consultation: 'puncture',
    };
    setSelectedIssue(mapServiceToIssue[serviceId] || 'puncture');
    const plannerEl = document.getElementById('dispatch-planner');
    if (plannerEl) {
      plannerEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const issueLabel =
      t.dispatchPlanner.issues.find((item) => item.id === selectedIssue)?.label ||
      t.dispatchPlanner.issues[0].label;
    const cleanNotes = notes.trim() || '-';

    const message =
      lang === 'ms'
        ? [
            '*PERMOHONAN BANTUAN IHSAN TAYAR (24 JAM)*',
            '',
            `*Masalah:* ${issueLabel}`,
            `*Lokasi / Kawasan:* ${selectedArea}`,
            `*Kenderaan:* ${selectedVehicle}`,
            `*Nota Tambahan:* ${cleanNotes}`,
            '',
            '_Saya akan kongsikan pin lokasi (Live Location) selepas mesej ini._',
          ].join('\n')
        : [
            '*IHSAN TAYAR 24H ROADSIDE ASSISTANCE*',
            '',
            `*Issue:* ${issueLabel}`,
            `*Location / Area:* ${selectedArea}`,
            `*Vehicle:* ${selectedVehicle}`,
            `*Landmark / Notes:* ${cleanNotes}`,
            '',
            '_I will share my live location pin right after this message._',
          ].join('\n');

    setSubmittedNotice(true);
    const url = `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="perkhidmatan"
      aria-labelledby="services-heading"
      className="bg-[#151F42] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#88D613]">
              {t.services.eyebrow}
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              {t.services.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              {t.services.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 self-center md:self-end">
            <TyreMascot
              pose="mechanic"
              size="md"
              label={lang === 'ms' ? 'Maskot Mekanik Tayar' : 'Tyre Mechanic Mascot'}
            />
          </div>
        </div>

        {/* Parallax Visual Showcase Strip */}
        <div className="mt-10 grid gap-5 md:grid-cols-12">
          <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#1B2756] md:col-span-7 aspect-16/10">
            {!tyreImgFailed ? (
              <div ref={tyreParallax.ref} style={tyreParallax.style} className="h-[115%] -mt-[7%] w-full">
                <img
                  src={SERVICE_IMAGES.tyre}
                  alt={
                    lang === 'ms'
                      ? 'Juruteknik mengetatkan nat roda tayar menggunakan kunci tork'
                      : 'Technician tightening alloy wheel lug nuts with precision torque wrench'
                  }
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setTyreImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#1B2756]">
                <TyreMascot pose="mechanic" size="lg" />
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101836]/95 via-[#151F42]/35 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-left">
              <div>
                <p className="text-xs font-bold text-[#88D613]">
                  01 · {lang === 'ms' ? 'Peralatan Lengkap Bergerak' : 'Full Mobile Workshop Gear'}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  {lang === 'ms'
                    ? 'Jek Hidraulik, Tampalan Selamat & Tork Tepat'
                    : 'Hydraulic Jacks, Safe Patches & Calibrated Torque'}
                </p>
              </div>
              <SpinningWheelIcon className="h-7 w-7 text-[#88D613] shrink-0" />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#1B2756] md:col-span-5 aspect-16/10 md:aspect-auto">
            {!batteryImgFailed ? (
              <div ref={batteryParallax.ref} style={batteryParallax.style} className="h-[115%] -mt-[7%] w-full">
                <img
                  src={SERVICE_IMAGES.battery}
                  alt={
                    lang === 'ms'
                      ? 'Pemeriksaan voltan bateri dan jumpstart kereta waktu malam'
                      : 'Car battery voltage check and jumpstart assistance at night'
                  }
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setBatteryImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#1B2756]">
                <TyreMascot pose="gauge" size="lg" />
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101836]/95 via-[#151F42]/35 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-left">
              <p className="text-xs font-bold text-[#88D613]">
                05 · {lang === 'ms' ? 'Ujian Voltan & Bateri' : 'Voltage & Battery Rescue'}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-white">
                {lang === 'ms'
                  ? 'Jumpstart Selamat & Tukar Bateri Baharu'
                  : 'ECU-Safe Jumpstart & On-Site Battery Swap'}
              </p>
            </div>
          </div>
        </div>

        {/* 6 Editorial Numbered Service Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#1B2756] p-6 text-center transition-colors hover:border-[#88D613]/60 md:text-left"
            >
              <div>
                <div className="flex items-center justify-center gap-3 md:justify-between">
                  <span className="font-mono-tabular text-sm font-bold text-[#88D613]">
                    {item.num}.
                  </span>
                  <span className="font-mono-tabular text-xs text-slate-300">
                    {item.eta}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => handleSelectService(item.id)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 text-xs font-bold text-[#88D613] transition-colors hover:text-[#9BE726] focus-visible:outline-2 focus-visible:outline-[#88D613] rounded md:justify-start"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  <span>{t.services.dispatchCta}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive WhatsApp Dispatch Builder */}
        <div
          id="dispatch-planner"
          className="mt-14 rounded-xl border border-white/15 bg-[#1B2756] p-6 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="text-center md:text-left lg:col-span-5">
              <div className="flex flex-col items-center gap-3 md:flex-row">
                <TyreMascot pose="gauge" size="sm" />
                <p className="text-xs font-bold tracking-wide text-[#88D613]">
                  {t.dispatchPlanner.eyebrow}
                </p>
              </div>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                {t.dispatchPlanner.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {t.dispatchPlanner.subtitle}
              </p>

              <div className="mt-6 rounded-lg border border-white/15 bg-[#131C40] p-4">
                <p className="text-xs text-slate-300">{t.dispatchPlanner.estimatePrefix}</p>
                <p className="mt-1 font-mono-tabular text-2xl font-bold text-[#88D613]">
                  {etaRange} {t.dispatchPlanner.estimateSuffix}
                </p>
              </div>
            </div>

            <form onSubmit={handleDispatchSubmit} className="space-y-4 text-center md:text-left lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dispatch-issue"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    {t.dispatchPlanner.issueLabel}
                  </label>
                  <select
                    id="dispatch-issue"
                    value={selectedIssue}
                    onChange={(e) => setSelectedIssue(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#131C40] px-3.5 text-sm text-white focus:border-[#88D613] focus:outline-none"
                  >
                    {t.dispatchPlanner.issues.map((issue) => (
                      <option key={issue.id} value={issue.id}>
                        {issue.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dispatch-area"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    {t.dispatchPlanner.areaLabel}
                  </label>
                  <select
                    id="dispatch-area"
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#131C40] px-3.5 text-sm text-white focus:border-[#88D613] focus:outline-none"
                  >
                    {t.dispatchPlanner.areas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dispatch-car"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    {t.dispatchPlanner.carLabel}
                  </label>
                  <select
                    id="dispatch-car"
                    value={selectedVehicle}
                    onChange={(e) => setSelectedVehicle(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#131C40] px-3.5 text-sm text-white focus:border-[#88D613] focus:outline-none"
                  >
                    {t.dispatchPlanner.vehicles.map((veh) => (
                      <option key={veh} value={veh}>
                        {veh}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dispatch-notes"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    {t.dispatchPlanner.notesLabel}
                  </label>
                  <input
                    id="dispatch-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.dispatchPlanner.notesPlaceholder}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#131C40] px-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#88D613] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 md:justify-start">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#88D613] px-5 py-2.5 text-sm font-bold text-[#0D142B] whitespace-nowrap transition-transform duration-150 hover:bg-[#9BE726] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#88D613]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.dispatchPlanner.submitWhatsapp}</span>
                </button>

                <a
                  href={`tel:${CONTACT.primaryPhoneTel}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#131C40] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#88D613] hover:text-[#88D613]"
                >
                  <PhoneCall className="h-4 w-4 text-[#88D613]" />
                  <span>{t.dispatchPlanner.callInstead}</span>
                </a>
              </div>

              {submittedNotice && (
                <p className="text-xs text-[#88D613]" role="status">
                  {lang === 'ms'
                    ? 'Pautan WhatsApp dispatch telah dibuka dengan butiran anda.'
                    : 'WhatsApp dispatch draft opened with your breakdown details.'}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
