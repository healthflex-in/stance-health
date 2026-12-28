import { normalizeAssetUrl } from "@/lib/constants";

// Media for /lp/general-physiotherapy lives in public/assets/images/lp/general-physiotherapy/ and is
// served from the asset bucket once `npm run upload-assets` has run.
// Videos stay on the site itself (normalizeAssetUrl keeps local .mp4 paths).
export function asset(path: string): string {
  return normalizeAssetUrl(`/assets/images/lp/general-physiotherapy/${path}`);
}
