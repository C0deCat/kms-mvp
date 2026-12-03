import { pdfRegion, type PdfRegion } from '@kms/contracts';

export function parsePdfRegion(value?: string | null): PdfRegion | undefined {
  if (!value || !/^\d+(?:\.\d+)?(?:,\d+(?:\.\d+)?){3}$/.test(value)) return;
  const [left, top, right, bottom] = value.split(',').map(Number);
  const result = pdfRegion.safeParse({ left, top, right, bottom });
  return result.success ? result.data : undefined;
}

export function formatPdfRegion({ left, top, right, bottom }: PdfRegion) {
  return [left, top, right, bottom].map((value) => Number(value.toFixed(3))).join(',');
}

export function PdfRegionPreview({ region }: { region: PdfRegion }) {
  return (
    <svg
      className="pdf-region-preview"
      viewBox="0 0 100 100"
      width="52"
      height="64"
      preserveAspectRatio="none"
      role="img"
      aria-label="Положение выделенной области на странице"
    >
      <rect x="1" y="1" width="98" height="98" fill="var(--surface, #fffcf5)" stroke="currentColor" />
      <rect
        x={region.left}
        y={region.top}
        width={region.right - region.left}
        height={region.bottom - region.top}
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
      />
    </svg>
  );
}
