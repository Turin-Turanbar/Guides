import { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Facebook, Instagram, Youtube, Phone, Mail, Check, Save } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { cn } from '../components/ui/utils';

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <h3 className="text-sm text-foreground" style={{ fontWeight: 600 }}>{title}</h3>
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

export default function AdminContent() {
  const [dragging, setDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [saved, setSaved] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-border">
        <h1 className="text-lg text-foreground" style={{ fontWeight: 600 }}>მთავარი გვერდის მართვა</h1>
        <p className="text-sm text-muted-foreground mt-0.5">საიტის კონტენტისა და პარამეტრების მართვა</p>
      </div>

      <div className="p-6 space-y-5 max-w-3xl">
        {/* Header Image Card */}
        <Card title="ჰედერის ფოტო">
          <div className="space-y-3">
            {previewUrl ? (
              <div className="relative rounded-md overflow-hidden border border-border">
                <img src={previewUrl} alt="Header preview" className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setPreviewUrl(null)}
                    className="h-8 text-xs"
                  >
                    შეცვლა
                  </Button>
                </div>
              </div>
            ) : (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  'border-2 border-dashed rounded-lg h-40 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors',
                  dragging
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-muted-foreground/50 hover:bg-accent/30'
                )}
              >
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                  <Upload className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="text-center">
                  <p className="text-sm text-foreground">ფაილის ატვირთვა ან გადმოთრევა</p>
                  <p className="text-xs text-muted-foreground mt-0.5">PNG, JPG, WEBP — მაქს. 5MB</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            )}
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-muted flex items-center justify-center">
                <ImageIcon className="w-3 h-3 text-muted-foreground" />
              </div>
              <span className="text-xs text-muted-foreground">რეკომენდებული ზომა: 1920×600px</span>
            </div>
          </div>
        </Card>

        {/* About Project Card */}
        <Card title="პროექტის შესახებ">
          <div className="space-y-1.5">
            <Label className="text-sm">ტექსტი</Label>
            <Textarea
              rows={5}
              className="text-sm resize-none"
              defaultValue="საქართველოს ეროვნული ტურიზმის ადმინისტრაცია გიდების სერტიფიცირების პლატფორმაზე შეგიძლიათ: დარეგისტრირდეთ სერტიფიცირებული გიდის სტატუსის მოსაპოვებლად, გაარკვიოთ სერტიფიცირების მოთხოვნები და განახლოთ თქვენი სერტიფიკატი."
            />
            <p className="text-xs text-muted-foreground">მაქს. 500 სიმბოლო</p>
          </div>
        </Card>

        {/* Footer Card */}
        <Card title="ფუტერი — საკონტაქტო ინფორმაცია">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-sm flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                  ტელეფონი
                </Label>
                <Input
                  className="h-9 text-sm bg-white border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] hover:border-[#a1a1a1] hover:shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)] transition-shadow"
                  defaultValue="+995 32 2 43 00 00"
                  placeholder="+995 32 2..."
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                  ელ-ფოსტა
                </Label>
                <Input
                  className="h-9 text-sm bg-white border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] hover:border-[#a1a1a1] hover:shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)] transition-shadow"
                  defaultValue="info@tourism.gov.ge"
                  placeholder="info@..."
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-sm flex items-center gap-1.5">
                <Facebook className="w-3.5 h-3.5 text-muted-foreground" />
                Facebook URL
              </Label>
              <Input
                className="h-9 text-sm bg-white border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] hover:border-[#a1a1a1] hover:shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)] transition-shadow"
                defaultValue="https://facebook.com/georgiatourism"
                placeholder="https://facebook.com/..."
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-sm flex items-center gap-1.5">
                <Instagram className="w-3.5 h-3.5 text-muted-foreground" />
                Instagram URL
              </Label>
              <Input
                className="h-9 text-sm bg-white border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] hover:border-[#a1a1a1] hover:shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)] transition-shadow"
                defaultValue="https://instagram.com/georgiatourism"
                placeholder="https://instagram.com/..."
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-sm flex items-center gap-1.5">
                <Youtube className="w-3.5 h-3.5 text-muted-foreground" />
                YouTube URL
              </Label>
              <Input
                className="h-9 text-sm bg-white border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] hover:border-[#a1a1a1] hover:shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)] transition-shadow"
                defaultValue="https://youtube.com/@georgiatourism"
                placeholder="https://youtube.com/..."
              />
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end pt-2 pb-6">
          <Button size="sm" className="h-9 gap-2" onClick={handleSave}>
            {saved ? (
              <><Check className="w-3.5 h-3.5" /> შენახულია</>
            ) : (
              <><Save className="w-3.5 h-3.5" /> ცვლილებების შენახვა</>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}