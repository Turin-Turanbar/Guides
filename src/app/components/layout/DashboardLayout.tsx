import { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router';
import {
  LayoutDashboard,
  ActivitySquare,
  Settings,
  Users,
  FileText,
  HelpCircle,
  Bell,
  Search,
  Mountain,
  ChevronRight,
  AlertTriangle,
  BadgeCheck,
} from 'lucide-react';
import { cn } from '../ui/utils';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  sub?: boolean;
}

const moderatorNav: NavItem[] = [
  { label: 'მთავარი', path: '/dashboard', icon: LayoutDashboard },
  { label: 'განცხადებები', path: '/dashboard/applications', icon: FileText, sub: true },
  { label: 'საყურადღებო', path: '/dashboard/attention', icon: AlertTriangle, sub: true },
  { label: 'სერთიფიცირებული', path: '/dashboard/certified', icon: BadgeCheck, sub: true },
  { label: 'აქტივობის ლოგი', path: '/dashboard/activity', icon: ActivitySquare },
  { label: 'პარამეტრები', path: '/dashboard/settings', icon: Settings },
];

const adminNav: NavItem[] = [
  { label: 'მთავარი', path: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'განცხადებები', path: '/dashboard/admin/applications', icon: FileText, sub: true },
  { label: 'საყურადღებო', path: '/dashboard/admin/attention', icon: AlertTriangle, sub: true },
  { label: 'სერთიფიცირებული', path: '/dashboard/admin/certified', icon: BadgeCheck, sub: true },
  { label: 'მოდერატორები', path: '/dashboard/admin/moderators', icon: Users },
  { label: 'მთ. გვერდის მართვა', path: '/dashboard/admin/content', icon: FileText },
  { label: 'FAQ', path: '/dashboard/admin/faq', icon: HelpCircle },
  { label: 'აქტივობის ლოგი', path: '/dashboard/admin/activity', icon: ActivitySquare },
  { label: 'პარამეტრები', path: '/dashboard/admin/settings', icon: Settings },
];

export function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = location.pathname.startsWith('/dashboard/admin');
  const navItems = isAdmin ? adminNav : moderatorNav;
  const [lang, setLang] = useState<'ქა' | 'EN'>('ქა');

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 border-r border-border flex flex-col bg-background">
        {/* Logo */}
        <div className="h-14 flex items-center gap-2 px-4 border-b border-border">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
            <Mountain className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-foreground truncate" style={{ fontWeight: 600 }}>
              სერტიფიკაცია
            </p>
            <p className="text-xs text-muted-foreground truncate">ეროვნული ტურიზმი</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-2 overflow-y-auto">
          <ul className="space-y-0.5">
            {navItems.map((item, idx) => {
              const Icon = item.icon;

              // Determine active state
              const isActive =
                item.path === '/dashboard'
                  ? location.pathname === '/dashboard'
                  : item.path === '/dashboard/admin'
                  ? location.pathname === '/dashboard/admin'
                  : location.pathname.startsWith(item.path);

              // Check if this sub-item follows a non-sub parent (draw a subtle connector)
              const prevItem = navItems[idx - 1];
              const isFirstSub = item.sub && prevItem && !prevItem.sub;
              const nextItem = navItems[idx + 1];
              const isLastSub = item.sub && (!nextItem || !nextItem.sub);

              return (
                <li key={item.path}>
                  {/* Subtle top spacer before first sub-item */}
                  {isFirstSub && <div className="h-0.5" />}

                  <NavLink
                    to={item.path}
                    className={cn(
                      'flex items-center gap-2.5 py-2 rounded-md text-sm transition-colors',
                      item.sub ? 'pl-8 pr-3' : 'px-3',
                      isActive
                        ? 'bg-accent text-foreground'
                        : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                    )}
                  >
                    <Icon
                      className={cn(
                        'flex-shrink-0',
                        item.sub ? 'w-3.5 h-3.5' : 'w-4 h-4'
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </NavLink>

                  {/* Subtle bottom spacer after last sub-item */}
                  {isLastSub && <div className="h-0.5" />}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Role Switcher */}
        <div className="px-3 pb-2">
          <button
            onClick={() => navigate(isAdmin ? '/dashboard' : '/dashboard/admin')}
            className="w-full flex items-center justify-between px-3 py-2 rounded-md text-xs text-muted-foreground hover:bg-accent/60 hover:text-foreground transition-colors border border-border"
          >
            <span>{isAdmin ? 'მოდერატორის ხედი' : 'ადმინის ხედი'}</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* User footer */}
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-xs text-primary" style={{ fontWeight: 600 }}>
                {isAdmin ? 'ა' : 'ნ'}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm text-foreground truncate" style={{ fontWeight: 500 }}>
                {isAdmin ? 'ადმინ გელაშვილი' : 'ნინო კვარაცხელია'}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {isAdmin ? 'ადმინისტრატორი' : 'მოდერატორი'}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* TopBar */}
        <header className="h-14 border-b border-border flex items-center gap-4 px-6 bg-background flex-shrink-0 sticky top-0 z-20">
          <div className="flex-1 max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                className="pl-9 h-9 bg-accent/50 border-transparent focus:border-border text-sm"
                placeholder="ძიება..."
              />
            </div>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <Button variant="ghost" size="icon" className="w-9 h-9 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
            <div className="flex items-center border border-border rounded-md overflow-hidden ml-1">
              {(['ქა', 'EN'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={cn(
                    'px-3 py-1.5 text-xs transition-colors',
                    lang === l
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent'
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <div className="h-full"><Outlet /></div>
        </main>
      </div>
    </div>
  );
}