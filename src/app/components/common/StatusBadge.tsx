import { cn } from '../ui/utils';
import type { Status } from '../../data/mockData';

const statusConfig: Record<Status, { label: string; className: string }> = {
  certified: {
    label: 'სერთიფიცირებული',
    className: 'bg-green-50 text-green-700 border-green-200',
  },
  pending_payment: {
    label: 'გადახდის მოლოდინში',
    className: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  },
  defective: {
    label: 'დახარვეზებული',
    className: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  },
  suspended: {
    label: 'შეჩერებული',
    className: 'bg-red-50 text-red-700 border-red-200',
  },
  reviewing: {
    label: 'განხილვის პროცესში',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  category_change: {
    label: 'კატეგორიის ცვლილება',
    className: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  registering: {
    label: 'რეგისტრაციის პროცესში',
    className: 'bg-gray-100 text-gray-600 border-gray-200',
  },
};

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs border',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}

export { statusConfig };
