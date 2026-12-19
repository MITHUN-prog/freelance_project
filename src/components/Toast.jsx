import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  const Icon = toast.tone === 'error' ? AlertCircle : CheckCircle2;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4">
      <div
        key={toast.id}
        className="flex animate-pop items-center gap-2.5 rounded-full bg-maroon-900 px-5 py-3 text-sm font-medium text-white shadow-2xl"
      >
        <Icon size={18} className={toast.tone === 'error' ? 'text-red-300' : 'text-gold'} />
        {toast.message}
      </div>
    </div>
  );
}
