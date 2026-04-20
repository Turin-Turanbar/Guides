import { useState } from 'react';
import { Plus, Pencil, Trash2, GripVertical, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../components/ui/alert-dialog';
import { cn } from '../components/ui/utils';
import { faqItems as initialItems, type FAQItem } from '../data/mockData';

export default function AdminFAQ() {
  const [items, setItems] = useState<FAQItem[]>(initialItems);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editItem, setEditItem] = useState<Partial<FAQItem>>({});
  const [isNew, setIsNew] = useState(false);

  const handleAdd = () => {
    setEditItem({ question: '', answer: '' });
    setIsNew(true);
    setEditOpen(true);
  };

  const handleEdit = (item: FAQItem) => {
    setEditItem(item);
    setIsNew(false);
    setEditOpen(true);
  };

  const handleSave = () => {
    if (!editItem.question?.trim() || !editItem.answer?.trim()) return;
    if (isNew) {
      const newItem: FAQItem = {
        id: `f${Date.now()}`,
        question: editItem.question,
        answer: editItem.answer,
        order: items.length + 1,
      };
      setItems((prev) => [...prev, newItem]);
    } else {
      setItems((prev) =>
        prev.map((i) => (i.id === editItem.id ? { ...i, ...editItem } : i))
      );
    }
    setEditOpen(false);
    setEditItem({});
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setDeleteId(null);
  };

  const toggleExpand = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-border flex items-center justify-between">
        <div>
          <h1 className="text-lg text-foreground" style={{ fontWeight: 600 }}>ხშირად დასმული კითხვები (FAQ)</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} კითხვა სულ</p>
        </div>
        <Button size="sm" className="h-9 gap-1.5" onClick={handleAdd}>
          <Plus className="w-4 h-4" />
          FAQ-ის დამატება
        </Button>
      </div>

      {/* FAQ List */}
      <div className="p-6 max-w-3xl space-y-2">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-lg border border-border bg-card overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 group">
              {/* Drag handle */}
              <div className="cursor-grab text-muted-foreground/40 hover:text-muted-foreground flex-shrink-0">
                <GripVertical className="w-4 h-4" />
              </div>

              {/* Order number */}
              <span className="text-xs text-muted-foreground w-5 flex-shrink-0 text-center">
                {idx + 1}
              </span>

              {/* Question text */}
              <button
                className="flex-1 text-left text-sm text-foreground hover:text-foreground/80 transition-colors min-w-0"
                onClick={() => toggleExpand(item.id)}
              >
                {item.question}
              </button>

              {/* Actions */}
              <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-7 h-7"
                  onClick={() => handleEdit(item)}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-7 h-7 text-red-500 hover:text-red-600 hover:bg-red-50"
                  onClick={() => setDeleteId(item.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>

              {/* Expand toggle */}
              <button
                onClick={() => toggleExpand(item.id)}
                className="text-muted-foreground hover:text-foreground flex-shrink-0 w-6 h-6 flex items-center justify-center"
              >
                {expanded === item.id ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Expanded answer */}
            {expanded === item.id && (
              <div className="border-t border-border px-4 py-4 bg-accent/20">
                <p className="text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
              </div>
            )}
          </div>
        ))}

        {items.length === 0 && (
          <div className="flex flex-col items-center justify-center h-32 text-center">
            <p className="text-sm text-muted-foreground">FAQ ჩანაწერები არ მოიძებნა</p>
            <Button variant="outline" size="sm" className="mt-3 h-8 text-xs" onClick={handleAdd}>
              <Plus className="w-3.5 h-3.5 mr-1" />
              პირველი კითხვის დამატება
            </Button>
          </div>
        )}
      </div>

      {/* Edit/Add Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-lg" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle className="text-base">
              {isNew ? 'FAQ-ის დამატება' : 'FAQ-ის რედაქტირება'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-1">
            <div className="space-y-1.5">
              <Label className="text-sm">კითხვა</Label>
              <Input
                value={editItem.question || ''}
                onChange={(e) => setEditItem((p) => ({ ...p, question: e.target.value }))}
                className="text-sm h-9"
                placeholder="შეიყვანეთ კითხვა..."
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">პასუხი</Label>
              <Textarea
                value={editItem.answer || ''}
                onChange={(e) => setEditItem((p) => ({ ...p, answer: e.target.value }))}
                rows={5}
                className="text-sm resize-none"
                placeholder="შეიყვანეთ პასუხი..."
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => setEditOpen(false)}>
              გაუქმება
            </Button>
            <Button size="sm" onClick={handleSave}>
              შენახვა
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>კითხვის წაშლა</AlertDialogTitle>
            <AlertDialogDescription className="text-sm">
              დარწმუნებული ხართ, რომ გსურთ ამ FAQ ჩანაწერის წაშლა? ეს მოქმედება შეუქცევადია.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>გაუქმება</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => deleteId && handleDelete(deleteId)}
            >
              წაშლა
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}