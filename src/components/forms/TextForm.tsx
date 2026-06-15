import { ModerationBanner, AICheckingBadge } from '../ContentFormShared';

const WARN_AT = 300;
const MAX_SAFE = 500;

interface Props {
  value: string;
  onChange: (v: string) => void;
  onLocalCheck?: (text: string) => void;
  onAICheck?: (text: string) => void;
  moderationError?: string | null;
  isAIChecking?: boolean;
}

export default function TextForm({ value, onChange, onLocalCheck, onAICheck, moderationError, isAIChecking }: Props) {
  const len = new TextEncoder().encode(value).length;
  const overLimit = len > MAX_SAFE;
  const nearLimit = len >= WARN_AT && !overLimit;

  const counterColor = overLimit ? 'text-red-500' : nearLimit ? 'text-amber-500' : 'text-slate-400';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="form-label mb-0">Plain Text</label>
        <span className={`text-xs tabular-nums ${counterColor}`}>
          {len} / {MAX_SAFE} bytes
        </span>
      </div>

      <textarea
        className={`form-input resize-none transition-colors ${
          moderationError
            ? 'border-red-400 focus:border-red-500 bg-red-50'
            : overLimit
            ? 'border-amber-400 focus:border-amber-500 bg-amber-50/30'
            : ''
        }`}
        rows={4}
        placeholder="Xin chào! Enter any text here — Vietnamese characters supported."
        value={value}
        onChange={e => { onChange(e.target.value); onLocalCheck?.(e.target.value); }}
        onBlur={e => onAICheck?.(e.target.value)}
        autoFocus
      />

      {moderationError ? (
        <ModerationBanner message={moderationError} />
      ) : isAIChecking ? (
        <AICheckingBadge />
      ) : overLimit ? (
        <p className="text-xs text-amber-600">
          Content exceeds {MAX_SAFE} bytes — QR code may not scan reliably on all devices.
        </p>
      ) : (
        <p className="text-xs text-slate-400">
          Supports all Unicode characters including Vietnamese (UTF-8)
        </p>
      )}
    </div>
  );
}
