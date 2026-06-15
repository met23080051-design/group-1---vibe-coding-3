interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function PhoneForm({ value, onChange }: Props) {
  return (
    <div className="space-y-3">
      <label className="form-label">Phone Number</label>
      <input
        type="tel"
        className="form-input"
        placeholder="+84 912 345 678"
        value={value}
        onChange={e => onChange(e.target.value)}
        autoFocus
      />
      <p className="text-xs text-slate-400">
        Include country code for international use (e.g. +84 for Vietnam)
      </p>
    </div>
  );
}
