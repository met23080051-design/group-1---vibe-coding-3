import { QRConfig } from '../types';
import URLForm from './forms/URLForm';
import TextForm from './forms/TextForm';
import EmailForm from './forms/EmailForm';
import PhoneForm from './forms/PhoneForm';
import WiFiForm from './forms/WiFiForm';

type UpdateFn = <K extends keyof QRConfig>(key: K, value: QRConfig[K]) => void;

interface Props {
  config: QRConfig;
  update: UpdateFn;
  onLocalCheck: (text: string) => void;
  onAICheck: (text: string) => void;
  moderationError: string | null;
  isAIChecking: boolean;
}

const TITLES: Record<QRConfig['contentType'], string> = {
  url: 'Website URL',
  text: 'Plain Text',
  email: 'Email Address',
  phone: 'Phone Number',
  wifi: 'WiFi Network',
};

export default function ContentForm({
  config,
  update,
  onLocalCheck,
  onAICheck,
  moderationError,
  isAIChecking,
}: Props) {
  return (
    <div className="card animate-fade-in">
      <h2 className="section-title">{TITLES[config.contentType]}</h2>

      {config.contentType === 'url' && (
        <URLForm
          value={config.urlValue}
          onChange={v => update('urlValue', v)}
          onLocalCheck={onLocalCheck}
          onAICheck={onAICheck}
          moderationError={moderationError}
          isAIChecking={isAIChecking}
        />
      )}
      {config.contentType === 'text' && (
        <TextForm
          value={config.textValue}
          onChange={v => update('textValue', v)}
          onLocalCheck={onLocalCheck}
          onAICheck={onAICheck}
          moderationError={moderationError}
          isAIChecking={isAIChecking}
        />
      )}
      {config.contentType === 'email' && (
        <EmailForm data={config.emailData} onChange={v => update('emailData', v)} />
      )}
      {config.contentType === 'phone' && (
        <PhoneForm value={config.phoneValue} onChange={v => update('phoneValue', v)} />
      )}
      {config.contentType === 'wifi' && (
        <WiFiForm data={config.wifiData} onChange={v => update('wifiData', v)} />
      )}
    </div>
  );
}
