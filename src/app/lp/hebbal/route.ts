import hebbalHtml from "./hebbal-html";

// The Hebbal launch page is a self-contained HTML design (its own navbar,
// footer, styles and scripts), so it is returned as a full document rather
// than rendered inside the site layout.
export const dynamic = "force-static";

export function GET() {
  return new Response(hebbalHtml, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
