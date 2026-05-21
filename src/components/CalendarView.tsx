import { useMemo } from 'react';
import { format, getDaysInMonth, startOfMonth, getDay, addMonths } from 'date-fns';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';
import { CalendarEvent } from '../types';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface CalendarViewProps {
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
}

export default function CalendarView({ events, onEventClick }: CalendarViewProps) {
  const { isDark } = useTheme();

  // Build dynamic month range: 2 months back → 12 months ahead from now
  const months = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 15 }, (_, i) => {
      const d = addMonths(startOfMonth(now), i - 2);
      return d;
    });
  }, []);

  const eventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    events.forEach(event => {
      const dateKey = event.date;
      if (!map[dateKey]) map[dateKey] = [];
      map[dateKey].push(event);
    });
    return map;
  }, [events]);

  return (
    <div className="space-y-0">
      {months.map((month, monthIdx) => {
        const daysInMonth = getDaysInMonth(month);
        const firstDayOfWeek = getDay(startOfMonth(month));
        const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
        const blanks = Array.from({ length: firstDayOfWeek }, (_, i) => i);
        const monthStr = format(month, 'yyyy-MM');
        const yearStr = format(month, 'yyyy');

        return (
          <div key={monthIdx} className="relative">
            {/* Sticky month label */}
            <div className={cn(
              'sticky top-[7.75rem] z-30 border-b backdrop-blur-xl',
              isDark
                ? 'bg-black/95 border-white/10'
                : 'bg-white/95 border-black/10'
            )}>
              <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-2 flex items-baseline gap-2">
                <span className={cn(
                  'text-sm font-bold tracking-tight',
                  isDark ? 'text-white' : 'text-black'
                )}>
                  {format(month, 'MMMM')}
                </span>
                <span className={cn(
                  'text-[10px] font-medium tracking-widest',
                  isDark ? 'text-white/20' : 'text-black/20'
                )}>
                  {yearStr}
                </span>
                {(() => {
                  const count = days.reduce((acc, day) => {
                    const key = `${monthStr}-${String(day).padStart(2, '0')}`;
                    return acc + (eventsByDate[key]?.length || 0);
                  }, 0);
                  return count > 0 ? (
                    <span className={cn(
                      'text-[9px] font-bold tracking-widest uppercase ml-auto',
                      isDark ? 'text-white/20' : 'text-black/20'
                    )}>
                      {count} event{count !== 1 ? 's' : ''}
                    </span>
                  ) : null;
                })()}
              </div>
            </div>

            {/* Calendar grid */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3">
              {/* Weekday headers */}
              <div className="grid grid-cols-7 gap-px mb-1">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className={cn(
                      'text-center text-[9px] font-bold tracking-widest uppercase py-1',
                      isDark ? 'text-white/15' : 'text-black/15'
                    )}
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Days grid */}
              <div className="grid grid-cols-7 gap-px">
                {blanks.map((b) => (
                  <div key={`blank-${b}`} className="aspect-square sm:aspect-[4/3]" />
                ))}
                {days.map((day) => {
                  const dateKey = `${monthStr}-${String(day).padStart(2, '0')}`;
                  const dayEvents = eventsByDate[dateKey] || [];
                  const hasEvents = dayEvents.length > 0;
                  const isToday = dateKey === format(new Date(), 'yyyy-MM-dd');

                  return (
                    <div
                      key={day}
                      className={cn(
                        'aspect-square sm:aspect-[4/3] p-0.5 sm:p-1 border transition-colors relative',
                        isDark
                          ? 'border-white/[0.04]'
                          : 'border-black/[0.04]',
                        hasEvents && (isDark
                          ? 'bg-white/[0.03] hover:bg-white/[0.06] cursor-pointer'
                          : 'bg-black/[0.02] hover:bg-black/[0.04] cursor-pointer'),
                        isToday && (isDark
                          ? 'border-white/30'
                          : 'border-black/30')
                      )}
                      onClick={() => {
                        if (dayEvents.length === 1) onEventClick(dayEvents[0]);
                      }}
                    >
                      <span className={cn(
                        'text-[10px] sm:text-xs font-medium',
                        isToday
                          ? isDark ? 'text-white font-bold' : 'text-black font-bold'
                          : hasEvents
                            ? isDark ? 'text-white/70' : 'text-black/70'
                            : isDark ? 'text-white/15' : 'text-black/15'
                      )}>
                        {day}
                      </span>
                      {hasEvents && (
                        <div className="mt-0.5 space-y-px hidden sm:block">
                          {dayEvents.slice(0, 2).map((evt) => (
                            <button
                              key={evt.id}
                              onClick={(e) => { e.stopPropagation(); onEventClick(evt); }}
                              className={cn(
                                'block w-full text-left px-0.5 py-px text-[8px] font-semibold truncate leading-tight transition-colors',
                                isDark
                                  ? 'text-white/50 hover:text-white'
                                  : 'text-black/50 hover:text-black'
                              )}
                            >
                              {evt.name}
                            </button>
                          ))}
                          {dayEvents.length > 2 && (
                            <span className={cn(
                              'text-[7px] font-bold',
                              isDark ? 'text-white/20' : 'text-black/20'
                            )}>
                              +{dayEvents.length - 2}
                            </span>
                          )}
                        </div>
                      )}
                      {/* Mobile dot indicator */}
                      {hasEvents && (
                        <div className="sm:hidden absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                          {dayEvents.slice(0, 3).map((_, i) => (
                            <div
                              key={i}
                              className={cn(
                                'w-1 h-1',
                                isDark ? 'bg-white/40' : 'bg-black/40'
                              )}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
