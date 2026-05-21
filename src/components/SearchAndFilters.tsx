import { Search, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';
import { EventType, Continent } from '../types';

const EVENT_TYPES: { label: string; value: EventType | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Conference', value: 'conference' },
  { label: 'Workshop', value: 'workshop' },
  { label: 'Hackathon', value: 'hackathon' },
  { label: 'Expo', value: 'expo' },
  { label: 'Meetup', value: 'meetup' },
  { label: 'Festival', value: 'festival' },
];

const CONTINENTS: { label: string; value: Continent | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'N. America', value: 'North America' },
  { label: 'Europe', value: 'Europe' },
  { label: 'Asia', value: 'Asia' },
  { label: 'S. America', value: 'South America' },
  { label: 'Africa', value: 'Africa' },
  { label: 'Oceania', value: 'Oceania' },
];

interface SearchAndFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  typeFilter: EventType | 'all';
  onTypeChange: (type: EventType | 'all') => void;
  continentFilter: Continent | 'all';
  onContinentChange: (continent: Continent | 'all') => void;
  resultCount: number;
}

export default function SearchAndFilters({
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeChange,
  continentFilter,
  onContinentChange,
  resultCount,
}: SearchAndFiltersProps) {
  const { isDark } = useTheme();

  return (
    <div className={cn(
      'sticky top-14 z-40 border-b backdrop-blur-xl',
      isDark
        ? 'bg-black/95 border-white/10'
        : 'bg-white/95 border-black/10'
    )}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search
            size={14}
            className={cn(
              'absolute left-3 top-1/2 -translate-y-1/2',
              isDark ? 'text-white/30' : 'text-black/30'
            )}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search events by name or location..."
            className={cn(
              'w-full pl-9 pr-9 py-2.5 text-sm font-light border outline-none transition-colors',
              isDark
                ? 'bg-white/5 border-white/15 text-white placeholder:text-white/25 focus:border-white/40'
                : 'bg-black/[0.03] border-black/15 text-black placeholder:text-black/25 focus:border-black/40'
            )}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className={cn(
                'absolute right-3 top-1/2 -translate-y-1/2',
                isDark ? 'text-white/40 hover:text-white' : 'text-black/40 hover:text-black'
              )}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={cn(
              'text-[10px] font-semibold tracking-widest uppercase mr-1',
              isDark ? 'text-white/30' : 'text-black/30'
            )}>
              Type
            </span>
            {EVENT_TYPES.map((type) => (
              <button
                key={type.value}
                onClick={() => onTypeChange(type.value)}
                className={cn(
                  'px-2.5 py-1 text-[11px] font-medium tracking-wide border transition-all',
                  typeFilter === type.value
                    ? isDark
                      ? 'bg-white text-black border-white'
                      : 'bg-black text-white border-black'
                    : isDark
                      ? 'border-white/15 text-white/50 hover:border-white/40 hover:text-white/80'
                      : 'border-black/15 text-black/50 hover:border-black/40 hover:text-black/80'
                )}
              >
                {type.label}
              </button>
            ))}
          </div>

          <div className={cn(
            'hidden sm:block w-px h-5',
            isDark ? 'bg-white/10' : 'bg-black/10'
          )} />

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={cn(
              'text-[10px] font-semibold tracking-widest uppercase mr-1',
              isDark ? 'text-white/30' : 'text-black/30'
            )}>
              Region
            </span>
            {CONTINENTS.map((c) => (
              <button
                key={c.value}
                onClick={() => onContinentChange(c.value)}
                className={cn(
                  'px-2.5 py-1 text-[11px] font-medium tracking-wide border transition-all',
                  continentFilter === c.value
                    ? isDark
                      ? 'bg-white text-black border-white'
                      : 'bg-black text-white border-black'
                    : isDark
                      ? 'border-white/15 text-white/50 hover:border-white/40 hover:text-white/80'
                      : 'border-black/15 text-black/50 hover:border-black/40 hover:text-black/80'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="sm:ml-auto">
            <span className={cn(
              'text-[10px] font-mono tracking-wider',
              isDark ? 'text-white/25' : 'text-black/25'
            )}>
              {resultCount} event{resultCount !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
