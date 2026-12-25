import React from 'react';
import { Lock } from 'lucide-react';

export interface PlatformFooterProps {
  onOpenFounderModal: () => void;
  onOpenNeutralityModal: () => void;
  onOpenProfitLawModal: () => void;
  onOpenMerchantCensus: () => void;
  onOpenVisitorsCensus: () => void;
  onOpenRevenuesCensus: () => void;
  onOpenStockAlertHub: () => void;
  onOpenPriceWatchBot: () => void;
  onOpenGoogleCloneHub: () => void;
  onOpenImageStudio: () => void;
  onOpenOwnerStatutoryGate: () => void;
  onOpenCraftsmenSuite: () => void;
  onOpenDemandPredictor: () => void;
  onOpenSuggestionsModal: () => void;
  onOpenEconomicModel: () => void;
  onOpenTermsModal: () => void;
  onOpenIPModal: () => void;
  onOpenAutoMerchantModal: () => void;
  onOpenStatutoryComplianceGate: () => void;
  onOpenStatePartnership: () => void;
  onOpenRealWorldSuite: () => void;
  onOpenLawModal: () => void;
  onNavigateTab: (tab: 'merchant-store' | 'dzbuild' | 'barcode' | 'treasury') => void;
}

export const PlatformFooter: React.FC<PlatformFooterProps> = React.memo(({
  onOpenFounderModal,
  onOpenNeutralityModal,
  onOpenProfitLawModal,
  onOpenMerchantCensus,
  onOpenVisitorsCensus,
  onOpenRevenuesCensus,
  onOpenStockAlertHub,
  onOpenPriceWatchBot,
  onOpenGoogleCloneHub,
  onOpenImageStudio,
  onOpenOwnerStatutoryGate,
  onOpenCraftsmenSuite,
  onOpenDemandPredictor,
  onOpenSuggestionsModal,
  onOpenEconomicModel,
  onOpenTermsModal,
  onOpenIPModal,
  onOpenAutoMerchantModal,
  onOpenStatutoryComplianceGate,
  onOpenStatePartnership,
  onOpenRealWorldSuite,
  onOpenLawModal,
  onNavigateTab,
}) => {
  return (
    <footer className="cv-auto bg-stone-900 text-stone-300 border-t border-stone-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-stone-800 text-xs">
          {/* Brand column */}
          <div className="space-y-3 md:col-span-1">
            <span className="text-base font-extrabold text-white tracking-tight block">
              الأناقة <span className="text-xs font-semibold text-amber-400 tracking-wider">Alanaqa</span>
            </span>
            <p className="text-stone-400 leading-relaxed text-[11px]">
              منصة ربط وتنسيق تجاري ممتثلة للقانون الجزائري 18-05 لملابس الجملة والتجزئة (رجال، نساء، أولاد) بأطر علمية دقيقة ووساطة محايدة.
            </p>
            <div className="text-[11px] text-amber-400 font-semibold">
              نطاق العمل: 58 ولاية جزائرية حصرياً
            </div>
          </div>

          {/* Pillar 1: Law 18-05 & Competitive Commission */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs">قانون ربح المنصة والعمولة</h4>
            <ul className="space-y-1.5 text-stone-400 text-[11px]">
              <li>مطابقة لأحكام القانون 18-05 للتجارة الإلكترونية</li>
              <li>أقل عمولة جملة في الجزائر: 1.0% إلى 1.5% فقط</li>
              <li>عمولة التجزئة التنافسية: 3% فقط</li>
              <li>حماية الملكية الفكرية والابتكار (أمر 03-05 و 03-07)</li>
              <li>حجب هوية المؤسس وأرباح المنصة تماماً بموجب القانون 18-07</li>
            </ul>
          </div>

          {/* Pillar 2 */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs">الأطر العلمية للتنسيق</h4>
            <ul className="space-y-1.5 text-stone-400 text-[11px]">
              <li>المعايرة القياسية للمقاسات بالسنتيمتر (cm)</li>
              <li>قياس كثافة النسيج بالألياف (GSM)</li>
              <li>محضر المعاينة الثنائية الموحد</li>
              <li>تنسيق الشحن داخل 58 ولاية</li>
            </ul>
          </div>

          {/* Pillar 3 */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs">الذكاء الاصطناعي وكشف الخطأ</h4>
            <ul className="space-y-1.5 text-stone-400 text-[11px]">
              <li>فحص دوري لكشف أخطاء الطرفين</li>
              <li>تحديد نسبة مسؤولية البائع والمشتري</li>
              <li>جبر الضرر المباشر بين الطرفين</li>
              <li>شجرة القرار العلمي للنزاعات</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Clean Navigation Links */}
        <div className="pt-6 space-y-4 text-xs text-stone-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px]">
            <button type="button" onClick={onOpenFounderModal} className="hover:text-amber-300 text-amber-400 font-bold transition-colors">
              البلاغات والتعاميم الرسمية
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenNeutralityModal} className="hover:text-white text-stone-300 font-semibold transition-colors">
              حياد المنصة (صفر مخزون)
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenProfitLawModal} className="hover:text-white text-stone-300 font-semibold transition-colors">
              قانون الربح (1% جملة)
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenMerchantCensus} className="hover:text-white transition-colors">
              إحصاء التجار (1,450)
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenVisitorsCensus} className="hover:text-white transition-colors">
              إحصاء الزوار 24h
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenRevenuesCensus} className="hover:text-white transition-colors">
              مداخيل 24h والعوائد
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenStockAlertHub} className="hover:text-white transition-colors">
              تنبيهات المخزون
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenPriceWatchBot} className="hover:text-white transition-colors">
              روبوت الأسعار
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenGoogleCloneHub} className="hover:text-white transition-colors">
              استنساخ ڨوڨل السحابي
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenImageStudio} className="hover:text-white transition-colors">
              استوديو صور السلع
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenOwnerStatutoryGate} className="hover:text-emerald-300 text-emerald-400 font-bold transition-colors">
              الملف المحمي للمالك والشركاء
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenCraftsmenSuite} className="hover:text-white transition-colors">
              حماية الحرفيين وروبوتات النود
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenDemandPredictor} className="hover:text-white transition-colors">
              مستشرف الطلب الموسمي
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenSuggestionsModal} className="hover:text-white transition-colors">
              مقترحات المجتمع
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenEconomicModel} className="hover:text-white transition-colors">
              النموذج الرياضي
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenTermsModal} className="hover:text-rose-300 transition-colors">
              ميثاق وشروط المنصة
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenIPModal} className="hover:text-white transition-colors">
              الملكية الفكرية 03-05
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenAutoMerchantModal} className="hover:text-amber-300 transition-colors">
              انضم كتاجر
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenStatutoryComplianceGate} className="hover:text-white transition-colors">
              الربط البريدي (CCP + DZBuild)
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenStatePartnership} className="hover:text-white transition-colors">
              المقاول الذاتي
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenRealWorldSuite} className="hover:text-emerald-300 transition-colors">
              دورة الأموال وبريدي موب
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={onOpenLawModal} className="hover:text-amber-300 transition-colors">
              قانون 18-05
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={() => onNavigateTab('merchant-store')} className="hover:text-white transition-colors">
              دليل المتاجر
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={() => onNavigateTab('dzbuild')} className="hover:text-white transition-colors">
              تكامل DZBuild
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={() => onNavigateTab('barcode')} className="hover:text-white transition-colors">
              توثيق الباركود 613
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button type="button" onClick={() => onNavigateTab('treasury')} className="hover:text-white transition-colors inline-flex items-center gap-1">
              <Lock className="w-3 h-3 text-stone-500" />
              <span>خزينة المنصة</span>
            </button>
          </div>

          <div className="pt-4 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-stone-400">
            <span>
              &copy; 2026 الأناقة (Alanaqa). منصة ربط وتنسيق أزياء داخل الجزائر فقط · مطابق للقانون 18-05 والأمر 03-05 للملكية الفكرية.
            </span>
            <span className="text-stone-500">58 ولاية · تسعير شفاف بالدينار الجزائري</span>
          </div>
        </div>
      </div>
    </footer>
  );
});
