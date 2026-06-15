import { useRef, useEffect, useCallback, useState } from 'react';
import { QRConfig } from '../types';
import { formatQRContent, validateContent } from '../utils/formatters';
import { drawQRToCanvas, downloadCanvasPNG, copyCanvasToClipboard } from '../utils/qrCanvas';

type CopyStatus = 'idle' | 'success' | 'error';

export function useQRGenerator(config: QRConfig, trustedDomains: string[]) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [logoObjectUrl, setLogoObjectUrl] = useState<string | null>(null);
  const [hasQR, setHasQR] = useState(false);

  useEffect(() => {
    if (!config.logoFile) {
      setLogoObjectUrl(null);
      return;
    }
    const url = URL.createObjectURL(config.logoFile);
    setLogoObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [config.logoFile]);

  const generate = useCallback(async () => {
    const validationError = validateContent(config, trustedDomains);
    if (validationError) {
      setError(validationError);
      setHasQR(false);
      return;
    }
    if (!canvasRef.current) return;

    setError(null);
    setIsGenerating(true);
    try {
      const content = formatQRContent(config);
      await drawQRToCanvas(canvasRef.current, content, {
        size: config.size,
        fgColor: config.fgColor,
        bgColor: config.bgColor,
        useLogo: config.useLogo,
        useWhiteLogo: config.useWhiteLogo,
        logoSrc: logoObjectUrl ?? undefined,
      });
      setHasQR(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to generate QR code.';
      setError(msg);
      setHasQR(false);
    } finally {
      setIsGenerating(false);
    }
  }, [config, logoObjectUrl, trustedDomains]);

  // Auto-regenerate whenever valid config or trusted domains change
  useEffect(() => {
    if (!validateContent(config, trustedDomains)) {
      generate();
    } else {
      setHasQR(false);
    }
  }, [generate, config, trustedDomains]);

  const download = useCallback(() => {
    if (!canvasRef.current || !hasQR) return;
    const type = config.contentType;
    downloadCanvasPNG(canvasRef.current, `qr-${type}-${Date.now()}.png`);
  }, [hasQR, config.contentType]);

  const copyToClipboard = useCallback(async () => {
    if (!canvasRef.current || !hasQR) return;
    try {
      await copyCanvasToClipboard(canvasRef.current);
      setCopyStatus('success');
    } catch {
      setCopyStatus('error');
    } finally {
      setTimeout(() => setCopyStatus('idle'), 2500);
    }
  }, [hasQR]);

  return { canvasRef, isGenerating, error, hasQR, copyStatus, download, copyToClipboard };
}
