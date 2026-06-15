import { useState } from 'react';
import { QRConfig, ContentType } from './types';
import ContentTypeSelector from './components/ContentTypeSelector';
import ContentForm from './components/ContentForm';
import CustomizationPanel from './components/CustomizationPanel';
import QRPreview from './components/QRPreview';
import TrustedDomains, { DEFAULT_TRUSTED_DOMAINS } from './components/TrustedDomains';
import { useContentModeration } from './hooks/useContentModeration';

const DEFAULT_CONFIG: QRConfig = {
  contentType: 'url',
  urlValue: '',
  textValue: '',
  emailData: { to: '', subject: '', body: '' },
  phoneValue: '',
  wifiData: { ssid: '', password: '', security: 'WPA' },
  size: 300,
  fgColor: '#1a365d',
  bgColor: '#ffffff',
  useLogo: true,
  useWhiteLogo: false,
  logoFile: null,
};

type UpdateFn = <K extends keyof QRConfig>(key: K, value: QRConfig[K]) => void;

export default function App() {
  const [config, setConfig] = useState<QRConfig>(DEFAULT_CONFIG);
  const [trustedDomains, setTrustedDomains] = useState<string[]>(DEFAULT_TRUSTED_DOMAINS);
  const {
    moderationError,
    isGeminiChecking,
    checkLocal,
    checkWithGemini,
    clearErrors,
  } = useContentModeration();

  const update: UpdateFn = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleTypeChange = (type: ContentType) => {
    update('contentType', type);
    clearErrors();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
          {/* HSB logo mark */}
          <div className="w-10 h-10 rounded-xl bg-hsb flex items-center justify-center shrink-0 shadow-md shadow-hsb/25">
            <img src="/hsb-logo.svg" alt="HSB" className="w-7 h-7 object-contain brightness-0 invert" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-800 leading-tight">QR Code Generator</h1>
            <p className="text-xs text-slate-400">Trường Quản trị và Kinh doanh — HSB</p>
          </div>

          <div className="ml-auto hidden sm:flex items-center gap-2">
            <span className="text-xs text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
              Vite · React · Tailwind
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <TrustedDomains domains={trustedDomains} onChange={setTrustedDomains} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-6 items-start">
          {/* Left: Config */}
          <div className="space-y-4">
            <ContentTypeSelector selected={config.contentType} onChange={handleTypeChange} />
            <ContentForm
              config={config}
              update={update}
              onLocalCheck={checkLocal}
              onAICheck={checkWithGemini}
              moderationError={moderationError}
              isAIChecking={isGeminiChecking}
            />
            <CustomizationPanel config={config} update={update} />
          </div>

          {/* Right: Preview — sticky on desktop */}
          <div className="lg:sticky lg:top-20">
            <QRPreview config={config} trustedDomains={trustedDomains} />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 mt-12 py-6 text-center text-slate-400 text-xs">
        QR Code Generator · {new Date().getFullYear()} · HSB — Đại học Quốc gia Hà Nội
      </footer>
    </div>
  );
}

export type { UpdateFn };
