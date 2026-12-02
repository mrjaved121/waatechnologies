import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Query parameters left over from the old WordPress / WooCommerce site
// (shop filters, grid settings, add-to-cart links, WordPress search).
// Google still crawls URLs like /shop/?filter_color=brown&per_row=4 and
// reports them as Soft 404s, because the new shop has no such filters.
// Strip these parameters with a permanent redirect so every old variant
// lands on the one clean page.
const LEGACY_PARAMS = /^(filter_[a-z_]+|query_type_[a-z_]+|per_page|per_row|shop_view|orderby|add-to-cart|remove_item|_wpnonce|s|post_type|product_cat|product_tag)$/;

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  let changed = false;
  for (const key of [...url.searchParams.keys()]) {
    if (LEGACY_PARAMS.test(key)) {
      url.searchParams.delete(key);
      changed = true;
    }
  }
  if (!changed) return NextResponse.next();
  return NextResponse.redirect(url, 308);
}

// Only the two paths that carried WooCommerce query strings.
// /product-category/* already redirects to /shop in next.config.ts and
// lands here with its query string.
export const config = {
  matcher: ['/', '/shop'],
};
