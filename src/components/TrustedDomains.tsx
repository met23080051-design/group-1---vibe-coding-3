import { useState } from 'react';

export const DEFAULT_TRUSTED_DOMAINS = ['hsb.edu.vn', 'vnu.edu.vn', 'zoom.us', 'youtube.com', 'facebook.com'];

interface Props {
  domains: string[];
  onChange: (domains: string[]) => void;
}

function normalizeDomain(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .split('/')[0]
    .split('?')[0];
}

export default function TrustedDomains({ domains, onChange }: Props) {
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState('');

  const add = () => {
    const domain = normalizeDomain(input);
    if (!domain) return;
    if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(domain)) {
      setInputError('Invalid domain format (e.g. example.com)');
      return;
    }
    if (domains.includes(domain)) {
      setInputError('Domain is already in the list.');
      return;
    }
    setInputError('');
    setInput('');
    onChange([...domains, domain]);
  };

  const remove = (d: string) => onChange(domains.filter(x => x !== d));
  const reset = () => onChange([...DEFAULT_TRUSTED_DOMAINS]);

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-1">
        <ShieldIcon />
        <h2 className="section-title mb-0">Trusted Domains Management</h2>
      </div>
      <p className="text-sm text-slate-500 mb-5 leading-relaxed">
        URLs from trusted domains can use query parameters (
        <code className="text-hsb bg-hsb-subtle px-1.5 py-0.5 rounded text-xs font-mono">?</code>
        ). Other domains will be blocked if they contain query strings.
      </p>

      <div className="flex gap-2">
        <input
          type="text"
          className="form-input"
          placeholder="example.com"
          value={input}
          onChange={e => { setInput(e.target.value); setInputError(''); }}
          onKeyDown={e => e.key === 'Enter' && add()}
          aria-label="Add trusted domain"
        />
        <button onClick={add} className="btn-primary shrink-0 flex items-center gap-1.5 px-4">
          <span className="text-base leading-none font-bold">+</span>
          Add
        </button>
      </div>

      {inputError && (
        <p className="mt-2 text-xs text-red-500 flex items-center gap-1.5">
          <span>⚠</span> {inputError}
        </p>
      )}

      <ul className="mt-4 space-y-2">
        {domains.length === 0 && (
          <li className="text-sm text-slate-400 text-center py-6 rounded-xl border-2 border-dashed border-slate-200">
            No trusted domains. All URLs with query strings will be blocked.
          </li>
        )}
        {domains.map(d => (
          <li
            key={d}
            className="group flex items-center justify-between rounded-xl
              bg-slate-50 border border-slate-200
              px-4 py-2.5
              hover:border-slate-300 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span className="text-sm text-slate-700 font-mono">{d}</span>
            </div>
            <button
              onClick={() => remove(d)}
              title={`Remove ${d}`}
              className="text-slate-300 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50"
            >
              <TrashIcon />
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
        <span className="text-xs text-slate-400">
          {domains.length} domain{domains.length !== 1 ? 's' : ''} trusted
        </span>
        <button
          onClick={reset}
          className="text-xs text-slate-400 hover:text-hsb transition-colors underline underline-offset-2"
        >
          Reset to defaults
        </button>
      </div>
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-hsb shrink-0 mb-[14px]">
      <path
        d="M8 1.5L2 4v4c0 3.31 2.55 6.41 6 7 3.45-.59 6-3.69 6-7V4L8 1.5z"
        stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"
      />
      <path d="M5.5 8l1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path
        d="M5 2h5M2 4.5h11M4.5 4.5l.7 8h4.6l.7-8M6 7v3.5M9 7v3.5"
        stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}
