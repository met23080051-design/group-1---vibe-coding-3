import { EmailData } from '../../types';

interface Props {
  data: EmailData;
  onChange: (data: EmailData) => void;
}

export default function EmailForm({ data, onChange }: Props) {
  const set = (key: keyof EmailData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...data, [key]: e.target.value });

  return (
    <div className="space-y-3">
      <div>
        <label className="form-label">To (Email Address)</label>
        <input type="email" className="form-input" placeholder="recipient@example.com" value={data.to} onChange={set('to')} autoFocus />
      </div>
      <div>
        <label className="form-label">
          Subject <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <input type="text" className="form-input" placeholder="Hello from QR!" value={data.subject} onChange={set('subject')} />
      </div>
      <div>
        <label className="form-label">
          Message Body <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <textarea className="form-input resize-none" rows={3} placeholder="Pre-filled email body…" value={data.body} onChange={set('body')} />
      </div>
    </div>
  );
}
