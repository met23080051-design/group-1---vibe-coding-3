import { QRConfig, EmailData, WiFiData } from '../types';

export function formatQRContent(config: QRConfig): string {
  switch (config.contentType) {
    case 'url':
      return config.urlValue.trim();
    case 'text':
      return config.textValue;
    case 'email':
      return formatEmail(config.emailData);
    case 'phone':
      return `tel:${config.phoneValue.replace(/\s/g, '')}`;
    case 'wifi':
      return formatWiFi(config.wifiData);
  }
}

function formatEmail({ to, subject, body }: EmailData): string {
  let url = `mailto:${to.trim()}`;
  const params: string[] = [];
  if (subject.trim()) params.push(`subject=${encodeURIComponent(subject.trim())}`);
  if (body.trim()) params.push(`body=${encodeURIComponent(body.trim())}`);
  if (params.length) url += `?${params.join('&')}`;
  return url;
}

// Escape special characters per WiFi QR spec
function wifiEscape(str: string): string {
  return str.replace(/([\\;,":'])/g, '\\$1');
}

function formatWiFi({ ssid, password, security }: WiFiData): string {
  const s = wifiEscape(ssid);
  if (security === 'nopass') {
    return `WIFI:T:nopass;S:${s};;`;
  }
  const p = wifiEscape(password);
  return `WIFI:T:${security};S:${s};P:${p};;`;
}

export function getContentDescription(config: QRConfig): string {
  switch (config.contentType) {
    case 'url':
      return `Opens browser → ${config.urlValue || '(no URL entered)'}`;
    case 'text':
      return `Displays text: "${config.textValue || '(no text entered)'}"`;
    case 'email':
      return `Opens email app → ${config.emailData.to || '(no email entered)'}`;
    case 'phone':
      return `Opens dialer → ${config.phoneValue || '(no number entered)'}`;
    case 'wifi':
      return `Connects to WiFi "${config.wifiData.ssid || '(no SSID)'}" · Security: ${
        config.wifiData.security === 'nopass' ? 'Open / No Password' : config.wifiData.security
      }`;
  }
}

function extractHostname(url: string): string | null {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

function isDomainTrusted(hostname: string, trustedDomains: string[]): boolean {
  return trustedDomains.some(d => hostname === d || hostname.endsWith(`.${d}`));
}

export function validateContent(config: QRConfig, trustedDomains: string[] = []): string | null {
  switch (config.contentType) {
    case 'url': {
      if (!config.urlValue.trim()) return 'Please enter a URL.';
      if (!/^https?:\/\/.+/.test(config.urlValue.trim()))
        return 'URL must start with http:// or https://';
      if (config.urlValue.includes('?')) {
        const hostname = extractHostname(config.urlValue.trim());
        if (hostname && !isDomainTrusted(hostname, trustedDomains)) {
          return 'This domain is blocked because it contains unapproved query strings.';
        }
      }
      return null;
    }
    case 'text':
      return config.textValue.trim() ? null : 'Please enter some text.';
    case 'email': {
      if (!config.emailData.to.trim()) return 'Please enter an email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.emailData.to.trim()))
        return 'Please enter a valid email address.';
      return null;
    }
    case 'phone':
      return config.phoneValue.trim() ? null : 'Please enter a phone number.';
    case 'wifi': {
      if (!config.wifiData.ssid.trim()) return 'Please enter the network name (SSID).';
      if (config.wifiData.security !== 'nopass' && !config.wifiData.password.trim())
        return 'Please enter the WiFi password.';
      return null;
    }
  }
}

/** Returns cm size at a given DPI; used for the print-size warning. */
export function sizeToCm(px: number, dpi = 300): number {
  return (px / dpi) * 2.54;
}
