export function ModerationBanner({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2.5">
      <span className="text-red-500 shrink-0 mt-0.5">🚫</span>
      <p className="text-xs text-red-600 font-medium leading-relaxed">{message}</p>
    </div>
  );
}

export function AICheckingBadge() {
  return (
    <div className="flex items-center gap-2 text-xs text-hsb">
      <span className="w-3 h-3 rounded-full border border-hsb border-t-transparent animate-spin shrink-0" />
      AI đang kiểm tra nội dung… / Verifying with AI…
    </div>
  );
}
