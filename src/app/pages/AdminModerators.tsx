import { useState } from 'react';
import { Plus, ChevronRight, UserPlus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '../components/ui/sheet';
import { cn } from '../components/ui/utils';
import { moderators, type Moderator } from '../data/mockData';

interface PermissionRowProps {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

function PermissionRow({ label, checked, onChange }: PermissionRowProps) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
      <span className="text-sm text-foreground">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

interface NewModeratorSheetProps {
  open: boolean;
  onClose: () => void;
  editing?: Moderator | null;
}

function NewModeratorSheet({ open, onClose, editing }: NewModeratorSheetProps) {
  const [perms, setPerms] = useState({
    confirmApplication: editing?.permissions.confirmApplication ?? true,
    defectApplication: editing?.permissions.defectApplication ?? true,
    editApplication: editing?.permissions.editApplication ?? false,
    deleteApplication: editing?.permissions.deleteApplication ?? false,
    mountainCategory: editing?.permissions.mountainCategory ?? true,
    alpineCategory: editing?.permissions.alpineCategory ?? false,
    skiCategory: editing?.permissions.skiCategory ?? false,
  });

  const setPerm = (key: keyof typeof perms) => (val: boolean) =>
    setPerms((p) => ({ ...p, [key]: val }));

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-[440px] max-w-[440px] p-0 flex flex-col" aria-describedby={undefined}>
        <SheetHeader className="px-6 pt-5 pb-4 border-b border-border flex-shrink-0">
          <SheetTitle className="text-base flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            {editing ? 'მოდერატორის რედაქტირება' : 'ახალი მოდერატორი'}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {/* Basic info */}
          <div>
            <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-3">ძირითადი ინფორმაცია</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-sm">სახელი</Label>
                  <Input defaultValue={editing?.firstName} className="h-9 text-sm" placeholder="სახელი" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">გვარი</Label>
                  <Input defaultValue={editing?.lastName} className="h-9 text-sm" placeholder="გვარი" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">ელ-ფოსტა</Label>
                <Input defaultValue={editing?.email} type="email" className="h-9 text-sm" placeholder="name@tourism.gov.ge" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">ტელეფონი</Label>
                <Input defaultValue={editing?.phone} className="h-9 text-sm" placeholder="+995 5XX XXX XXX" />
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div>
            <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-3">წვდომის უფლებები</h3>
            <div className="rounded-lg border border-border px-4">
              <PermissionRow label="განაცხადის დადასტურება" checked={perms.confirmApplication} onChange={setPerm('confirmApplication')} />
              <PermissionRow label="განაცხადის დახარვეზება" checked={perms.defectApplication} onChange={setPerm('defectApplication')} />
              <PermissionRow label="განაცხადის რედაქტირება" checked={perms.editApplication} onChange={setPerm('editApplication')} />
              <PermissionRow label="განაცხადის წაშლა" checked={perms.deleteApplication} onChange={setPerm('deleteApplication')} />
            </div>
          </div>

          {/* Category permissions */}
          <div>
            <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-3">კატეგორიების წვდომა</h3>
            <div className="rounded-lg border border-border px-4">
              <PermissionRow label="სამთო კატეგორია (სამ)" checked={perms.mountainCategory} onChange={setPerm('mountainCategory')} />
              <PermissionRow label="ალპური კატეგორია (ალპ)" checked={perms.alpineCategory} onChange={setPerm('alpineCategory')} />
              <PermissionRow label="სათხილამურო კატეგორია (სათხ)" checked={perms.skiCategory} onChange={setPerm('skiCategory')} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border px-6 py-4 flex items-center justify-end gap-2 flex-shrink-0">
          <Button variant="outline" size="sm" className="h-9" onClick={onClose}>
            გაუქმება
          </Button>
          <Button size="sm" className="h-9">
            შენახვა
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default function AdminModerators() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editing, setEditing] = useState<Moderator | null>(null);

  const handleEdit = (mod: Moderator) => {
    setEditing(mod);
    setSheetOpen(true);
  };

  const handleNew = () => {
    setEditing(null);
    setSheetOpen(true);
  };

  return (
    <div>
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-border flex items-center justify-between">
        <div>
          <h1 className="text-lg text-foreground" style={{ fontWeight: 600 }}>მოდერატორები</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{moderators.length} მოდერატორი სულ</p>
        </div>
        <Button size="sm" className="h-9 gap-1.5" onClick={handleNew}>
          <Plus className="w-4 h-4" />
          ახალი მოდერატორი
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {['სახელი', 'გვარი', 'ელ-ფოსტა', 'ტელეფონი', 'სტატუსი', 'შექმნის თარიღი', ''].map((col) => (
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
            {moderators.map((mod) => (
              <tr
                key={mod.id}
                className="border-b border-border hover:bg-accent/40 cursor-pointer transition-colors group"
                onClick={() => handleEdit(mod)}
              >
                <td className="px-6 py-3.5">
                  <span className="text-sm text-foreground">{mod.firstName}</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-sm text-foreground">{mod.lastName}</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-sm text-muted-foreground">{mod.email}</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-sm text-muted-foreground">{mod.phone}</span>
                </td>
                <td className="px-6 py-3.5">
                  <span
                    className={cn(
                      'inline-flex items-center px-2 py-0.5 rounded-full text-xs border',
                      mod.status === 'active'
                        ? 'bg-green-50 text-green-700 border-green-200'
                        : 'bg-gray-100 text-gray-600 border-gray-200'
                    )}
                  >
                    {mod.status === 'active' ? 'აქტიური' : 'არააქტიური'}
                  </span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-sm text-muted-foreground">{mod.createdAt}</span>
                </td>
                <td className="px-6 py-3.5">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-7 h-7 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(mod);
                    }}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <NewModeratorSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        editing={editing}
      />
    </div>
  );
}