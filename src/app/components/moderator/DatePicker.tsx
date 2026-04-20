import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../ui/utils';

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_HEADERS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

interface DatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function DatePicker({ value, onChange, placeholder = 'აირჩიეთ', className }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(() => value ? new Date(value).getFullYear() : new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(() => value ? new Date(value).getMonth() : new Date().getMonth());
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Sync view when value changes externally
  useEffect(() => {
    if (value) {
      const d = new Date(value);
      setViewYear(d.getFullYear());
      setViewMonth(d.getMonth());
    }
  }, [value]);

  const selected = value ? new Date(value + 'T00:00:00') : null;

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  // Build 6×7 calendar grid
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  type Cell = { day: number; type: 'prev' | 'current' | 'next' };
  const cells: Cell[] = [];
  for (let i = firstDayOfWeek - 1; i >= 0; i--) cells.push({ day: daysInPrevMonth - i, type: 'prev' });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, type: 'current' });
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) cells.push({ day: d, type: 'next' });

  const handleSelect = (cell: Cell) => {
    let m = viewMonth, y = viewYear;
    if (cell.type === 'prev') { m -= 1; if (m < 0) { m = 11; y -= 1; } }
    if (cell.type === 'next') { m += 1; if (m > 11) { m = 0; y += 1; } }
    const formatted = `${y}-${String(m + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`;
    onChange(formatted);
    setOpen(false);
  };

  const isSelected = (cell: Cell) => {
    if (!selected || cell.type !== 'current') return false;
    return selected.getFullYear() === viewYear && selected.getMonth() === viewMonth && selected.getDate() === cell.day;
  };

  const displayValue = selected
    ? `${selected.getDate()} ${MONTHS_SHORT[selected.getMonth()]} ${selected.getFullYear()}`
    : placeholder;

  const years = Array.from({ length: 80 }, (_, i) => new Date().getFullYear() + 5 - i);

  return (
    <div ref={ref} className={cn('relative', className)}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="bg-white h-8 w-full flex items-center justify-between px-3 rounded-lg border border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] text-xs gap-2 hover:border-[#a1a1a1] hover:shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)] transition-shadow"
      >
        <span className={cn('truncate', selected ? 'text-foreground' : 'text-muted-foreground')}>
          {displayValue}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-foreground flex-shrink-0" />
      </button>

      {/* Calendar popover */}
      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-white rounded-lg border border-[#e5e5e5] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)] p-3 w-[250px]">
          {/* Header: prev / month+year dropdowns / next */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={prevMonth}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-accent transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {/* Month */}
              <div className="relative">
                <select
                  value={viewMonth}
                  onChange={e => setViewMonth(Number(e.target.value))}
                  className="appearance-none bg-white h-8 pl-2 pr-5 rounded-lg border border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] text-sm cursor-pointer focus:outline-none"
                  style={{ fontWeight: 500 }}
                >
                  {MONTHS_SHORT.map((m, i) => <option key={m} value={i}>{m}</option>)}
                </select>
                <ChevronDown className="w-3 h-3 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              {/* Year */}
              <div className="relative">
                <select
                  value={viewYear}
                  onChange={e => setViewYear(Number(e.target.value))}
                  className="appearance-none bg-white h-8 pl-2 pr-5 rounded-lg border border-[#e5e5e5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] text-sm cursor-pointer focus:outline-none"
                  style={{ fontWeight: 500 }}
                >
                  {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <ChevronDown className="w-3 h-3 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <button
              type="button"
              onClick={nextMonth}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-accent transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Day-of-week headers */}
          <div className="grid grid-cols-7">
            {DAY_HEADERS.map(d => (
              <div key={d} className="h-[21px] flex items-center justify-center text-xs text-[#737373]">
                {d}
              </div>
            ))}
          </div>

          {/* Date cells */}
          <div className="grid grid-cols-7 pt-2">
            {cells.map((cell, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSelect(cell)}
                className={cn(
                  'w-8 h-8 flex items-center justify-center rounded-lg text-sm transition-colors',
                  isSelected(cell)
                    ? 'bg-[#171717] text-[#fafafa]'
                    : cell.type === 'current'
                    ? 'text-[#0a0a0a] hover:bg-accent'
                    : 'text-[#737373] opacity-50 hover:bg-accent'
                )}
              >
                {cell.day}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}