import type { ReactNode } from 'react';
import { AlertCircle, Archive, LoaderCircle, SearchX } from 'lucide-react';

export const money = (n: string | number) =>
  `₹${Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

export function Badge({ value }: { value: string }) {
  const key = value.toUpperCase().replaceAll(' ', '_');
  const styles: Record<string, string> = {
    ACTIVE: 'bg-emerald-500/15 text-emerald-700 ring-emerald-200',
    CONFIRMED: 'bg-emerald-500/15 text-emerald-700 ring-emerald-200',
    LEAD: 'bg-amber-500/15 text-amber-700 ring-amber-200',
    LOW: 'bg-amber-500/15 text-amber-700 ring-amber-200',
    DRAFT: 'bg-indigo-500/15 text-indigo-700 ring-indigo-200',
    INACTIVE: 'bg-slate-100 text-slate-700 ring-slate-200',
    CANCELLED: 'bg-rose-500/15 text-rose-700 ring-rose-200',
    IN: 'bg-emerald-500/15 text-emerald-700 ring-emerald-200',
    OUT: 'bg-rose-500/15 text-rose-700 ring-rose-200',
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${
        styles[key] || 'bg-slate-100 text-slate-700 ring-slate-200'
      }`}
    >
      {value.replaceAll('_', ' ')}
    </span>
  );
}

export function Error({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-center gap-2 rounded-3xl border border-rose-500/20 bg-rose-50 px-4 py-3 text-sm text-rose-700"
    >
      <AlertCircle size={17} />
      {message || 'Something went wrong. Please try again.'}
    </div>
  );
}

export function Loading() {
  return (
    <div className="flex min-h-36 items-center justify-center gap-2 text-sm text-slate-500">
      <LoaderCircle size={18} className="animate-spin" />
      Loading your data…
    </div>
  );
}

export function Empty({ label = 'Nothing to show yet', detail }: { label?: string; detail?: string }) {
  return (
    <div className="flex min-h-44 flex-col items-center justify-center px-6 py-10 text-center text-slate-600">
      <div className="mb-3 rounded-full bg-slate-100 p-3 text-slate-500">
        <Archive size={22} />
      </div>
      <p className="font-semibold text-slate-900">{label}</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        {detail || 'New records will appear here when they are available.'}
      </p>
    </div>
  );
}

export function SearchEmpty() {
  return (
    <div className="flex items-center gap-2 py-10 text-center text-sm text-slate-400">
      <SearchX size={18} />
      No matching results. Try changing your search.
    </div>
  );
}

export function SectionTitle({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-subtitle">{description}</p>}
      </div>
      {action}
    </div>
  );
}
