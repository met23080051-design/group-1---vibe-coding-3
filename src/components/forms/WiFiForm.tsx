import { useState } from 'react';
import { WiFiData, WifiSecurity } from '../../types';

interface Props {
  data: WiFiData;
  onChange: (data: WiFiData) => void;
}

const SECURITY_OPTIONS: { value: WifiSecurity; label: string }[] = [
  { value: 'WPA', label: 'WPA / WPA2' },
  { value: 'WEP', label: 'WEP' },
  { value: 'nopass', label: 'No Password (Open)' },
];

export default function WiFiForm({ data, onChange }: Props) {
  const [showPwd, setShowPwd] = useState(false);
  const set = (key: keyof WiFiData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => onChange({ ...data, [key]: e.target.value });

  return (
    <div className="space-y-3">
      <div>
        <label className="form-label">Network Name (SSID)</label>
        <input type="text" className="form-input" placeholder="MyHomeNetwork" value={data.ssid} onChange={set('ssid')} autoFocus />
      </div>

      <div>
        <label className="form-label">Security Type</label>
        <select
          className="form-input"
          value={data.security}
          onChange={e => onChange({ ...data, security: e.target.value as WifiSecurity })}
        >
          {SECURITY_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {data.security !== 'nopass' && (
        <div>
          <label className="form-label">Password</label>
          <div className="relative">
            <input
              type={showPwd ? 'text' : 'password'}
              className="form-input pr-14"
              placeholder="WiFi password"
              value={data.password}
              onChange={set('password')}
            />
            <button
              type="button"
              onClick={() => setShowPwd(p => !p)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors text-xs font-medium"
            >
              {showPwd ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
      )}

      <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-500 font-mono break-all">
        Preview:{' '}
        {data.security === 'nopass'
          ? `WIFI:T:nopass;S:${data.ssid || 'SSID'};;`
          : `WIFI:T:${data.security};S:${data.ssid || 'SSID'};P:${data.password ? '••••' : ''};;`}
      </div>
    </div>
  );
}
