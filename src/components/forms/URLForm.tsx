import { ModerationBanner, AICheckingBadge } from '../ContentFormShared';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onLocalCheck?: (text: string) => void;
  onAICheck?: (text: string) => void;
  moderationError?: string | null;
  isAIChecking?: boolean;
}

function isValidUrl(v: string) {
  try {
    const u = new URL(v);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function URLForm({ value, onChange, onLocalCheck, onAICheck, moderationError, isAIChecking }: Props) {
  const valid = isValidUrl(value);

  const handleBlur = () => {
    let v = value.trim();
    if (v && !v.match(/^https?:\/\//i)) {
      v = `https://${v}`;
      onChange(v);
      onLocalCheck?.(v);
    }
    onAICheck?.(v);
  };

  return (
    <div className="space-y-3">
      <label className="form-label">Website URL</label>
      <div className="relative">
        <input
          type="url"
          className={`form-input pr-10 transition-colors ${
            moderationError
              ? 'border-red-400 focus:border-red-500 bg-red-50'
              : valid
              ? 'border-emerald-400 focus:border-emerald-500'
              : ''
          }`}
          placeholder="https://example.com"
          value={value}
          onChange={e => { onChange(e.target.value); onLocalCheck?.(e.target.value); }}
          onBlur={handleBlur}
          autoFocus
        />
        {valid && !moderationError && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500 text-sm select-none font-bold">
            ✓
          </span>
        )}
      </div>

      {moderationError ? (
        <ModerationBanner message={moderationError} />
      ) : isAIChecking ? (
        <AICheckingBadge />
      ) : (
        <p className="text-xs text-slate-400">
          {value && !valid
            ? 'Must start with http:// or https:// — will auto-fix on blur'
            : 'Must start with http:// or https://'}
        </p>
      )}
    </div>
  );
}
