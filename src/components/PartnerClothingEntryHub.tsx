import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Factory,
  Handshake,
  PlusCircle,
  Ruler,
  ShoppingBag,
  Store,
  Tag,
  Truck,
  Eye,
  Package,
} from 'lucide-react';
import { Product, SaleType, PartnerPromoCode } from '../types';
import { AllowedCurrency, formatCurrencyPrice } from '../utils/currency';
import { getAllPromoCodes, getLinkedPromoCode, linkActivePromoCode } from '../utils/promoCodes';
import { FadeInImage } from './FadeInImage';

export type PartnerEntryFocusRole = 'buyer' | 'merchant' | 'factory' | 'visitor';

interface PartnerClothingEntryHubProps {
  products: Product[];
  activeRole: PartnerEntryFocusRole;
  onChangeRole: (role: PartnerEntryFocusRole) => void;
  currency?: AllowedCurrency;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    saleType: SaleType,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  onOpenMerchantStore: (vendorId: string) => void;
  onOpenPublishModal: () => void;
  onOpenVendorPortal: () => void;
  onOpenPartnersAndCodes: () => void;
  onExploreFullCatalog: (saleFilter?: 'all' | SaleType) => void;
}

const ROLE_CARDS: Array<{
  id: PartnerEntryFocusRole;
  titleAr: string;
  subtitleAr: string;
  benefitAr: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'buyer',
    titleAr: 'للمشتري',
    subtitleAr: 'تجزئة ومقاسات cm',
    benefitAr: 'شراء مباشر بسعر المصنع أو التاجر + أكواد خصم الشركاء + معاينة قبل الدفع',
    icon: <ShoppingBag className="w-4 h-4 shrink-0" />,
  },
  {
    id: 'merchant',
    titleAr: 'للتاجر',
    subtitleAr: 'تزويد المحلات والنشر الحر',
    benefitAr: 'نشر الملابس بالسعر والرابط فقط + اقتناء سيريات الجملة بعمولة 1%–1.5%',
    icon: <Store className="w-4 h-4 shrink-0" />,
  },
  {
    id: 'factory',
    titleAr: 'للمصنع والورشة',
    subtitleAr: 'توزيع الكراتين والإنتاج',
    benefitAr: 'تصريف الإنتاج المباشر للمحلات والمشترين عبر 58 ولاية وربط الشركاء',
    icon: <Factory className="w-4 h-4 shrink-0" />,
  },
];

export const PartnerClothingEntryHub: React.FC<PartnerClothingEntryHubProps> = React.memo(({
  products,
  activeRole,
  onChangeRole,
  currency = 'DZD',
  onSelectProduct,
  onAddToCart,
  onOpenMerchantStore,
  onOpenPublishModal,
  onOpenVendorPortal,
  onOpenPartnersAndCodes,
  onExploreFullCatalog,
}) => {
  const [saleView, setSaleView] = useState<'recommended' | 'retail' | 'wholesale'>('recommended');
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [brokenImageIds, setBrokenImageIds] = useState<Record<string, boolean>>({});
  const [linkedCode, setLinkedCode] = useState<string | null>(() => getLinkedPromoCode());
  const promoCodes = useMemo<PartnerPromoCode[]>(() => getAllPromoCodes().filter((c) => c.active).slice(0, 4), []);

  useEffect(() => {
    const syncLinkedCode = () => setLinkedCode(getLinkedPromoCode());
    window.addEventListener('dz_active_promo_linked', syncLinkedCode);
    return () => window.removeEventListener('dz_active_promo_linked', syncLinkedCode);
  }, []);

  const effectiveSaleFilter: 'all' | SaleType = useMemo(() => {
    if (saleView === 'retail') return 'retail';
    if (saleView === 'wholesale') return 'wholesale';
    if (activeRole === 'factory') return 'wholesale';
    if (activeRole === 'buyer') return 'retail';
    return 'all';
  }, [saleView, activeRole]);

  const featuredPartnerGarments = useMemo(() => {
    const base = products.filter((p) => (p.stock ?? 0) > 0);
    const pool = base.length > 0 ? base : products;

    const filtered =
      effectiveSaleFilter === 'all'
        ? pool
        : pool.filter((p) => p.saleType === effectiveSaleFilter);

    const list = filtered.length >= 3 ? filtered : pool;

    // Sort to highlight items matching the active actor priority (Wholesale/Factory vs Retail/Buyer)
    const prioritized = [...list].sort((a, b) => {
      if (activeRole === 'factory' || activeRole === 'merchant') {
        const aScore = (a.saleType === 'wholesale' ? 50 : 0) + (a.wholesalePriceDZD ? 20 : 0);
        const bScore = (b.saleType === 'wholesale' ? 50 : 0) + (b.wholesalePriceDZD ? 20 : 0);
        if (bScore !== aScore) return bScore - aScore;
      } else {
        const aScore = (a.saleType === 'retail' ? 30 : 0) + (a.vendorReputation?.reputationScore || 95);
        const bScore = (b.saleType === 'retail' ? 30 : 0) + (b.vendorReputation?.reputationScore || 95);
        if (bScore !== aScore) return bScore - aScore;
      }
      return (b.stock || 0) - (a.stock || 0);
    });

    return prioritized.slice(0, 6);
  }, [products, effectiveSaleFilter, activeRole]);

  const handleQuickAddGarment = (product: Product) => {
    const mode: SaleType =
      activeRole === 'factory' && product.wholesalePriceDZD
        ? 'wholesale'
        : product.saleType;
    const qty = mode === 'wholesale' ? Math.max(1, product.wholesaleMinPack || 6) : 1;
    onAddToCart(product, qty, mode, product.sizes?.[0] || 'M', product.colors?.[0] || 'عادي');
    setAddedProductId(product.id);
    window.setTimeout(() => setAddedProductId(null), 1600);
  };

  const handleActivatePartnerCode = (code: string) => {
    const res = linkActivePromoCode(code);
    if (res) {
      setLinkedCode(res.code);
    }
  };

  const activeHeadline =
    activeRole === 'factory'
      ? 'واجهة المصنع والورشة والشركاء · تصريف إنتاج الملابس وسيريات الجملة مباشرة'
      : activeRole === 'merchant'
      ? 'واجهة التاجر والشركاء · شراء الجملة ونشر الملابس بالسعر والرابط فقط'
      : 'واجهة الملابس والشركاء · عروض المصانع والتجار المعتمدة للمشتري في 58 ولاية';

  return (
    <section
      id="partner-clothing-entry-hub"
      data-testid="partner-clothing-entry-hub"
      aria-label="واجهة الملابس والشركاء ذات الأولوية الأولى للمشتري والتاجر والمصنع"
      className="bg-white border-b border-stone-200 scroll-mt-24"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Top Priority Header & Direct Easy-Work Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-stone-200">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-stone-500">
              <span className="text-emerald-800 font-black">الأولوية الأولى عند الدخول</span>
              <span aria-hidden="true">·</span>
              <span>واجهة الملابس والشركاء</span>
              <span aria-hidden="true">·</span>
              <span>المشتري · التاجر · المصنع</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-950 tracking-tight leading-snug text-balance">
              {activeHeadline}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              منصة منظمة تضع الملابس وعروض الشركاء في الواجهة فور دخول أي زائر، لتسهيل الطلب على{' '}
              <strong className="text-stone-900">المشتري</strong>، وتسهيل التوريد والنشر على{' '}
              <strong className="text-stone-900">التاجر</strong>، وربط إنتاج{' '}
              <strong className="text-stone-900">المصنع والورشة</strong> بالأسواق الوطنية خلال ثوانٍ.
            </p>
          </div>

          {/* 3 Primary Easy-Work Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenPublishModal}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 shrink-0" />
              <span>نشر ملابس (السعر + رابط)</span>
            </button>
            <button
              type="button"
              onClick={onOpenVendorPortal}
              className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Factory className="w-4 h-4 text-amber-300 shrink-0" />
              <span>بوابة التاجر والمصنع</span>
            </button>
            <button
              type="button"
              onClick={() => onExploreFullCatalog(effectiveSaleFilter)}
              className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>كل الكتالوج ({products.length})</span>
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>

        {/* 3-Actor Quick Switch Cards: Buyer / Merchant / Factory */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ROLE_CARDS.map((card) => {
            const isSelected = activeRole === card.id;
            return (
              <button
                key={card.id}
                type="button"
                data-testid={`partner-entry-role-${card.id}`}
                onClick={() => onChangeRole(card.id)}
                className={`text-right p-4 rounded-2xl border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-stone-950 text-white border-stone-950 shadow-sm'
                    : 'bg-stone-50 hover:bg-stone-100 text-stone-900 border-stone-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-black text-sm">
                    <span className={isSelected ? 'text-amber-300' : 'text-emerald-700'}>{card.icon}</span>
                    <span>{card.titleAr}</span>
                  </div>
                  <span className={`text-[11px] font-bold ${isSelected ? 'text-amber-300' : 'text-stone-500'}`}>
                    {card.subtitleAr}
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${isSelected ? 'text-stone-300' : 'text-stone-600'}`}>
                  {card.benefitAr}
                </p>
              </button>
            );
          })}
        </div>

        {/* Sub-Toolbar: Filter Partner Clothing Mode + 1-Click Partner Promo Codes */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-stone-50 border border-stone-200 rounded-xl p-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black text-stone-700 px-1">عرض الملابس حسب المعاملة:</span>
            <div className="inline-flex items-center p-1 bg-stone-200/80 rounded-lg gap-1">
              {(
                [
                  { id: 'recommended', label: 'الأنسب لدورك' },
                  { id: 'retail', label: 'تجزئة للمشتري' },
                  { id: 'wholesale', label: 'جملة للتاجر والمصنع' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSaleView(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    saleView === tab.id
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 1-Click Partner Vouchers Bar */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-stone-600 flex items-center gap-1 whitespace-nowrap">
              <Handshake className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span>أكواد الشركاء النشطة:</span>
            </span>
            {promoCodes.slice(0, 3).map((codeItem) => {
              const isLinked = linkedCode === codeItem.code;
              return (
                <button
                  key={codeItem.code}
                  type="button"
                  onClick={() => handleActivatePartnerCode(codeItem.code)}
                  title={`${codeItem.title} — اضغط لتفعيل الكود في السلة`}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] font-black flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isLinked
                      ? 'bg-emerald-700 text-white border-emerald-800'
                      : 'bg-white hover:bg-amber-50 text-stone-900 border-stone-300'
                  }`}
                >
                  {isLinked ? <Check className="w-3 h-3 shrink-0" /> : <Tag className="w-3 h-3 text-amber-600 shrink-0" />}
                  <span>{codeItem.code}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenPartnersAndCodes}
              className="px-2.5 py-1.5 rounded-lg text-[11px] font-black text-emerald-800 hover:text-emerald-950 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              كل مزايا الشركاء ←
            </button>
          </div>
        </div>

        {/* 3-Column Partner Clothing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPartnerGarments.map((product) => {
            const isAdded = addedProductId === product.id;
            const showWholesalePrimary =
              activeRole === 'factory' || activeRole === 'merchant' || product.saleType === 'wholesale';
            const displayPrice =
              showWholesalePrimary && product.wholesalePriceDZD
                ? product.wholesalePriceDZD
                : product.retailPriceDZD;
            const secondaryPrice =
              showWholesalePrimary && product.wholesalePriceDZD
                ? product.retailPriceDZD
                : product.wholesalePriceDZD;

            return (
              <article
                key={product.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Media Top: 65-75% crisp apparel visual */}
                <div className="relative aspect-4/3 bg-stone-100 overflow-hidden group">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-full h-full block cursor-pointer"
                    aria-label={`معاينة ${product.name}`}
                  >
                    {brokenImageIds[product.id] || !product.image ? (
                      <div className="w-full h-full bg-gradient-to-br from-stone-200 via-stone-100 to-amber-50 flex flex-col items-center justify-center p-4 text-center gap-2">
                        <Package className="w-8 h-8 text-stone-500" />
                        <span className="text-xs font-bold text-stone-700 line-clamp-2">{product.name}</span>
                      </div>
                    ) : (
                      <FadeInImage
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenImageIds((prev) => ({ ...prev, [product.id]: true }))}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                  </button>
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between gap-2 text-[11px] text-white font-bold pointer-events-none">
                    <span className="truncate">{product.originWilaya}</span>
                    <span className="font-mono tabular-nums shrink-0">
                      {product.fabricSpecs?.gsmDensity ? `${product.fabricSpecs.gsmDensity} GSM` : 'معايرة cm'}
                    </span>
                  </div>
                </div>

                {/* Clean Metadata & Pricing */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-stone-500 font-semibold">
                      <span>{product.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {product.saleType === 'wholesale' ? 'توريد مصنع / جملة' : 'تجزئة وجاهز'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-800 font-bold tabular-nums">متوفر {product.stock}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-right block w-full cursor-pointer"
                    >
                      <h3 className="text-base font-extrabold text-stone-950 hover:text-amber-800 transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </button>

                    <div className="flex items-center justify-between gap-2 text-xs text-stone-600">
                      <button
                        type="button"
                        onClick={() => onOpenMerchantStore(product.vendorId)}
                        className="font-bold text-stone-800 hover:text-emerald-800 hover:underline truncate cursor-pointer"
                      >
                        {product.vendorName}
                      </button>
                      <span className="inline-flex items-center gap-1 text-[11px] text-stone-500 shrink-0">
                        <Ruler className="w-3 h-3" />
                        <span>{product.sizes?.slice(0, 3).join(' · ') || 'cm'}</span>
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-100 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold text-stone-500 block">
                          {showWholesalePrimary && product.wholesalePriceDZD
                            ? `سعر الجملة / المصنع (${product.wholesaleMinPack || 6}+ قطعة)`
                            : 'سعر القطعة'}
                        </span>
                        <span className="text-lg font-black text-stone-950 font-mono tabular-nums">
                          {formatCurrencyPrice(displayPrice, currency).formatted}
                        </span>
                      </div>
                      {secondaryPrice && secondaryPrice > 0 && (
                        <div className="text-left">
                          <span className="text-[10px] text-stone-500 block">
                            {showWholesalePrimary ? 'سعر التجزئة' : 'سعر الجملة'}
                          </span>
                          <span className="text-xs font-bold text-emerald-800 font-mono tabular-nums">
                            {formatCurrencyPrice(secondaryPrice, currency).formatted}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleQuickAddGarment(product)}
                        className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-700 text-white'
                            : 'bg-stone-950 hover:bg-stone-800 text-amber-300'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>أُضيف للسلة</span>
                          </>
                        ) : (
                          <>
                            {activeRole === 'factory' ? (
                              <Package className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <span>
                              {activeRole === 'factory' || product.saleType === 'wholesale'
                                ? 'طلب سيريا / جملة'
                                : 'أضف للسلة'}
                            </span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="py-2.5 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        title="عرض المقاسات بالسنتيمتر cm والتفاصيل"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" />
                        <span>التفاصيل</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom 1-Line Guarantee & Easy Next Step */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-600 border-t border-stone-100">
          <div className="flex flex-wrap items-center gap-2">
            <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>توصيل لـ 58 ولاية مع معاينة المقاسات بالـ cm قبل الدفع</span>
            <span aria-hidden="true">·</span>
            <span>صافي التاجر والمصنع 97%–99%</span>
            <span aria-hidden="true">·</span>
            <span>منصة وساطة محايدة (0 د.ج مسؤولية)</span>
          </div>
          <button
            type="button"
            onClick={() => onExploreFullCatalog(effectiveSaleFilter)}
            className="font-black text-stone-950 hover:text-amber-800 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>تصفح بقية موديلات الكتالوج الكامل</span>
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
});
