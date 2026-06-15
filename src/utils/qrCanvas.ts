import QRCode from 'qrcode';

export interface DrawOptions {
  size: number;
  fgColor: string;
  bgColor: string;
  useLogo: boolean;
  useWhiteLogo: boolean;
  logoSrc?: string;
}

// Default to the HSB institutional logo served from /public
export const DEFAULT_LOGO_URL = '/hsb-logo.svg';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load logo image'));
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

async function embedLogo(
  canvas: HTMLCanvasElement,
  logoSrc: string,
  size: number,
  useWhiteLogo: boolean,
): Promise<void> {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const logo = await loadImage(logoSrc);

  // Scale logo to 20% of QR size, preserving natural aspect ratio
  const maxDim = Math.floor(size * 0.20);
  const aspect = (logo.naturalWidth || 1200) / (logo.naturalHeight || 1668);
  let logoW: number, logoH: number;
  if (aspect >= 1) {
    logoW = maxDim;
    logoH = Math.round(maxDim / aspect);
  } else {
    logoH = maxDim;
    logoW = Math.round(maxDim * aspect);
  }

  const pad = Math.ceil(maxDim * 0.18);
  const x = Math.floor((size - logoW) / 2);
  const y = Math.floor((size - logoH) / 2);

  // Always use white background for the logo badge (ensures contrast with QR pattern)
  ctx.fillStyle = '#ffffff';
  drawRoundedRect(ctx, x - pad, y - pad, logoW + pad * 2, logoH + pad * 2, 8);
  ctx.fill();

  // Optional thin border around the badge
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, x - pad, y - pad, logoW + pad * 2, logoH + pad * 2, 8);
  ctx.stroke();

  if (useWhiteLogo) {
    const off = document.createElement('canvas');
    off.width = logoW;
    off.height = logoH;
    const offCtx = off.getContext('2d')!;
    offCtx.drawImage(logo, 0, 0, logoW, logoH);
    offCtx.globalCompositeOperation = 'source-in';
    offCtx.fillStyle = '#ffffff';
    offCtx.fillRect(0, 0, logoW, logoH);
    ctx.drawImage(off, x, y);
  } else {
    ctx.drawImage(logo, x, y, logoW, logoH);
  }
}

export async function drawQRToCanvas(
  canvas: HTMLCanvasElement,
  data: string,
  options: DrawOptions
): Promise<void> {
  const { size, fgColor, bgColor, useLogo, useWhiteLogo, logoSrc } = options;

  await QRCode.toCanvas(canvas, data, {
    width: size,
    margin: 2,
    color: { dark: fgColor, light: bgColor },
    errorCorrectionLevel: 'H', // 30% damage tolerance — required for center logo
  });

  if (useLogo) {
    const src = logoSrc ?? DEFAULT_LOGO_URL;
    await embedLogo(canvas, src, size, useWhiteLogo);
  }
}

export function downloadCanvasPNG(canvas: HTMLCanvasElement, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function copyCanvasToClipboard(canvas: HTMLCanvasElement): Promise<void> {
  if (!navigator.clipboard?.write) {
    throw new Error('Clipboard API not supported in this browser or context (requires HTTPS).');
  }
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error('Canvas to blob failed'))), 'image/png');
  });
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
}
