import { useState } from 'react';
import { ArrowRight, Check, Building2, Leaf, Ruler, TrendingDown } from 'lucide-react';
import { CATALOG_ITEMS } from '../data/binovaData';
import { BagLineItem } from './ProcurementDrawer';

interface DeveloperImpactStudioProps {
  onApplyBundle: (bundleItems: BagLineItem[]) => void;
}

type ProjectType = 'condo' | 'township' | 'mixed';
type PrecinctView = 'conventional' | 'binova';

const PROJECT_TYPES: { id: ProjectType; label: string; densityNote: string; homesPerStation: number }[] = [
  {
    id: 'condo',
    label: 'High-Rise Condo',
    densityNote: '1 kiosk station per 320 units at podium / drop-off zone',
    homesPerStation: 320,
  },
  {
    id: 'township',
    label: 'Landed Eco-Township',
    densityNote: '1 kiosk station per 280 homes across neighbourhood parks',
    homesPerStation: 280,
  },
  {
    id: 'mixed',
    label: 'Mixed-Use Precinct',
    densityNote: '1 kiosk station per 250 equivalent units (retail + residential)',
    homesPerStation: 250,
  },
];

const COMPARISON_DATA: Record<
  PrecinctView,
  {
    headline: string;
    summary: string;
    points: { title: string; metric: string; detail: string }[];
  }
> = {
  conventional: {
    headline: 'Conventional Refuse Chambers & Truck Fleet',
    summary:
      'Street-level bin rooms consume prime ground footprint, introduce leachate odour during buyer showings, and expose the JMB to rising diesel haulage fees.',
    points: [
      {
        title: 'Ground Space Lost to Bin Houses',
        metric: '45–120 m² per block',
        detail: 'Requires dedicated truck turning radii, odour buffers, and washdown bays.',
      },
      {
        title: 'Heavy Truck Congestion & Noise',
        metric: 'Daily diesel collections',
        detail: 'Early-morning compactor trucks disrupt residents and wear internal roads.',
      },
      {
        title: 'Low Diversion & Zero ESG Differentiation',
        metric: '25–35% recycling rate',
        detail: 'Mixed bins limit GBI / GreenRE waste innovation credits and ESG marketing.',
      },
      {
        title: 'Rising JMB Operating Burden',
        metric: 'RM 140k–180k / 10k homes',
        detail: 'Labour-intensive bin washing, pest control, and escalating haulage tariffs.',
      },
    ],
  },
  binova: {
    headline: 'BINOVA Underground Eco-Precinct Advantage',
    summary:
      'Sealed pneumatic chutes, UV-C sanitization, and underground buffer lines turn waste infrastructure into a clean architectural selling point that boosts buyer confidence.',
    points: [
      {
        title: 'Prime Amenity & Landscape Space Reclaimed',
        metric: 'Up to 70% smaller surface footprint',
        detail: 'Compact stainless kiosk replaces bulky refuse rooms near drop-off plazas.',
      },
      {
        title: 'Quiet, Truck-Free Residential Streets',
        metric: '80–90% fewer truck trips',
        detail: 'Scheduled pneumatic suction moves waste underground to the Recovery Centre.',
      },
      {
        title: 'Higher Green Certification & Buyer Appeal',
        metric: '60–82% recycling rate',
        detail: 'Supports GBI / GreenRE green-financing eligibility and resident QR fee rebates.',
      },
      {
        title: 'Competitive Monthly Maintenance PSF',
        metric: '25–35% lower annual OpEx',
        detail: 'Automated shredders, UV-C hygiene, and predictive alerts lower JMB costs.',
      },
    ],
  },
};

export default function DeveloperImpactStudio({ onApplyBundle }: DeveloperImpactStudioProps) {
  const [precinctView, setPrecinctView] = useState<PrecinctView>('binova');
  const [projectType, setProjectType] = useState<ProjectType>('township');
  const [unitsCount, setUnitsCount] = useState<number>(1200);
  const [includeOptical, setIncludeOptical] = useState<boolean>(true);
  const [includeSolar, setIncludeSolar] = useState<boolean>(true);
  const [includeBioPod, setIncludeBioPod] = useState<boolean>(false);
  const [includePortal, setIncludePortal] = useState<boolean>(true);

  const selectedProject =
    PROJECT_TYPES.find((item) => item.id === projectType) ?? PROJECT_TYPES[1];

  const stationCount = Math.max(1, Math.ceil(unitsCount / selectedProject.homesPerStation));
  const bioNodes = Math.max(1, Math.ceil(stationCount / 3));
  const portalLicenses = Math.max(1, Math.ceil(unitsCount / 1000));

  const coreStation = CATALOG_ITEMS[0];
  const opticalKit = CATALOG_ITEMS[1];
  const solarKit = CATALOG_ITEMS[2];
  const bioPod = CATALOG_ITEMS[3];
  const esgPortal = CATALOG_ITEMS[4];

  const totalCapexRM =
    stationCount * coreStation.priceRM +
    (includeOptical ? stationCount * opticalKit.priceRM : 0) +
    (includeSolar ? stationCount * solarKit.priceRM : 0) +
    (includeBioPod ? bioNodes * bioPod.priceRM : 0) +
    (includePortal ? portalLicenses * esgPortal.priceRM : 0);

  // Land reclaimed from replacing large concrete refuse chambers (~38 m2 net saved per station zone)
  const reclaimedSqm = stationCount * 38;
  // Illustrative developer value of reclaimed prime GFA / landscaped plaza utility (~RM 4,800/m2)
  const reclaimedLandValueRM = reclaimedSqm * 4800;

  // Annual JMB OpEx savings scaled from 10,000-home baseline (RM 40k base savings, up to RM 66k with Solar + AI)
  const annualSavingsPer10k =
    40000 + (includeSolar ? 16000 : 0) + (includeOptical ? 10000 : 0);
  const fiveYearOpexSavedRM = Math.round(((unitsCount / 10000) * annualSavingsPer10k) * 5);

  // Annual CO2 reduction from configured modules
  const annualCo2Tonnes =
    stationCount * coreStation.annualCo2SavingsTonnes +
    (includeOptical ? stationCount * opticalKit.annualCo2SavingsTonnes : 0) +
    (includeSolar ? stationCount * solarKit.annualCo2SavingsTonnes : 0) +
    (includeBioPod ? bioNodes * bioPod.annualCo2SavingsTonnes : 0) +
    (includePortal ? portalLicenses * esgPortal.annualCo2SavingsTonnes : 0);

  const greenCreditsUnlocked =
    4 +
    (includeOptical ? 2 : 0) +
    (includeSolar ? 3 : 0) +
    (includeBioPod ? 2 : 0) +
    (includePortal ? 2 : 0);

  const handleLoadBundle = () => {
    const bundle: BagLineItem[] = [{ item: coreStation, quantity: stationCount }];
    if (includeOptical) bundle.push({ item: opticalKit, quantity: stationCount });
    if (includeSolar) bundle.push({ item: solarKit, quantity: stationCount });
    if (includeBioPod) bundle.push({ item: bioPod, quantity: bioNodes });
    if (includePortal) bundle.push({ item: esgPortal, quantity: portalLicenses });
    onApplyBundle(bundle);
  };

  const activeComparison = COMPARISON_DATA[precinctView];

  return (
    <section
      id="developer-studio"
      className="py-16 lg:py-24 bg-white border-b border-[#DCE4E0] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#15803D] mb-2">
            Developer Value Studio &amp; Project Configurator
          </p>
          <h2
            className="font-display font-bold tracking-tight text-[#111E1A] mb-3"
            style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.25rem)', textWrap: 'balance' }}
          >
            Turn waste infrastructure into a stronger sales proposition
          </h2>
          <p className="text-base text-[#4A5D57] leading-relaxed">
            Compare conventional refuse chambers against a BINOVA precinct, then size the exact
            hardware and 5-year innovation bundle for your upcoming development in one click.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Before vs After Precinct Comparison */}
          <div className="lg:col-span-5 border border-[#DCE4E0] rounded-xl bg-[#F7F9F8] p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h3 className="font-display text-lg font-bold text-[#111E1A]">
                  Precinct Buyer Experience
                </h3>
                <div className="inline-flex items-center gap-1 p-1 bg-[#EAEFED] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setPrecinctView('conventional')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      precinctView === 'conventional'
                        ? 'bg-white text-[#111E1A] shadow-xs'
                        : 'text-[#4A5D57] hover:text-[#111E1A]'
                    }`}
                  >
                    Conventional
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrecinctView('binova')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      precinctView === 'binova'
                        ? 'bg-[#15803D] text-white shadow-xs'
                        : 'text-[#4A5D57] hover:text-[#111E1A]'
                    }`}
                  >
                    With BINOVA
                  </button>
                </div>
              </div>

              <div className="mb-5">
                <h4 className="font-display text-base font-bold text-[#111E1A] mb-1.5">
                  {activeComparison.headline}
                </h4>
                <p className="text-sm text-[#4A5D57] leading-relaxed">
                  {activeComparison.summary}
                </p>
              </div>

              <div className="space-y-3">
                {activeComparison.points.map((pt) => (
                  <div
                    key={pt.title}
                    className="bg-white border border-[#DCE4E0] rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-[#111E1A]">{pt.title}</span>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums whitespace-nowrap ${
                          precinctView === 'binova' ? 'text-[#15803D]' : 'text-[#4A5D57]'
                        }`}
                      >
                        {pt.metric}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A5D57] leading-relaxed">{pt.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#DCE4E0] text-xs text-[#4A5D57]">
              Clean drop-off plazas and odour-free walkways raise show-unit conversion during
              launch weekends and VP handover.
            </div>
          </div>

          {/* Right: Interactive Developer Project Bundle Configurator */}
          <div className="lg:col-span-7 border border-[#DCE4E0] rounded-xl bg-[#F7F9F8] p-6 lg:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h3 className="font-display text-xl font-bold text-[#111E1A]">
                  Interactive Development Configurator
                </h3>
                <span className="font-mono text-xs text-[#15803D] font-semibold">
                  Instant Tender Sizing
                </span>
              </div>

              {/* Step 1: Development Type */}
              <div className="mb-5">
                <div className="text-xs font-semibold text-[#111E1A] mb-2">
                  1. Select Development Typology
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {PROJECT_TYPES.map((pt) => {
                    const active = projectType === pt.id;
                    return (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => setProjectType(pt.id)}
                        className={`px-3.5 py-2.5 text-xs font-semibold rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#111E1A] text-white border-[#111E1A]'
                            : 'bg-white text-[#111E1A] border-[#DCE4E0] hover:border-[#15803D]'
                        }`}
                      >
                        {pt.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#4A5D57] mt-1.5">{selectedProject.densityNote}</p>
              </div>

              {/* Step 2: Residential Unit Count */}
              <div className="mb-5 p-4 bg-white border border-[#DCE4E0] rounded-lg">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <label htmlFor="dev-units-slider" className="text-xs font-semibold text-[#111E1A]">
                    2. Total Planned Units / Homes
                  </label>
                  <span className="font-mono text-base font-bold text-[#15803D] tabular-nums">
                    {unitsCount.toLocaleString('en-MY')} units
                  </span>
                </div>
                <input
                  id="dev-units-slider"
                  type="range"
                  min={300}
                  max={5000}
                  step={100}
                  value={unitsCount}
                  onChange={(e) => setUnitsCount(Number(e.target.value))}
                  className="w-full accent-[#15803D] cursor-pointer"
                />
                <div className="flex justify-between text-xs text-[#4A5D57] font-mono tabular-nums mt-1">
                  <span>300 units</span>
                  <span>2,500 units</span>
                  <span>5,000 units</span>
                </div>
              </div>

              {/* Step 3: 5-Year Value Multiplier Upgrades */}
              <div className="mb-6">
                <div className="text-xs font-semibold text-[#111E1A] mb-2">
                  3. Select Value-Add &amp; Green Certification Modules
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    {
                      id: 'optical',
                      label: 'Edge AI Contamination Guard',
                      sub: '-68% sorting rejects · +2 ESG credits',
                      checked: includeOptical,
                      toggle: () => setIncludeOptical((v) => !v),
                    },
                    {
                      id: 'solar',
                      label: 'Solar Canopy & LiFePO4 Microgrid',
                      sub: '85%+ renewable power · +3 ESG credits',
                      checked: includeSolar,
                      toggle: () => setIncludeSolar((v) => !v),
                    },
                    {
                      id: 'biopod',
                      label: 'Enzymatic Bio-Buffer Module',
                      sub: '+42% biogas yield · zero odour pipes',
                      checked: includeBioPod,
                      toggle: () => setIncludeBioPod((v) => !v),
                    },
                    {
                      id: 'portal',
                      label: 'Resident QR & ESG Cloud Suite',
                      sub: '5-year audit ledger · +2 ESG credits',
                      checked: includePortal,
                      toggle: () => setIncludePortal((v) => !v),
                    },
                  ].map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={mod.toggle}
                      aria-pressed={mod.checked}
                      className={`p-3 rounded-lg border text-left flex items-start gap-2.5 transition-colors cursor-pointer ${
                        mod.checked
                          ? 'bg-white border-[#15803D]'
                          : 'bg-[#EAEFED]/60 border-[#DCE4E0] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 mt-0.5 ${
                          mod.checked
                            ? 'bg-[#15803D] border-[#15803D] text-white'
                            : 'bg-white border-[#DCE4E0]'
                        }`}
                        aria-hidden="true"
                      >
                        {mod.checked && <Check className="w-3 h-3" />}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-[#111E1A]">{mod.label}</div>
                        <div className="text-[11px] text-[#4A5D57]">{mod.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Developer Outcome Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="p-3.5 bg-white border border-[#DCE4E0] rounded-lg">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#4A5D57] mb-1">
                    <Building2 className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Stations Sized</span>
                  </div>
                  <div className="font-mono text-lg font-bold text-[#111E1A] tabular-nums">
                    {stationCount} {stationCount === 1 ? 'unit' : 'units'}
                  </div>
                </div>

                <div className="p-3.5 bg-white border border-[#DCE4E0] rounded-lg">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#4A5D57] mb-1">
                    <Ruler className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Land Reclaimed</span>
                  </div>
                  <div className="font-mono text-lg font-bold text-[#15803D] tabular-nums">
                    {reclaimedSqm.toLocaleString('en-MY')} m²
                  </div>
                </div>

                <div className="p-3.5 bg-white border border-[#DCE4E0] rounded-lg">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#4A5D57] mb-1">
                    <TrendingDown className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>5-Yr JMB Saved</span>
                  </div>
                  <div className="font-mono text-lg font-bold text-[#111E1A] tabular-nums">
                    RM {fiveYearOpexSavedRM.toLocaleString('en-MY')}
                  </div>
                </div>

                <div className="p-3.5 bg-white border border-[#DCE4E0] rounded-lg">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#4A5D57] mb-1">
                    <Leaf className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>GBI / GreenRE</span>
                  </div>
                  <div className="font-mono text-lg font-bold text-[#15803D] tabular-nums">
                    +{greenCreditsUnlocked} pts
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Purchase Conversion Bar */}
            <div className="p-4 bg-white border border-[#DCE4E0] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#4A5D57]">
                  Estimated Bundle CapEx · Reclaimed Land Utility Value ~RM{' '}
                  {reclaimedLandValueRM.toLocaleString('en-MY')}
                </div>
                <div className="flex flex-wrap items-baseline gap-3 mt-0.5">
                  <span className="font-mono text-xl font-bold text-[#111E1A] tabular-nums">
                    RM {totalCapexRM.toLocaleString('en-MY')}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#15803D] tabular-nums">
                    -{annualCo2Tonnes.toLocaleString('en-MY')} t CO2/yr
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLoadBundle}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Load Recommended Bundle into Bag</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
