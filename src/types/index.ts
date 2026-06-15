export type ContentType = 'url' | 'text' | 'email' | 'phone' | 'wifi';

export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';

export type QRSize = 150 | 200 | 300 | 400 | 500;

export interface EmailData {
  to: string;
  subject: string;
  body: string;
}

export interface WiFiData {
  ssid: string;
  password: string;
  security: WifiSecurity;
}

export interface QRConfig {
  contentType: ContentType;
  urlValue: string;
  textValue: string;
  emailData: EmailData;
  phoneValue: string;
  wifiData: WiFiData;
  size: QRSize;
  fgColor: string;
  bgColor: string;
  useLogo: boolean;
  useWhiteLogo: boolean;
  logoFile: File | null;
}
