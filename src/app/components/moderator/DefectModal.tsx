import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface DefectModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (field: string, comment: string) => void;
  documentName?: string;
}

const defectFields = [
  'პასპორტი',
  'პირადობის მოწმობა',
  'სამედიცინო ცნობა',
  'კვალიფიკაციის სერთიფიკატი',
  'სადაზღვევო პოლისი',
  'განათლების დიპლომი',
  'ფოტოსურათი',
  'კატეგორიის სერთიფიკატი',
  'სხვა',
];

export function DefectModal({ open, onClose, onSubmit, documentName }: DefectModalProps) {
  const [field, setField] = useState(documentName || '');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!field) { setError('აირჩიეთ დახარვეზებული ველი'); return; }
    if (!comment.trim()) { setError('კომენტარი სავალდებულოა'); return; }
    onSubmit(field, comment);
    setField('');
    setComment('');
    setError('');
    onClose();
  };

  const handleClose = () => {
    setField('');
    setComment('');
    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle className="text-base">განაცხადის დახარვეზება</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-1">
          <div className="space-y-1.5">
            <Label className="text-sm">დახარვეზებული ველი</Label>
            <Select value={field} onValueChange={(v) => { setField(v); setError(''); }}>
              <SelectTrigger className="h-9 text-sm bg-white border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] hover:border-[#a1a1a1] hover:shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)] transition-shadow">
                <SelectValue placeholder="აირჩიეთ ველი..." />
              </SelectTrigger>
              <SelectContent>
                {defectFields.map((f) => (
                  <SelectItem key={f} value={f} className="text-sm">{f}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-sm">კომენტარი</Label>
            <Textarea
              value={comment}
              onChange={(e) => { setComment(e.target.value); setError(''); }}
              placeholder="აღწერეთ, რა უნდა შეიცვალოს..."
              rows={4}
              className="text-sm resize-none"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600">{error}</p>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" size="sm" onClick={handleClose}>
            გაუქმება
          </Button>
          <Button size="sm" onClick={handleSubmit}>
            გაგზავნა
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}