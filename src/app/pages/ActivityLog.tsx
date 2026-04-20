import { useState } from 'react';
import { Clock, CheckCircle2, XCircle, Circle, AlertTriangle, Search } from 'lucide-react';
import { Input } from '../components/ui/input';
import { cn } from '../components/ui/utils';
import { guides } from '../data/mockData';
import { StatusBadge } from '../components/common/StatusBadge';
import type { Status } from '../data/mockData';

interface LogEntry {
  id: string;
  date: string;
  action: string;
  moderator: string;
  guideName: string;
  guideId: string;
  status?: Status;
  comment?: string;
}

// Flatten all activity logs
const allEntries: LogEntry[] = guides
  .flatMap((g) =>
    g.activityLog.map((e) => ({
      id: `${g.id}-${e.id}`,
      date: e.date,
      action: e.action,
      moderator: e.moderator,
      guideName: `${g.firstName} ${g.lastName}`,
      guideId: g.personalId,
      status: e.status,
      comment: e.comment,
    }))
  )
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 50);

function getEntryIcon(status?: Status) {
  if (!status) return { icon: Circle, cls: 'bg-gray-300' };
  const map: Partial<Record<Status, { icon: React.ElementType; cls: string }>> = {
    certified: { icon: CheckCircle2, cls: 'bg-green-500' },
    reviewing: { icon: Circle, cls: 'bg-blue-500' },
    defective: { icon: AlertTriangle, cls: 'bg-yellow-500' },
    suspended: { icon: XCircle, cls: 'bg-red-500' },
    registering: { icon: Circle, cls: 'bg-gray-400' },
  };
  return map[status] || { icon: Circle, cls: 'bg-gray-300' };
}

export default function ActivityLog() {
  const [search, setSearch] = useState('');

  const filtered = allEntries.filter((e) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      e.guideName.toLowerCase().includes(q) ||
      e.action.toLowerCase().includes(q) ||
      e.moderator.toLowerCase().includes(q) ||
      e.guideId.includes(q)
    );
  });

  return (
    <div>
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-border flex items-center justify-between">
        <div>
          <h1 className="text-lg text-foreground" style={{ fontWeight: 600 }}>აქტივობის ლოგი</h1>
          <p className="text-sm text-muted-foreground mt-0.5">სისტემაში განხორციელებული ყველა ქმედება</p>
        </div>
        <div className="relative w-60">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ძიება..."
            className="pl-9 h-9 text-sm"
          />
        </div>
      </div>

      {/* Log entries table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {['თარიღი', 'გიდი', 'ქმედება', 'სტატუსი', 'მოდერატორი', 'კომენტარი'].map((col) => (
                <th
                  key={col}
                  className="px-6 py-3 text-left text-xs text-muted-foreground whitespace-nowrap"
                  style={{ fontWeight: 500 }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry) => {
              const { icon: Icon, cls } = getEntryIcon(entry.status);
              return (
                <tr
                  key={entry.id}
                  className="border-b border-border hover:bg-accent/30 transition-colors"
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                      <span className="text-xs text-muted-foreground whitespace-nowrap font-mono">
                        {entry.date}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    <div>
                      <p className="text-sm text-foreground">{entry.guideName}</p>
                      <p className="text-xs text-muted-foreground font-mono">{entry.guideId.slice(0, 6)}•••</p>
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className={cn('w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0', cls)}>
                        <Icon className="w-2.5 h-2.5 text-white" />
                      </div>
                      <span className="text-sm text-foreground">{entry.action}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    {entry.status ? (
                      <StatusBadge status={entry.status} />
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="text-sm text-muted-foreground">{entry.moderator}</span>
                  </td>
                  <td className="px-6 py-3.5 max-w-xs">
                    {entry.comment ? (
                      <span className="text-xs text-muted-foreground truncate block" title={entry.comment}>
                        {entry.comment}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-sm text-muted-foreground">
                  ჩანაწერები არ მოიძებნა
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-3 border-t border-border">
        <p className="text-xs text-muted-foreground">{filtered.length} ჩანაწერი</p>
      </div>
    </div>
  );
}