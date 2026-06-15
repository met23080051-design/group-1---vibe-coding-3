import { ContentType } from '../types';

interface Tab {
  type: ContentType;
  label: string;
  icon: string;
}

const TABS: Tab[] = [
  { type: 'url',   label: 'URL',   icon: '🔗' },
  { type: 'text',  label: 'Text',  icon: '📝' },
  { type: 'email', label: 'Email', icon: '✉️' },
  { type: 'phone', label: 'Phone', icon: '📞' },
  { type: 'wifi',  label: 'WiFi',  icon: '📶' },
];

interface Props {
  selected: ContentType;
  onChange: (type: ContentType) => void;
}

export default function ContentTypeSelector({ selected, onChange }: Props) {
  return (
    <div className="card">
      <h2 className="section-title">Content Type</h2>
      <div className="grid grid-cols-5 gap-2">
        {TABS.map(({ type, label, icon }) => (
          <button
            key={type}
            onClick={() => onChange(type)}
            className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl text-xs font-medium
              transition-all duration-200 border
              ${selected === type
                ? 'bg-hsb border-hsb text-white shadow-md shadow-hsb/25'
                : 'bg-white border-slate-200 text-slate-500 hover:bg-hsb-subtle hover:text-hsb hover:border-hsb/40'
              }`}
          >
            <span className="text-lg leading-none">{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
