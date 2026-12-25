/**
 * Single source of truth for public entry, store, join, and verification links.
 * Never returns ephemeral dev/preview hostnames (ais-dev-, localhost, 127.0.0.1)
 * or unpointed placeholder domains.
 */
export const CANONICAL_PUBLIC_APP_URL =
  'https://ais-pre-tlmm3kqogbxwjqxsxanobg-333389709635.europe-west2.run.app';

export function getPublicAppOrigin(): string {
  if (typeof window !== 'undefined') {
    const origin = window.location.origin;
    const protocol = window.location.protocol;
    if (
      origin &&
      origin !== 'null' &&
      (protocol === 'https:' || protocol === 'http:') &&
      !origin.includes('ais-dev-') &&
      !origin.includes('localhost') &&
      !origin.includes('127.0.0.1') &&
      !origin.includes('0.0.0.0')
    ) {
      return origin.replace(/\/+$/, '');
    }
  }
  return CANONICAL_PUBLIC_APP_URL;
}

export function buildStoreEntryUrl(vendorId: string): string {
  const cleanId = String(vendorId || '').trim();
  return `${getPublicAppOrigin()}/?store=${encodeURIComponent(cleanId)}`;
}

export function buildJoinEntryUrl(
  role: 'seller' | 'factory' | 'buyer',
  options?: { sale?: 'wholesale' | 'retail'; source?: string }
): string {
  const params = new URLSearchParams();
  params.set('join', role);
  if (options?.sale) {
    params.set('sale', options.sale);
  }
  if (options?.source) {
    params.set('source', options.source);
  }
  return `${getPublicAppOrigin()}/?${params.toString()}`;
}

export function buildTabEntryUrl(tab: string): string {
  return `${getPublicAppOrigin()}/?tab=${encodeURIComponent(tab)}`;
}

export function buildSitemapUrl(): string {
  return `${getPublicAppOrigin()}/sitemap.xml`;
}

export function buildBarcodeVerifyUrl(barcode: string): string {
  return `${getPublicAppOrigin()}/?tab=barcode&barcode=${encodeURIComponent(barcode)}`;
}
