import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router';
import { Download, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { SeoHead } from '@/app/components/SeoHead';
import { FaqAccordionSection } from '@/app/components/FaqAccordionSection';
import { CALCULATOR_FAQS, getRouteSeo } from '@/data/seoMeta';
import { trackEvent, triggerTrialDownload } from '@/lib/analytics';

function formatINR(value: number): string {
  return '₹' + value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function Calculator() {
  // GST Calculator state
  const [gstAmount, setGstAmount] = useState(10000);
  const [gstRate, setGstRate] = useState(18);
  const [gstMode, setGstMode] = useState<'excl' | 'incl'>('excl');
  const [gstRegime, setGstRegime] = useState<'intra' | 'inter'>('intra');
  const [cessRate, setCessRate] = useState(0);
  const [roundSec170, setRoundSec170] = useState(true);

  // Mixed Coil + Meter Calculator state
  const [packRate, setPackRate] = useState(1420);
  const [convFactor, setConvFactor] = useState(90);
  const [majorQty, setMajorQty] = useState(2);
  const [looseQty, setLooseQty] = useState(15);
  const [unitGst, setUnitGst] = useState(18);
  const [unitDisc, setUnitDisc] = useState(0);

  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  const scheduleCalculatorEvent = (tool: 'gst' | 'coil_meter') => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      trackEvent('calculator_calculate', {
        button_location: tool === 'gst' ? 'gst_calculator' : 'coil_meter_calculator',
        calculator_type: tool,
      });
    }, 1500);
  };

  // GST math
  const totalRate = Math.max(0, gstRate) + Math.max(0, cessRate);
  const taxable = gstMode === 'incl' && totalRate > 0 ? gstAmount / (1 + totalRate / 100) : gstAmount;
  const gstAmt = taxable * (Math.max(0, gstRate) / 100);
  const cessAmt = taxable * (Math.max(0, cessRate) / 100);
  const rawTotal = taxable + gstAmt + cessAmt;
  const gstGrandTotal = roundSec170 ? Math.round(rawTotal) : rawTotal;
  const gstRoundDiff = gstGrandTotal - rawTotal;

  // Mixed Unit math
  const safeFactor = Math.max(1, convFactor || 1);
  const baseRate = packRate / safeFactor;
  const totalBaseQty = majorQty * safeFactor + looseQty;
  const gross = totalBaseQty * baseRate;
  const unitTaxable = gross * (1 - Math.min(100, Math.max(0, unitDisc)) / 100);
  const unitGstAmt = unitTaxable * (Math.max(0, unitGst) / 100);
  const unitGrandTotal = Math.round(unitTaxable + unitGstAmt);

  const seo = getRouteSeo('/calculator')!;

  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-24 pb-28 sm:pb-32">
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.path}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:pr-24">
        <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
          Free Distributor Utility — No Login Needed
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-2">
          Free GST &amp; Electrical Wire (Coil + Meter) Calculator
        </h1>
        <p className="text-slate-600 max-w-3xl mb-5">
          Calculate exact CGST/SGST/IGST splits (Exclusive or Tax-Inclusive reverse math with Section 170 rounding) and mixed{' '}
          <code className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-xs">COIL + MTR</code> /{' '}
          <code className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-xs">BOX + PCS</code> totals right in your browser.
        </p>

        {/* Clear 14-Day Free Trial Banner */}
        <div className="mb-8 bg-blue-50 border border-blue-200 rounded-2xl p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-slate-900">
              Tired of calculating 2 COIL + 15 MTR bills manually at the counter?
            </p>
            <p className="text-xs text-slate-600">
              Try SmartGodown Offline Windows ERP free for 14 days — auto-deducts coils/meters, prints Dynamic UPI QR &amp; exports Tally XML.
            </p>
          </div>
          <a
            href={SITE_CONFIG.downloadUrl}
            download
            onClick={() => triggerTrialDownload('calculator_top_banner')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs shrink-0"
          >
            <Download className="w-3.5 h-3.5" /> Start 14-Day Free Trial <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs" onChange={() => scheduleCalculatorEvent('gst')}>
            <h2 className="text-lg font-bold mb-4">1. Indian GST Tax &amp; Split Calculator</h2>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label htmlFor="calc-gst-amount" className="block text-xs font-bold text-slate-600 mb-1">Amount (₹)</label>
                <input
                  id="calc-gst-amount"
                  name="gstAmount"
                  type="number"
                  min={0}
                  step="0.01"
                  value={gstAmount}
                  onChange={(e) => setGstAmount(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                />
              </div>
              <div>
                <label htmlFor="calc-gst-rate" className="block text-xs font-bold text-slate-600 mb-1">GST Slab (%)</label>
                <select
                  id="calc-gst-rate"
                  name="gstRate"
                  value={gstRate}
                  onChange={(e) => setGstRate(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                >
                  <option value={0}>0% (Nil / Exempt)</option>
                  <option value={0.25}>0.25% (Rough Diamonds)</option>
                  <option value={3}>3% (Gold / Jewellery)</option>
                  <option value={5}>5% (Essentials)</option>
                  <option value={12}>12%</option>
                  <option value={18}>18% (Electrical / Hardware / Pipes)</option>
                  <option value={28}>28% (AC / Cement / Sanitary)</option>
                  <option value={40}>40% + Cess</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label htmlFor="calc-gst-mode" className="block text-xs font-bold text-slate-600 mb-1">Rate Mode</label>
                <select
                  id="calc-gst-mode"
                  name="gstMode"
                  value={gstMode}
                  onChange={(e) => setGstMode(e.target.value as 'excl' | 'incl')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                >
                  <option value="excl">GST Exclusive (Add Tax)</option>
                  <option value="incl">Tax Inclusive (Reverse GST)</option>
                </select>
              </div>
              <div>
                <label htmlFor="calc-gst-regime" className="block text-xs font-bold text-slate-600 mb-1">Supply Type</label>
                <select
                  id="calc-gst-regime"
                  name="gstRegime"
                  value={gstRegime}
                  onChange={(e) => setGstRegime(e.target.value as 'intra' | 'inter')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                >
                  <option value="intra">Intra-State (CGST + SGST)</option>
                  <option value="inter">Inter-State (IGST)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label htmlFor="calc-cess-rate" className="block text-xs font-bold text-slate-600 mb-1">Comp. Cess (%)</label>
                <input
                  id="calc-cess-rate"
                  name="cessRate"
                  type="number"
                  min={0}
                  step="0.1"
                  value={cessRate}
                  onChange={(e) => setCessRate(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                />
              </div>
              <div>
                <label htmlFor="calc-sec170" className="block text-xs font-bold text-slate-600 mb-1">Sec 170 Rounding</label>
                <select
                  id="calc-sec170"
                  name="roundSec170"
                  value={roundSec170 ? 'yes' : 'no'}
                  onChange={(e) => setRoundSec170(e.target.value === 'yes')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                >
                  <option value="yes">Nearest ₹1 (CGST Sec 170)</option>
                  <option value="no">Exact Paise</option>
                </select>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 pr-12 sm:pr-4 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span>Taxable Value</span>
                <strong className="tabular-nums">{formatINR(taxable)}</strong>
              </div>
              {gstRegime === 'intra' ? (
                <>
                  <div className="flex justify-between">
                    <span>CGST ({(gstRate / 2).toFixed(2).replace(/\.00$/, '')}%)</span>
                    <strong className="tabular-nums">{formatINR(gstAmt / 2)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>SGST ({(gstRate / 2).toFixed(2).replace(/\.00$/, '')}%)</span>
                    <strong className="tabular-nums">{formatINR(gstAmt / 2)}</strong>
                  </div>
                </>
              ) : (
                <div className="flex justify-between">
                  <span>IGST ({gstRate}%)</span>
                  <strong className="tabular-nums">{formatINR(gstAmt)}</strong>
                </div>
              )}
              {cessAmt > 0 && (
                <div className="flex justify-between">
                  <span>Comp. Cess ({cessRate}%)</span>
                  <strong className="tabular-nums">{formatINR(cessAmt)}</strong>
                </div>
              )}
              {roundSec170 && (
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Sec 170 Round Off</span>
                  <strong className="tabular-nums">{gstRoundDiff >= 0 ? '+' : ''}{formatINR(gstRoundDiff)}</strong>
                </div>
              )}
              <div className="flex justify-between pt-2 mt-2 border-t border-slate-300 text-lg font-extrabold text-blue-600">
                <span>Grand Total</span>
                <span className="tabular-nums">{formatINR(gstGrandTotal)}</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs" onChange={() => scheduleCalculatorEvent('coil_meter')}>
            <h2 className="text-lg font-bold mb-4">2. Coil + Loose Meter / Box + Piece Calculator</h2>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label htmlFor="calc-pack-rate" className="block text-xs font-bold text-slate-600 mb-1">Rate per Coil / Box (₹)</label>
                <input
                  id="calc-pack-rate"
                  name="packRate"
                  type="number"
                  min={0}
                  step="0.01"
                  value={packRate}
                  onChange={(e) => setPackRate(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                />
              </div>
              <div>
                <label htmlFor="calc-conv-factor" className="block text-xs font-bold text-slate-600 mb-1">Meters / Coil (or Pcs / Box)</label>
                <input
                  id="calc-conv-factor"
                  name="convFactor"
                  type="number"
                  min={1}
                  step={1}
                  value={convFactor}
                  onChange={(e) => setConvFactor(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label htmlFor="calc-major-qty" className="block text-xs font-bold text-slate-600 mb-1">Full Coils / Boxes Sold</label>
                <input
                  id="calc-major-qty"
                  name="majorQty"
                  type="number"
                  min={0}
                  step={1}
                  value={majorQty}
                  onChange={(e) => setMajorQty(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                />
              </div>
              <div>
                <label htmlFor="calc-loose-qty" className="block text-xs font-bold text-slate-600 mb-1">Loose Meters / Pieces Sold</label>
                <input
                  id="calc-loose-qty"
                  name="looseQty"
                  type="number"
                  min={0}
                  step="0.1"
                  value={looseQty}
                  onChange={(e) => setLooseQty(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label htmlFor="calc-unit-gst" className="block text-xs font-bold text-slate-600 mb-1">Add GST (%)</label>
                <input
                  id="calc-unit-gst"
                  name="unitGst"
                  type="number"
                  min={0}
                  step="0.1"
                  value={unitGst}
                  onChange={(e) => setUnitGst(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                />
              </div>
              <div>
                <label htmlFor="calc-unit-disc" className="block text-xs font-bold text-slate-600 mb-1">Party Discount (%)</label>
                <input
                  id="calc-unit-disc"
                  name="unitDisc"
                  type="number"
                  min={0}
                  max={100}
                  step="0.1"
                  value={unitDisc}
                  onChange={(e) => setUnitDisc(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm"
                />
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 pr-12 sm:pr-4 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span>Total Base Qty</span>
                <strong className="tabular-nums">
                  {totalBaseQty.toFixed(2).replace(/\.00$/, '')} Loose Units ({(totalBaseQty / safeFactor).toFixed(3)} Packs)
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Per-Meter / Per-Pc Rate</span>
                <strong className="tabular-nums">{formatINR(baseRate)}</strong>
              </div>
              <div className="flex justify-between">
                <span>Taxable Subtotal{unitDisc > 0 ? ` (-${unitDisc}% Disc)` : ''}</span>
                <strong className="tabular-nums">{formatINR(unitTaxable)}</strong>
              </div>
              <div className="flex justify-between">
                <span>GST ({unitGst}%)</span>
                <strong className="tabular-nums">{formatINR(unitGstAmt)}</strong>
              </div>
              <div className="flex justify-between pt-2 mt-2 border-t border-slate-300 text-lg font-extrabold text-blue-600">
                <span>Rounded Bill Total</span>
                <span className="tabular-nums">{formatINR(unitGrandTotal)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 bg-gradient-to-r from-slate-900 to-blue-900 text-white rounded-2xl p-6 sm:p-8 flex flex-wrap justify-between items-center gap-4">
          <div>
            <h3 className="text-xl font-bold mb-1">Want SmartGodown to Do This Automatically on Every Bill?</h3>
            <p className="text-sm text-slate-300 max-w-2xl">
              Print Thermal/A4 invoices with Dynamic UPI QR, auto-deduct loose meters from Coils, and export CA-ready GSTR-1/3B &amp; Tally XML — 100% offline.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.downloadUrl}
              download
              onClick={() => triggerTrialDownload('calculator_bottom_cta')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-sm"
            >
              <Download className="w-4 h-4" /> Download 14-Day Trial
            </a>
            <Link to="/pricing" className="px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm">
              View Plans (From ₹2,999/yr)
            </Link>
          </div>
        </div>

        <FaqAccordionSection
          heading="GST & Wire Calculator FAQs"
          faqs={CALCULATOR_FAQS}
          className="mt-10"
        />
      </div>
    </div>
  );
}
