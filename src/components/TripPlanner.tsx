import React, { useState } from 'react';
import { Calculator, ShieldCheck, Sparkles, FileText, Compass, Info, CheckCircle2, Download } from 'lucide-react';

export default function TripPlanner() {
  const [region, setRegion] = useState('everest');
  const [nationality, setNationality] = useState<'non-saarc' | 'saarc'>('non-saarc');
  const [hasGuide, setHasGuide] = useState(true);
  const [durationDays, setDurationDays] = useState(12);

  // Region Data
  const regionConfig: Record<string, {
    name: string;
    parkPermitUSD: number;
    saarcParkUSD: number;
    timsUSD: number;
    restrictedDailyUSD?: number;
    mandatoryGuide: boolean;
    requiredDocuments: string[];
    packingTips: string[];
  }> = {
    everest: {
      name: 'Everest Base Camp / Khumbu',
      parkPermitUSD: 30, // Sagarmatha National Park
      saarcParkUSD: 15,
      timsUSD: 20,
      mandatoryGuide: true,
      requiredDocuments: ['Pasport Copy (6 months validity)', 'Passport Size Photos (2)', 'Travel Insurance with Helicopter Evacuation', 'Local Khumbu Entrance Fee'],
      packingTips: ['Thermal base layers (-15°C rated)', 'Down jacket (-20°C)', 'Sturdy waterproof trekking boots', 'Water purification tablets', 'UV Sun protection (SPF 50+)'],
    },
    annapurna: {
      name: 'Annapurna Circuit / Sanctuary',
      parkPermitUSD: 30, // ACAP
      saarcParkUSD: 10,
      timsUSD: 20,
      mandatoryGuide: true,
      requiredDocuments: ['Passport Copy', '2 Passport Photos', 'ACAP Permit', 'TIMS Card'],
      packingTips: ['Layered clothing', 'Trekking poles', 'Microspikes for Thorong La Pass', 'First aid kit with Diamox'],
    },
    langtang: {
      name: 'Langtang Valley & Gosainkunda',
      parkPermitUSD: 30,
      saarcParkUSD: 10,
      timsUSD: 20,
      mandatoryGuide: true,
      requiredDocuments: ['Passport Copy', '2 Passport Photos', 'Langtang National Park Permit', 'TIMS Card'],
      packingTips: ['Warm fleece layers', 'Rain poncho', 'Headlamp with extra batteries', 'Refillable water bottle'],
    },
    mustang: {
      name: 'Upper Mustang (Restricted Area)',
      parkPermitUSD: 30,
      saarcParkUSD: 15,
      timsUSD: 20,
      restrictedDailyUSD: 50, // $500 for first 10 days ($50/day)
      mandatoryGuide: true,
      requiredDocuments: ['Restricted Area Permit (RAP)', 'Minimum 2 Trekking Partners', 'Registered Government Guide', 'ACAP Permit'],
      packingTips: ['Windproof jacket & pants (dusty winds)', 'Buff/Bandana for dust', 'Lip balm & heavy moisturizer', 'High altitude gear'],
    },
    chitwan: {
      name: 'Chitwan Wildlife & Jungle',
      parkPermitUSD: 17,
      saarcParkUSD: 8,
      timsUSD: 0, // No TIMS
      mandatoryGuide: false,
      requiredDocuments: ['National Park Entry Pass', 'Identity Card / Passport'],
      packingTips: ['Neutral color clothing (khaki/green)', 'Mosquito repellent spray', 'Binoculars for bird watching', 'Light breathable cotton outfits'],
    },
  };

  const selected = regionConfig[region] || regionConfig.everest;

  // Calculation
  const parkFee = nationality === 'saarc' ? selected.saarcParkUSD : selected.parkPermitUSD;
  const timsFee = selected.timsUSD;
  const restrictedFee = selected.restrictedDailyUSD ? selected.restrictedDailyUSD * durationDays : 0;
  const totalPermitFeeUSD = parkFee + timsFee + restrictedFee;

  return (
    <section id="planner" className="py-20 bg-gradient-to-b from-gray-900 via-crimson-950 to-gray-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-crimson-800/60 text-amber-300 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-crimson-600/40 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Interactive Permit & Cost Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
            Plan Your Trek & Permit Requirements
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Estimate official government permit fees (TIMS, ACAP, National Park & Restricted Area Permits) and get customized travel requirements instantly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Form Configuration Inputs */}
          <div className="lg:col-span-6 bg-white/5 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 pb-3 border-b border-white/10">
              <Calculator className="w-5 h-5 text-crimson-400" />
              <span>1. Select Trekking / Travel Details</span>
            </h3>

            {/* Region Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                Trekking Region / Destination
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full bg-gray-800/90 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-crimson-500"
              >
                <option value="everest">Everest Base Camp & Solukhumbu</option>
                <option value="annapurna">Annapurna Circuit & Sanctuary</option>
                <option value="langtang">Langtang Valley & Gosainkunda</option>
                <option value="mustang">Upper Mustang (Restricted Zone)</option>
                <option value="chitwan">Chitwan National Park Jungle Safari</option>
              </select>
            </div>

            {/* Traveler Nationality */}
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                Traveler Citizenship / Origin
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setNationality('non-saarc')}
                  className={`p-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                    nationality === 'non-saarc'
                      ? 'bg-crimson-600 border-crimson-400 text-white shadow-md'
                      : 'bg-gray-800/60 border-gray-700 text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  International (Non-SAARC)
                </button>
                <button
                  type="button"
                  onClick={() => setNationality('saarc')}
                  className={`p-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                    nationality === 'saarc'
                      ? 'bg-crimson-600 border-crimson-400 text-white shadow-md'
                      : 'bg-gray-800/60 border-gray-700 text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  SAARC Countries
                </button>
              </div>
            </div>

            {/* Duration Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                  Planned Trekking Duration
                </label>
                <span className="text-sm font-extrabold text-amber-300 bg-amber-950/60 px-2.5 py-0.5 rounded border border-amber-500/30">
                  {durationDays} Days
                </span>
              </div>
              <input
                type="range"
                min="3"
                max="30"
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="w-full accent-crimson-500 bg-gray-700 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-mono">
                <span>3 Days</span>
                <span>15 Days</span>
                <span>30 Days</span>
              </div>
            </div>

            {/* Certified Guide Requirement Toggle */}
            <div className="p-4 bg-gray-800/40 rounded-2xl border border-gray-700/60 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Licensed Government Guide</span>
                <span className="text-[11px] text-gray-400">Mandatory for foreign trekkers in Nepal since 2023</span>
              </div>
              <input
                type="checkbox"
                checked={hasGuide}
                onChange={(e) => setHasGuide(e.target.checked)}
                className="w-5 h-5 text-crimson-600 bg-gray-700 border-gray-600 rounded focus:ring-crimson-500"
              />
            </div>
          </div>

          {/* Breakdown & Output Estimate */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-gradient-to-br from-gray-800/90 via-gray-900 to-crimson-950 p-6 sm:p-8 rounded-3xl border border-crimson-500/30 shadow-2xl">
              <h3 className="text-xs font-extrabold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Estimated Official Permit Breakdown</span>
              </h3>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
                {selected.name}
              </div>

              {/* Breakdown List */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center py-2.5 border-b border-white/10 text-xs sm:text-sm">
                  <span className="text-gray-300">National Park / Conservation Permit (ACAP/SNP)</span>
                  <span className="font-bold text-white">${parkFee} USD</span>
                </div>

                {timsFee > 0 && (
                  <div className="flex justify-between items-center py-2.5 border-b border-white/10 text-xs sm:text-sm">
                    <span className="text-gray-300">TIMS (Trekking Information Management System)</span>
                    <span className="font-bold text-white">${timsFee} USD</span>
                  </div>
                )}

                {restrictedFee > 0 && (
                  <div className="flex justify-between items-center py-2.5 border-b border-white/10 text-xs sm:text-sm">
                    <span className="text-gray-300">Restricted Area Permit ({durationDays} days @ $50/day)</span>
                    <span className="font-bold text-amber-300">${restrictedFee} USD</span>
                  </div>
                )}

                <div className="flex justify-between items-center pt-3 text-base sm:text-lg font-extrabold text-amber-300">
                  <span>Total Estimated Official Fees</span>
                  <span className="text-2xl sm:text-3xl text-amber-300 font-black">${totalPermitFeeUSD} USD</span>
                </div>
              </div>

              {/* Required Documents Checklist */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-crimson-400" />
                  <span>Required Documents To Carry</span>
                </h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {selected.requiredDocuments.map((doc, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-300 bg-black/20 p-2 rounded-lg">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Packing Advisory */}
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10">
              <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-amber-400" />
                <span>Essential Gear Advisory for {selected.name}</span>
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2 text-xs text-gray-300">
                {selected.packingTips.map((tip, idx) => (
                  <li key={idx} className="flex items-center gap-2 bg-gray-800/40 p-2 rounded-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-crimson-400 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
