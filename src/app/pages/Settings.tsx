import { Settings as SettingsIcon, Bell, Globe, Shield, Monitor } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { Input } from '../components/ui/input';

function Section({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center gap-2">
        <Icon className="w-4 h-4 text-muted-foreground" />
        <h3 className="text-sm text-foreground" style={{ fontWeight: 600 }}>{title}</h3>
      </div>
      <div className="px-5 py-4 space-y-4">{children}</div>
    </div>
  );
}

function ToggleRow({ label, description, defaultChecked = false }: { label: string; description?: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-0.5">
        <p className="text-sm text-foreground">{label}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <Switch defaultChecked={defaultChecked} className="flex-shrink-0 mt-0.5" />
    </div>
  );
}

export default function Settings() {
  return (
    <div>
      <div className="px-6 pt-6 pb-4 border-b border-border">
        <h1 className="text-lg text-foreground" style={{ fontWeight: 600 }}>პარამეტრები</h1>
        <p className="text-sm text-muted-foreground mt-0.5">სისტემის კონფიგურაცია და პრეფერენციები</p>
      </div>

      <div className="p-6 max-w-2xl space-y-5">
        <Section title="შეტყობინებები" icon={Bell}>
          <ToggleRow label="ელ-ფოსტის შეტყობინებები" description="ახალი განაცხადების შეტყობინება" defaultChecked />
          <ToggleRow label="სისტემური შეტყობინებები" description="სტატუსის ცვლილების შეტყობინება" defaultChecked />
          <ToggleRow label="დოკუმენტის ვადის გამაფრთხილებელი" description="ვადის ამოწურვამდე 30 დღით ადრე" defaultChecked />
        </Section>

        <Section title="ენა და რეგიონი" icon={Globe}>
          <div className="space-y-1.5">
            <Label className="text-sm">ინ��ერფეისის ენა</Label>
            <div className="flex items-center gap-2">
              {['ქართული', 'English'].map((l) => (
                <button
                  key={l}
                  className={`px-4 py-2 rounded-md text-sm border transition-colors ${l === 'ქართული' ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:bg-accent'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm">თარიღის ფორმატი</Label>
            <Input className="h-9 text-sm w-48" defaultValue="YYYY-MM-DD" />
          </div>
        </Section>

        <Section title="უსაფრთხოება" icon={Shield}>
          <ToggleRow label="ორ-ფაქტორიანი ავტენტიფიკაცია" description="დამატებითი დაცვის ფენა" />
          <ToggleRow label="სესიის ავტომატური დახურვა" description="30 წუთის არააქტიურობის შემდეგ" defaultChecked />
          <div className="space-y-1.5">
            <Label className="text-sm">მიმდინარე სესია</Label>
            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-accent/50 rounded-md px-3 py-2">
              <Monitor className="w-3.5 h-3.5" />
              <span>Chrome · Windows · თბილისი, Georgia</span>
              <span className="ml-auto text-green-600">აქტიური</span>
            </div>
          </div>
        </Section>

        <div className="flex justify-end pb-6">
          <Button size="sm" className="h-9">ცვლილებების შენახვა</Button>
        </div>
      </div>
    </div>
  );
}