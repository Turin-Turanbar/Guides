import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '../ui/sheet';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  AlertTriangle,
  Pencil,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  Circle,
  ChevronRight,
} from 'lucide-react';
import { cn } from '../ui/utils';
import type { Guide, GuideDocument, Status } from '../../data/mockData';
import { StatusBadge } from '../common/StatusBadge';
import { DefectModal } from './DefectModal';

interface DetailPanelProps {
  guide: Guide | null;
  open: boolean;
  onClose: () => void;
}

const categoryColors: Record<string, string> = {
  სამთო: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ალპური: 'bg-blue-50 text-blue-700 border-blue-200',
  სათხილამურო: 'bg-indigo-50 text-indigo-700 border-indigo-200',
};

function DocStatusPill({ status }: { status: GuideDocument['docStatus'] }) {
  const map = {
    valid: { label: 'მოქმედი', cls: 'bg-green-50 text-green-700 border-green-200' },
    expiring: { label: 'იწურება', cls: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    expired: { label: 'ვადაგასული', cls: 'bg-red-50 text-red-700 border-red-200' },
  };
  const { label, cls } = map[status];
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs border', cls)}>
      {label}
    </span>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between py-3 border-b border-border last:border-0 group">
      <span className="text-sm text-muted-foreground w-40 flex-shrink-0">{label}</span>
      <div className="flex items-center gap-2 flex-1 justify-end">
        <span className="text-sm text-foreground text-right">{value}</span>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 flex items-center justify-center rounded hover:bg-accent">
          <Pencil className="w-3 h-3 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}

const statusTimelineConfig: Partial<Record<Status | string, { color: string; icon: React.ElementType }>> = {
  certified: { color: 'bg-green-500', icon: CheckCircle2 },
  reviewing: { color: 'bg-blue-500', icon: Circle },
  defective: { color: 'bg-yellow-500', icon: XCircle },
  suspended: { color: 'bg-red-500', icon: XCircle },
  registering: { color: 'bg-gray-400', icon: Circle },
  default: { color: 'bg-gray-400', icon: Circle },
};

export function DetailPanel({ guide, open, onClose }: DetailPanelProps) {
  const [defectOpen, setDefectOpen] = useState(false);
  const [defectDoc, setDefectDoc] = useState('');

  if (!guide) return null;

  const handleDefect = (doc?: string) => {
    setDefectDoc(doc || '');
    setDefectOpen(true);
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onClose}>
        <SheetContent
          side="right"
          className="w-[600px] max-w-[600px] p-0 flex flex-col"
          aria-describedby={undefined}
        >
          {/* Panel Header */}
          <SheetHeader className="px-6 pt-5 pb-4 border-b border-border flex-shrink-0">
            <div className="flex items-start justify-between">
              <div>
                <SheetTitle className="text-base">
                  {guide.firstName} {guide.lastName}
                </SheetTitle>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-muted-foreground font-mono">{guide.personalId}</span>
                  <StatusBadge status={guide.status} />
                </div>
              </div>
            </div>

            {/* Soft Lock Warning */}
            {guide.lockedBy && (
              <div className="mt-3 flex items-start gap-2 rounded-md bg-amber-50 border border-amber-200 px-3 py-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-amber-800">
                    მოდერატორი <strong>{guide.lockedBy}</strong> ამ განაცხადს ამჟამად ნახულობს.
                  </p>
                </div>
                <button className="text-xs text-amber-700 underline flex-shrink-0 flex items-center gap-0.5">
                  ჩაბლოკვა <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            )}
          </SheetHeader>

          {/* Tabs + Scrollable content */}
          <Tabs defaultValue="personal" className="flex-1 flex flex-col min-h-0 gap-0">
            <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent px-6 h-auto pb-0 flex-shrink-0 gap-0">
              {[
                { value: 'personal', label: 'პერსონალური ინფ.' },
                { value: 'documents', label: 'დოკუმენტები' },
                { value: 'categories', label: 'კატეგორიები' },
                { value: 'activity', label: 'ისტორია' },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent text-xs px-3 py-2.5"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="flex-1 overflow-y-auto">
              {/* Personal Info Tab */}
              <TabsContent value="personal" className="mt-0 px-6 py-2">
                <div>
                  <InfoRow label="სახელი" value={guide.firstName} />
                  <InfoRow label="გვარი" value={guide.lastName} />
                  <InfoRow label="პირადი ნომერი" value={guide.personalId} />
                  <InfoRow label="დაბადების თარიღი" value={guide.dateOfBirth} />
                  <InfoRow label="მოქალაქეობა" value={guide.nationality} />
                  <InfoRow label="ტელეფონი" value={guide.phone} />
                  <InfoRow label="ელ-ფოსტა" value={guide.email} />
                  <InfoRow label="მისამართი" value={guide.address} />
                  <InfoRow label="რეგისტრაცია" value={guide.registrationDate} />
                </div>
              </TabsContent>

              {/* Documents Tab */}
              <TabsContent value="documents" className="mt-0 px-6 py-2">
                <div className="space-y-2 pt-2">
                  {guide.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex flex-col gap-3 rounded-lg border border-border p-3 hover:bg-accent/30 transition-colors"
                    >
                      {/* Top row: icon + text + status */}
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-foreground">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">ვადა: {doc.expiryDate}</p>
                        </div>
                        <DocStatusPill status={doc.docStatus} />
                      </div>
                      {/* Bottom row: actions */}
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 flex-1 px-2 text-xs text-green-700 border-green-200 hover:bg-green-50"
                        >
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          დადასტურება
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 flex-shrink-0 px-2 text-xs text-red-700 border-red-200 hover:bg-red-50"
                          onClick={() => handleDefect(doc.name)}
                        >
                          <XCircle className="w-3 h-3 mr-1" />
                          დახარვეზება
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Categories Tab */}
              <TabsContent value="categories" className="mt-0 px-6 py-2">
                <div className="space-y-3 pt-2">
                  {guide.categories.map((cat) => (
                    <div key={cat} className="rounded-lg border border-border overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-3 bg-accent/30 border-b border-border">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              'inline-flex items-center px-2 py-0.5 rounded-full text-xs border',
                              categoryColors[cat]
                            )}
                          >
                            {cat}
                          </span>
                          <span className="text-sm text-foreground">{cat} კატეგორია</span>
                        </div>
                        <Badge variant="outline" className="text-xs h-5">მოთხოვნილი</Badge>
                      </div>
                      <div className="px-4 py-3 space-y-2">
                        <div className="flex items-center gap-3">
                          <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm">{cat} სპეციალიზაცია — სერთიფიკატი</p>
                            <p className="text-xs text-muted-foreground">ვადა: 2026-09-01</p>
                          </div>
                          <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">მოქმედი</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm">განათლების დიპლომი</p>
                            <p className="text-xs text-muted-foreground">გაცემა: 2018-06-20</p>
                          </div>
                          <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">მოქმედი</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Activity Log Tab */}
              <TabsContent value="activity" className="mt-0 px-6 py-4">
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-3.5 top-2 bottom-2 w-px bg-border" />
                  <div className="space-y-4 ml-0">
                    {guide.activityLog.map((entry) => {
                      const cfg =
                        statusTimelineConfig[entry.status || 'default'] ||
                        statusTimelineConfig['default']!;
                      const Icon = cfg.icon;
                      return (
                        <div key={entry.id} className="flex gap-4 relative">
                          <div
                            className={cn(
                              'w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-background',
                              cfg.color
                            )}
                          >
                            <Icon className="w-3.5 h-3.5 text-white" />
                          </div>
                          <div className="flex-1 pb-1 min-w-0">
                            <p className="text-sm text-foreground">{entry.action}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{entry.moderator}</p>
                            {entry.comment && (
                              <p className="text-xs text-muted-foreground mt-1 bg-accent/50 rounded px-2 py-1">
                                {entry.comment}
                              </p>
                            )}
                            <div className="flex items-center gap-1 mt-1">
                              <Clock className="w-3 h-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">{entry.date}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>

          {/* Sticky Bottom Actions */}
          <div className="border-t border-border px-6 py-4 flex items-center justify-between gap-2 flex-shrink-0 bg-background">
            <Button
              variant="destructive"
              size="sm"
              className="h-9"
              onClick={() => handleDefect()}
            >
              უარყოფა
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-9">
                შენახვა
              </Button>
              <Button size="sm" className="h-9">
                დადასტურება
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <DefectModal
        open={defectOpen}
        onClose={() => setDefectOpen(false)}
        onSubmit={(field, comment) => {
          console.log('Defect submitted:', field, comment);
        }}
        documentName={defectDoc}
      />
    </>
  );
}