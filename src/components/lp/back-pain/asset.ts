import { normalizeAssetUrl } from "@/lib/constants";

// Media for /lp/back-pain lives in public/assets/images/lp/back-pain/ and is
// served from the asset bucket once `npm run upload-assets` has run.
// Videos stay on the site itself (normalizeAssetUrl keeps local .mp4 paths).
export function asset(path: string): string {
  return normalizeAssetUrl(`/assets/images/lp/back-pain/${path}`);
}
