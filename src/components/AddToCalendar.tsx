import { useState, useRef, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { CalendarPlus, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';
import { CalendarEvent } from '../types';

interface AddToCalendarProps {
  event: CalendarEvent;
}

function formatGoogleDate(dateStr: string): string {
  return dateStr.replace(/-/g, '') + 'T090000Z';
}

function generateICS(event: CalendarEvent): string {
  const start = event.date.replace(/-/g, '');
  const end = event.endDate ? event.endDate.replace(/-/g, '') : start;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Evnts//EN',
    'BEGIN:VEVENT',
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${event.name}`,
    `DESCRIPTION:${event.description.substring(0, 200)}`,
    `LOCATION:${event.venue}, ${event.location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export default function AddToCalendar({ event }: AddToCalendarProps) {
  const { isDark } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const googleUrl = (() => {
    const startDate = formatGoogleDate(event.date);
    const endDate = event.endDate ? formatGoogleDate(event.endDate) : startDate;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: event.name,
      dates: `${startDate}/${endDate}`,
      details: event.description.substring(0, 200),
      location: `${event.venue}, ${event.location}`,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  })();

  const outlookUrl = (() => {
    const start = parseISO(event.date);
    const end = event.endDate ? parseISO(event.endDate) : start;
    const params = new URLSearchParams({
      path: '/calendar/action/compose',
      rru: 'addevent',
      subject: event.name,
      startdt: format(start, "yyyy-MM-dd'T'09:00:00"),
      enddt: format(end, "yyyy-MM-dd'T'18:00:00"),
      body: event.description.substring(0, 200),
      location: `${event.venue}, ${event.location}`,
    });
    return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
  })();

  const handleApple = () => {
    const ics = generateICS(event);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.name.replace(/\s+/g, '_')}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide uppercase border transition-colors w-full sm:w-auto',
          isDark
            ? 'bg-white text-black border-white hover:bg-white/90'
            : 'bg-black text-white border-black hover:bg-black/90'
        )}
      >
        <CalendarPlus size={13} />
        Add to Calendar
        <ChevronDown size={11} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className={cn(
          'absolute bottom-full sm:bottom-auto sm:top-full left-0 mb-1 sm:mb-0 sm:mt-1 w-full sm:w-48 border animate-scale-in z-10',
          isDark
            ? 'bg-[#0a0a0a] border-white/15'
            : 'bg-white border-black/15'
        )}>
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={cn(
              'block px-3 py-2 text-[11px] font-medium tracking-wide transition-colors',
              isDark
                ? 'text-white/60 hover:bg-white/10 hover:text-white'
                : 'text-black/60 hover:bg-black/5 hover:text-black'
            )}
          >
            Google Calendar
          </a>
          <button
            onClick={handleApple}
            className={cn(
              'block w-full text-left px-3 py-2 text-[11px] font-medium tracking-wide transition-colors',
              isDark
                ? 'text-white/60 hover:bg-white/10 hover:text-white'
                : 'text-black/60 hover:bg-black/5 hover:text-black'
            )}
          >
            Apple Calendar (.ics)
          </button>
          <a
            href={outlookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={cn(
              'block px-3 py-2 text-[11px] font-medium tracking-wide transition-colors',
              isDark
                ? 'text-white/60 hover:bg-white/10 hover:text-white'
                : 'text-black/60 hover:bg-black/5 hover:text-black'
            )}
          >
            Outlook Calendar
          </a>
        </div>
      )}
    </div>
  );
}
