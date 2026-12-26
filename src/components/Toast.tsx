import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 px-gutter-md py-3 rounded-lg bg-graphite-ink text-light-on-primary shadow-lg flex items-center gap-gutter-sm max-w-[calc(100vw-2.5rem)]"
    >
      <CheckCircle2
        className="w-5 h-5 text-cheese-amber shrink-0"
        aria-hidden="true"
      />
      <span className="font-label text-label-md truncate">{message}</span>
    </div>
  );
}
