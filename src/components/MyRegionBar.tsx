import React, { useMemo, useState } from 'react';
import { MapPin, Truck, ShieldCheck, Store, RotateCcw, Package, ShoppingBag, ChevronDown, ChevronUp } from 'lucide-react';
import { Product, SaleType } from '../types';
import { ALGERIAN_WILAYAS } from '../data/mockData';
import { matchesWilayaSelection } from '../utils/voiceSearchParser';

interface MyRegionBarProps {
  products: Product[];
  selectedWilaya: string;
  onSelectWilaya: (wilaya: string) => void;
  onQuickFilterCatalog: (saleType: 'all' | SaleType) => void;
  onOpenLogistics: () => void;
  onOpenStores: () => void;
}

interface RegionShippingTier {
  zoneLabelAr: string;
  etaAr: string;
  deskFeeDZD: number;
  homeFeeDZD: number;
  seasonalAdviceAr: string;
}

const SOUTH_WILAYA_CODES = new Set([
  '01', '08', '11', '30', '33', '37', '47', '49', '50', '51', '52', '53', '54', '55', '56', '57', '58',
]);
const HIGHLANDS_WILAYA_CODES = new Set([
  '03', '04', '05', '07', '12', '14', '17', '20', '26', '28', '32', '34', '38', '39', '40', '41', '45',
]);
const CENTER_CORE_CODES = new Set(['09', '10', '15', '16', '35', '42', '44']);

function getRegionShippingTier(wilaya: string): RegionShippingTier {
  if (!wilaya || wilaya === 'all') {
    return {
      zoneLabelAr: 'التغطية الوطنية (58 ولاية)',
      etaAr: '24–72 ساعة عبر Yalidine و ZR Express',
      deskFeeDZD: 450,
      homeFeeDZD: 750,
      seasonalAdviceAr: 'اختر ولايتك لحساب مدة التوصيل وتصفية الورشات وعروض الملابس القريبة منك فوراً.',
    };
  }
  const code = wilaya.slice(0, 2);
  if (SOUTH_WILAYA_CODES.has(code)) {
    return {
      zoneLabelAr: 'الجنوب والصحراء الكبرى',
      etaAr: '72–96 ساعة (شحن مباشر مع معاينة قبل الدفع)',
      deskFeeDZD: 750,
      homeFeeDZD: 1150,
      seasonalAdviceAr: 'يفضل تجميع طلبيات الجملة في شحنة واحدة لتخفيض تكلفة النقل إلى ولايتك بنسبة حتى 30%.',
    };
  }
  if (HIGHLANDS_WILAYA_CODES.has(code)) {
    return {
      zoneLabelAr: 'الهضاب العليا والداخل',
      etaAr: '48–72 ساعة (مكتب أو توصيل للمنزل)',
      deskFeeDZD: 550,
      homeFeeDZD: 850,
      seasonalAdviceAr: 'الطلب يزداد على الأقمشة الدافئة والعملية متوسطة وعالية الكثافة (240–380 GSM).',
    };
  }
  if (CENTER_CORE_CODES.has(code)) {
    return {
      zoneLabelAr: 'الوسط والعاصمة ومحيطها',
      etaAr: '24–48 ساعة (أسرع ممر توزيع مباشر)',
      deskFeeDZD: 400,
      homeFeeDZD: 650,
      seasonalAdviceAr: 'تتوفر ورشات ومصانع مباشرة قريبة لرفع سرعة تزويد المحلات بسيريات الجملة.',
    };
  }
  return {
    zoneLabelAr: 'الشمال والشرق والغرب الساحلي',
    etaAr: '24–48 ساعة (شحن مباشر 58 ولاية)',
    deskFeeDZD: 450,
    homeFeeDZD: 750,
    seasonalAdviceAr: 'يمكنك المقارنة المباشرة بين عروض الورشات المحلية والوطنية بقياسات السنتيمتر (cm).',
  };
}

export const MyRegionBar: React.FC<MyRegionBarProps> = ({
  products,
  selectedWilaya,
  onSelectWilaya,
  onQuickFilterCatalog,
  onOpenLogistics,
  onOpenStores,
}) => {
  const [expanded, setExpanded] = useState(false);

  const tier = useMemo(() => getRegionShippingTier(selectedWilaya), [selectedWilaya]);

  const regionStats = useMemo(() => {
    const matched = products.filter((p) => matchesWilayaSelection(p, selectedWilaya));
    const wholesaleCount = matched.filter((p) => p.saleType === 'wholesale').length;
    const retailCount = matched.filter((p) => p.saleType === 'retail').length;
    const vendorIds = new Set(matched.map((p) => p.vendorId || p.vendorName));
    return {
      total: matched.length,
      wholesaleCount,
      retailCount,
      vendorsCount: vendorIds.size,
    };
  }, [products, selectedWilaya]);

  const isRegionActive = selectedWilaya !== 'all';

  return (
    <section
      aria-label="منطقتي وولايتي"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-1"
    >
      <div className="rounded-2xl border border-stone-200 bg-white shadow-xs overflow-hidden">
        <div className="px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Left / Start: Region Picker */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 text-stone-900">
              <span className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <div className="text-xs font-extrabold text-stone-900">منطقتي</div>
                <div className="text-[10px] text-stone-500">تحديد محلي اختياري · بدون تتبع GPS</div>
              </div>
            </div>

            <select
              aria-label="اختر ولايتك"
              value={selectedWilaya}
              onChange={(e) => onSelectWilaya(e.target.value)}
              className="h-9 rounded-xl border border-stone-300 bg-stone-50 px-3 text-xs font-bold text-stone-800 focus:border-amber-500 focus:bg-white transition-colors min-w-[180px]"
            >
              <option value="all">كل الولايات (58 ولاية جزائرية)</option>
              {ALGERIAN_WILAYAS.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>

            {isRegionActive && (
              <button
                type="button"
                onClick={() => onSelectWilaya('all')}
                className="inline-flex items-center gap-1 h-9 px-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-[11px] font-bold text-stone-600 transition-colors"
                title="إلغاء فلتر الولاية وعرض 58 ولاية"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>الكل</span>
              </button>
            )}
          </div>

          {/* Middle: Live Computed Metrics */}
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 px-2.5 py-1.5 font-bold text-stone-700 tabular-nums">
              <Package className="w-3.5 h-3.5 text-amber-600" />
              <span>{regionStats.total} عرض</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 font-bold text-emerald-800 tabular-nums">
              <Store className="w-3.5 h-3.5" />
              <span>{regionStats.vendorsCount} ورشة/متجر</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1.5 font-bold text-amber-900">
              <Truck className="w-3.5 h-3.5" />
              <span>{tier.deskFeeDZD} د.ج مكتب · {tier.homeFeeDZD} د.ج منزل</span>
            </span>
          </div>

          {/* Right / End: Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onQuickFilterCatalog('all')}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isRegionActive ? 'عروض ولايتي' : 'تصفح الكتالوج'}</span>
            </button>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-[11px] font-bold text-stone-700 transition-colors"
              aria-expanded={expanded}
            >
              <span>{expanded ? 'إخفاء التفاصيل' : 'تفاصيل منطقتي'}</span>
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="border-t border-stone-200 bg-stone-50/70 px-4 py-3.5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-white border border-stone-200 p-3">
              <div className="text-[11px] font-bold text-stone-500 mb-1">النطاق والمدة التقديرية</div>
              <div className="font-extrabold text-stone-900">{tier.zoneLabelAr}</div>
              <div className="text-[11px] text-stone-600 mt-1">{tier.etaAr}</div>
            </div>

            <div className="rounded-xl bg-white border border-stone-200 p-3">
              <div className="text-[11px] font-bold text-stone-500 mb-1">توزيع العروض في اختيارك</div>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => onQuickFilterCatalog('wholesale')}
                  className="rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 px-2.5 py-1 text-[11px] font-bold transition-colors tabular-nums"
                >
                  جملة: {regionStats.wholesaleCount}
                </button>
                <button
                  type="button"
                  onClick={() => onQuickFilterCatalog('retail')}
                  className="rounded-lg bg-stone-200 hover:bg-stone-300 text-stone-900 px-2.5 py-1 text-[11px] font-bold transition-colors tabular-nums"
                >
                  تجزئة: {regionStats.retailCount}
                </button>
                <button
                  type="button"
                  onClick={onOpenStores}
                  className="rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 px-2.5 py-1 text-[11px] font-bold transition-colors"
                >
                  المتاجر
                </button>
                <button
                  type="button"
                  onClick={onOpenLogistics}
                  className="rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-900 px-2.5 py-1 text-[11px] font-bold transition-colors"
                >
                  تتبع الشحن
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-stone-200 p-3 flex flex-col justify-between gap-2">
              <div className="text-[11px] text-stone-700 leading-relaxed">{tier.seasonalAdviceAr}</div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>حق المعاينة عند الاستلام (18-05) وحماية خصوصية موقعك (18-07)</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
