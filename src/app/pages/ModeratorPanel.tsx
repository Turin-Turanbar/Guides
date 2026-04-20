import { useNavigate, useLocation } from 'react-router';
import {
  FileText,
  AlertTriangle,
  BadgeCheck,
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle,
  PauseCircle,
  CreditCard,
} from 'lucide-react';
import { tabCounts } from '../data/mockData';
import { cn } from '../components/ui/utils';

const applicationTotal = tabCounts.new + tabCounts.updating + tabCounts.category_add;
const attentionTotal = tabCounts.defective + tabCounts.suspended + tabCounts.pending_payment;
const certifiedTotal = tabCounts.certified;

interface BreakdownItem {
  label: string;
  count: number;
  icon: React.ElementType;
}

interface StatCardProps {
  label: string;
  count: number;
  icon: React.ElementType;
  iconClass: string;
  bgClass: string;
  path: string;
  breakdown: BreakdownItem[];
}

function StatCard({
  label,
  count,
  icon: Icon,
  iconClass,
  bgClass,
  path,
  breakdown,
}: StatCardProps) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(path)}
      className="border border-border rounded-lg p-5 bg-background hover:bg-accent/30 transition-colors cursor-pointer group bg-[#ffffff]"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn('w-9 h-9 rounded-md flex items-center justify-center', bgClass)}>
          <Icon className={cn('w-5 h-5', iconClass)} />
        </div>
        <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <p className="text-2xl text-foreground mb-0.5" style={{ fontWeight: 600 }}>
        {count}
      </p>
      <p className="text-sm text-muted-foreground">{label}</p>
      
    </div>
  );
}

const recentActivity = [
  {
    id: 'a1',
    text: 'მარიამ გელაშვილი — ახალი განცხადი შემოვიდა',
    time: '14 წუთის წინ',
    dot: 'bg-blue-500',
  },
  {
    id: 'a2',
    text: 'გოჩა ნიჟარაძე — სერთიფიკატი გაიცა',
    time: '1 საათის წინ',
    dot: 'bg-green-500',
  },
  {
    id: 'a3',
    text: 'ლია გაბისონია — კატეგორიის მოთხოვნა',
    time: '2 საათის წინ',
    dot: 'bg-indigo-500',
  },
  {
    id: 'a4',
    text: 'დავით ქობულია — სერთიფიკატი შეჩერდა',
    time: '3 საათის წინ',
    dot: 'bg-yellow-500',
  },
  {
    id: 'a5',
    text: 'ნინო ჯობავა — გადახდის მოლოდინში',
    time: 'გუშინ 17:40',
    dot: 'bg-orange-500',
  },
];

export default function ModeratorPanel() {
  const location = useLocation();
  const basePath = location.pathname.startsWith('/dashboard/admin') ? '/dashboard/admin' : '/dashboard';

  return (
    <div className="px-6 py-6 max-w-5xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-lg text-foreground" style={{ fontWeight: 600 }}>
          მთავარი
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          გიდების სერთიფიცირების მართვის მიმოხილვა
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard
          label="განცხადებები"
          count={applicationTotal}
          icon={FileText}
          iconClass="text-blue-600"
          bgClass="bg-blue-50"
          path={`${basePath}/applications`}
          breakdown={[
            { label: 'ახალი', count: tabCounts.new, icon: Clock },
            { label: 'პროცესში', count: tabCounts.updating, icon: Clock },
            { label: 'კატეგორია', count: tabCounts.category_add, icon: FileText },
          ]}
        />
        <StatCard
          label="საყურადღებო"
          count={attentionTotal}
          icon={AlertTriangle}
          iconClass="text-yellow-600"
          bgClass="bg-yellow-50"
          path={`${basePath}/attention`}
          breakdown={[
            { label: 'დახარვეზებული', count: tabCounts.defective, icon: XCircle },
            { label: 'შეჩერებული', count: tabCounts.suspended, icon: PauseCircle },
            { label: 'გადახდა', count: tabCounts.pending_payment, icon: CreditCard },
          ]}
        />
        <StatCard
          label="სერთიფიცირებული"
          count={certifiedTotal}
          icon={BadgeCheck}
          iconClass="text-green-600"
          bgClass="bg-green-50"
          path={`${basePath}/certified`}
          breakdown={[
            { label: 'სულ სერთიფიცირებული', count: certifiedTotal, icon: CheckCircle2 },
          ]}
        />
      </div>

      {/* Recent activity */}
      <div className="border border-border rounded-lg bg-background">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="text-sm text-foreground" style={{ fontWeight: 600 }}>
            ბოლო აქტივობა
          </h2>
        </div>
        <ul>
          {recentActivity.map((item, idx) => (
            <li
              key={item.id}
              className={cn(
                'flex items-center gap-3 px-5 py-3',
                idx < recentActivity.length - 1 && 'border-b border-border'
              )}
            >
              <span className={cn('w-2 h-2 rounded-full flex-shrink-0', item.dot)} />
              <span className="text-sm text-foreground flex-1">{item.text}</span>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}