import { useState, useMemo } from 'react';
import { ChevronRight, Copy, Check, Filter } from 'lucide-react';
import { DatePicker } from './DatePicker';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { cn } from '../ui/utils';
import {
  guides,
  tabCounts,
  type Guide,
  type TabType,
  type Category,
} from '../../data/mockData';
import { DetailPanel } from './DetailPanel';

const categoryColors: Record<Category, string> = {
  სამთო: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ალპური: 'bg-blue-50 text-blue-700 border-blue-200',
  სათხილამურო: 'bg-indigo-50 text-indigo-700 border-indigo-200',
};

function PersonalIdCell({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className="flex items-center gap-1.5 group/cell"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="font-mono text-xs text-muted-foreground">
        {hovered ? id : `${id.slice(0, 4)}•••••`}
      </span>
      {hovered && (
        <button
          onClick={handleCopy}
          className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded hover:bg-accent transition-colors"
        >
          {copied ? (
            <Check className="w-3 h-3 text-green-600" />
          ) : (
            <Copy className="w-3 h-3 text-muted-foreground" />
          )}
        </button>
      )}
    </div>
  );
}

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);
  return (
    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
      <span className="text-xs text-primary" style={{ fontWeight: 500 }}>
        {initials}
      </span>
    </div>
  );
}

function GuideTable({
  data,
  onRowClick,
}: {
  data: Guide[];
  onRowClick: (g: Guide) => void;
}) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-sm text-muted-foreground">
        ჩანაწერები არ მოიძებნა
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            {[
              'პირადი ნომერი',
              'ფოტო',
              'სახელი',
              'გვარი',
              'ტელეფონი',
              'ელ-ფოსტა',
              'კატეგორიები',
              'რეგისტრაცია',
              '',
            ].map((col) => (
              <th
                key={col}
                className="px-4 py-2.5 text-left text-xs text-muted-foreground whitespace-nowrap"
                style={{ fontWeight: 500 }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((guide) => (
            <tr
              key={guide.id}
              className="border-b border-border hover:bg-accent/40 cursor-pointer transition-colors group"
              onClick={() => onRowClick(guide)}
            >
              <td className="px-4 py-3">
                <PersonalIdCell id={guide.personalId} />
              </td>
              <td className="px-4 py-3">
                <Avatar name={`${guide.firstName} ${guide.lastName}`} />
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-foreground">{guide.firstName}</span>
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-foreground">{guide.lastName}</span>
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-muted-foreground">{guide.phone}</span>
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-muted-foreground">{guide.email}</span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1 flex-wrap">
                  {guide.categories.map((cat) => (
                    <span
                      key={cat}
                      className={cn(
                        'inline-flex items-center px-1.5 py-0.5 rounded text-xs border',
                        categoryColors[cat]
                      )}
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-muted-foreground">{guide.registrationDate}</span>
              </td>
              <td className="px-4 py-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-7 h-7 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRowClick(guide);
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
  );
}

export interface TabConfig {
  value: TabType;
  label: string;
}

interface GuideListPageProps {
  title: string;
  description: string;
  tabs: TabConfig[];
  /** If true, hides the tab bar and just shows the single tab's content */
  hideTabs?: boolean;
}

export function GuideListPage({
  title,
  description,
  tabs,
  hideTabs = false,
}: GuideListPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>(tabs[0].value);
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);

  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterNationality, setFilterNationality] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const tabData = useMemo(
    () => guides.filter((g) => g.tabType === activeTab),
    [activeTab]
  );

  const filteredData = useMemo(() => {
    return tabData.filter((g) => {
      if (filterCategory !== 'all' && !g.categories.includes(filterCategory as Category))
        return false;
      if (filterNationality !== 'all' && g.nationality !== filterNationality) return false;
      if (startDate && g.registrationDate < startDate) return false;
      if (endDate && g.registrationDate > endDate) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          g.personalId.includes(q) ||
          g.firstName.toLowerCase().includes(q) ||
          g.lastName.toLowerCase().includes(q) ||
          g.email.toLowerCase().includes(q) ||
          g.phone.includes(q)
        );
      }
      return true;
    });
  }, [tabData, filterCategory, filterNationality, search, startDate, endDate]);

  const handleRowClick = (guide: Guide) => {
    setSelectedGuide(guide);
    setPanelOpen(true);
  };

  const handlePanelClose = () => {
    setPanelOpen(false);
    setTimeout(() => setSelectedGuide(null), 300);
  };

  const hasFilters =
    filterCategory !== 'all' || filterNationality !== 'all' || !!search || !!startDate || !!endDate;

  return (
    <div className="flex flex-col h-full">
      {/* Page Header */}
      <div className="px-6 pt-6 pb-4 border-b border-border flex-shrink-0">
        <h1 className="text-lg text-foreground" style={{ fontWeight: 600 }}>
          {title}
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as TabType)}
        className="flex-1 flex flex-col min-h-0 gap-0"
      >
        {/* Tab bar — only shown if more than 1 tab */}
        {!hideTabs && tabs.length > 1 && (
          <div className="px-6 py-4 flex-shrink-0">
            <TabsList className="bg-[#f5f5f5] h-auto p-[3px] gap-0 rounded-lg flex-wrap">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="rounded-md text-sm px-3 py-1 gap-2 transition-all data-[state=active]:bg-white data-[state=active]:shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)] data-[state=active]:border data-[state=active]:border-[#e5e5e5] data-[state=inactive]:text-muted-foreground"
                >
                  {tab.label}
                  <span
                    className={cn(
                      'inline-flex items-center justify-center w-5 h-5 rounded-full text-xs',
                      activeTab === tab.value
                        ? 'bg-foreground text-background'
                        : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {tabCounts[tab.value]}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        )}

        {/* Filter Bar */}
        <div className="px-6 py-3 border-b border-border flex items-center gap-3 flex-shrink-0 flex-wrap">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span className="text-xs">ფილტრი:</span>
          </div>

          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="h-8 w-48 text-xs bg-white border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] hover:border-[#a1a1a1] hover:shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)] transition-shadow">
              <SelectValue placeholder="კატეგორია" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-xs">ყველა კატეგორია</SelectItem>
              <SelectItem value="სამთო" className="text-xs">სამთო</SelectItem>
              <SelectItem value="ალპური" className="text-xs">ალპური</SelectItem>
              <SelectItem value="სათხილამურო" className="text-xs">სათხილამურო</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterNationality} onValueChange={setFilterNationality}>
            <SelectTrigger className="h-8 w-36 text-xs bg-white border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] hover:border-[#a1a1a1] hover:shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)] transition-shadow">
              <SelectValue placeholder="მოქალაქეობა" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-xs">ყველა</SelectItem>
              <SelectItem value="საქართველო" className="text-xs">საქართველო</SelectItem>
              <SelectItem value="სხვა" className="text-xs">სხვა</SelectItem>
            </SelectContent>
          </Select>

          

          <div className="flex-1" />

          

          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-xs text-muted-foreground"
              onClick={() => {
                setFilterCategory('all');
                setFilterNationality('all');
                setSearch('');
                setStartDate('');
                setEndDate('');
              }}
            >
              გასუფთავება
            </Button>
          )}
        </div>

        {/* Table Area */}
        <div className="flex-1 overflow-auto">
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="mt-0 h-full">
              <GuideTable data={filteredData} onRowClick={handleRowClick} />
              <div className="flex items-center justify-between px-6 py-3 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  {filteredData.length} ჩანაწერი
                </p>
              </div>
            </TabsContent>
          ))}
        </div>
      </Tabs>

      <DetailPanel guide={selectedGuide} open={panelOpen} onClose={handlePanelClose} />
    </div>
  );
}
