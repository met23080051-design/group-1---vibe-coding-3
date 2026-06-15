import { QRConfig } from '../types';
import { getContentDescription, validateContent } from '../utils/formatters';
import { useQRGenerator } from '../hooks/useQRGenerator';

interface Props {
  config: QRConfig;
  trustedDomains: string[];
}

export default function QRPreview({ config, trustedDomains }: Props) {
  const { canvasRef, isGenerating, error, hasQR, copyStatus, download, copyToClipboard } =
    useQRGenerator(config, trustedDomains);

  const validationError = validateContent(config, trustedDomains);
  const description = getContentDescription(config);

  return (
    <div className="flex flex-col gap-4">
      {/* Canvas card */}
      <div className="card flex flex-col items-center gap-4">
        <h2 className="section-title self-start">Preview</h2>

        <div
          className={`relative flex items-center justify-center rounded-2xl overflow-hidden
            transition-all duration-300 shadow-lg border border-slate-100
            ${isGenerating ? 'opacity-60' : 'opacity-100'}`}
          style={{ width: config.size, height: config.size, maxWidth: '100%' }}
        >
          <canvas
            ref={canvasRef}
            width={config.size}
            height={config.size}
            className="block max-w-full h-auto animate-pulse-once"
            style={{ imageRendering: 'pixelated' }}
          />

          {isGenerating && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm rounded-2xl">
              <div className="w-8 h-8 border-2 border-hsb border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {/* Empty state */}
          {!isGenerating && !hasQR && !error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center
              bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <span className="text-4xl mb-2 opacity-30">⬛</span>
              <p className="text-sm text-slate-400">Fill in the form to generate</p>
            </div>
          )}
        </div>

        {/* Error */}
        {(error || validationError) && (
          <div className="w-full rounded-lg bg-red-50 border border-red-200 px-3 py-2.5 text-sm text-red-600 flex items-start gap-2">
            <span className="shrink-0 font-bold">✕</span>
            <span>{validationError ?? error}</span>
          </div>
        )}

        {/* Description note */}
        {hasQR && !error && (
          <div className="w-full rounded-lg bg-hsb-subtle border border-hsb/15 px-3 py-2.5">
            <p className="text-xs text-hsb mb-0.5 uppercase tracking-wider font-semibold">What it does</p>
            <p className="text-sm text-slate-600">{description}</p>
          </div>
        )}

        <p className="text-xs text-slate-400">
          {config.size} × {config.size} px · Error correction: H (30%)
        </p>
      </div>

      {/* Action buttons */}
      <div className="card space-y-3">
        <h2 className="section-title">Export</h2>
        <button
          onClick={download}
          disabled={!hasQR}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          <DownloadIcon />
          Download PNG
        </button>

        <button
          onClick={copyToClipboard}
          disabled={!hasQR}
          className={`btn-secondary w-full flex items-center justify-center gap-2
            ${copyStatus === 'success' ? 'border-green-400 text-green-600 bg-green-50' : ''}
            ${copyStatus === 'error' ? 'border-red-300 text-red-500 bg-red-50' : ''}`}
        >
          {copyStatus === 'success' ? (
            <><CheckIcon /> Copied!</>
          ) : copyStatus === 'error' ? (
            <><span>✕</span> Copy failed (HTTPS required)</>
          ) : (
            <><CopyIcon /> Copy to Clipboard</>
          )}
        </button>
      </div>
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M8 1v9M4 7l4 3 4-3M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-7A1.5 1.5 0 0 0 1 3.5v7A1.5 1.5 0 0 0 2.5 12H4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M2.5 8.5l3.5 3.5 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
