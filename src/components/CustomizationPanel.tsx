import { useRef } from 'react';
import { QRConfig, QRSize } from '../types';
import { sizeToCm } from '../utils/formatters';

type UpdateFn = <K extends keyof QRConfig>(key: K, value: QRConfig[K]) => void;

interface Props {
  config: QRConfig;
  update: UpdateFn;
}

const SIZES: QRSize[] = [150, 200, 300, 400, 500];

function printCm(px: number) {
  return sizeToCm(px).toFixed(1);
}

export default function CustomizationPanel({ config, update }: Props) {
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file && !file.type.startsWith('image/')) return;
    update('logoFile', file);
  };

  const clearLogo = () => {
    update('logoFile', null);
    if (logoInputRef.current) logoInputRef.current.value = '';
  };

  const smallForPrint = sizeToCm(config.size) < 2;

  return (
    <div className="card space-y-6">
      <h2 className="section-title">Customization</h2>

      {/* Size */}
      <div className="space-y-3">
        <label className="form-label">Size</label>
        <div className="grid grid-cols-5 gap-2">
          {SIZES.map(s => (
            <button
              key={s}
              onClick={() => update('size', s)}
              className={`py-2 rounded-lg text-xs font-medium border transition-all duration-150
                ${config.size === s
                  ? 'bg-hsb border-hsb text-white shadow-sm shadow-hsb/20'
                  : 'bg-white border-slate-200 text-slate-500 hover:bg-hsb-subtle hover:text-hsb hover:border-hsb/40'}`}
            >
              {s}
              <span className="block text-[10px] mt-0.5 opacity-70">{s}px</span>
            </button>
          ))}
        </div>

        {smallForPrint && (
          <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2.5 text-xs text-amber-700">
            <span className="mt-0.5 shrink-0">⚠️</span>
            <p>
              At 300 DPI print resolution, {config.size}×{config.size}px ≈{' '}
              <strong>{printCm(config.size)}cm × {printCm(config.size)}cm</strong> — below the
              recommended 2cm × 2cm minimum. Use 300px or larger for print.
            </p>
          </div>
        )}
      </div>

      {/* Colors */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="form-label">QR Color</label>
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-slate-300 shrink-0">
              <input
                type="color"
                className="absolute inset-0 w-[150%] h-[150%] -translate-x-2 -translate-y-2 cursor-pointer"
                value={config.fgColor}
                onChange={e => update('fgColor', e.target.value)}
              />
              <div
                className="absolute inset-0 rounded-lg pointer-events-none"
                style={{ background: config.fgColor }}
              />
            </div>
            <input
              type="text"
              className="form-input font-mono text-sm"
              value={config.fgColor}
              onChange={e => {
                const v = e.target.value;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) update('fgColor', v);
              }}
              maxLength={7}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="form-label">Background</label>
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-slate-300 shrink-0">
              <input
                type="color"
                className="absolute inset-0 w-[150%] h-[150%] -translate-x-2 -translate-y-2 cursor-pointer"
                value={config.bgColor}
                onChange={e => update('bgColor', e.target.value)}
              />
              <div
                className="absolute inset-0 rounded-lg pointer-events-none border border-slate-100"
                style={{ background: config.bgColor }}
              />
            </div>
            <input
              type="text"
              className="form-input font-mono text-sm"
              value={config.bgColor}
              onChange={e => {
                const v = e.target.value;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) update('bgColor', v);
              }}
              maxLength={7}
            />
          </div>
        </div>
      </div>

      {config.fgColor.toLowerCase() === config.bgColor.toLowerCase() && (
        <p className="text-xs text-red-500 flex items-center gap-1.5">
          <span>⚠️</span> QR color and background are the same — the code won't be scannable.
        </p>
      )}

      {/* Logo */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="form-label mb-0">Center Logo</label>
          <Toggle
            checked={config.useLogo}
            onChange={v => update('useLogo', v)}
            label={config.useLogo ? 'On' : 'Off'}
          />
        </div>

        {config.useLogo && (
          <div className="space-y-3 animate-fade-in">
            <div className="flex items-center gap-3">
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleLogoUpload}
              />
              <button
                onClick={() => logoInputRef.current?.click()}
                className="btn-secondary text-sm"
              >
                {config.logoFile ? 'Change Logo' : 'Upload Logo'}
              </button>
              {config.logoFile ? (
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="max-w-[120px] truncate">{config.logoFile.name}</span>
                  <button onClick={clearLogo} className="text-red-400 hover:text-red-600 transition-colors">✕</button>
                </div>
              ) : (
                <span className="text-xs text-slate-400">Using HSB default logo</span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <Toggle
                checked={config.useWhiteLogo}
                onChange={v => update('useWhiteLogo', v)}
                label="White tint"
              />
              <span className="text-xs text-slate-400">
                Recommended when QR background is dark
              </span>
            </div>

            <div className="rounded-xl bg-hsb-subtle border border-hsb/20 px-3 py-2 text-xs text-hsb flex items-center gap-2">
              <span>ℹ</span>
              Logo is scaled to 20% of QR size with white padding for maximum scannability.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`flex items-center gap-2 text-xs font-medium transition-colors
        ${checked ? 'text-hsb' : 'text-slate-400'}`}
    >
      <span
        className={`relative inline-flex w-9 h-5 rounded-full transition-colors duration-200 border
          ${checked ? 'bg-hsb border-hsb' : 'bg-slate-200 border-slate-300'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200
            ${checked ? 'translate-x-4' : 'translate-x-0'}`}
        />
      </span>
      {label}
    </button>
  );
}
