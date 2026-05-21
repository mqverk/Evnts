import { format, parseISO } from 'date-fns';
import { MapPin, Calendar, Users, Bookmark, BookmarkCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';
import { CalendarEvent } from '../types';

const TYPE_LABELS: Record<string, string> = {
  conference: 'CONF',
  workshop: 'WKSP',
  hackathon: 'HACK',
  expo: 'EXPO',
  meetup: 'MEET',
  festival: 'FEST',
};

interface EventCardProps {
  event: CalendarEvent;
  onClick: () => void;
  isBookmarked: boolean;
  onBookmark: (e: React.MouseEvent) => void;
  index: number;
}

export default function EventCard({ event, onClick, isBookmarked, onBookmark, index }: EventCardProps) {
  const { isDark } = useTheme();
  const date = parseISO(event.date);

  return (
    <article
      onClick={onClick}
      className={cn(
        'group cursor-pointer border transition-all duration-300 animate-fade-in',
        isDark
          ? 'border-white/10 hover:border-white/30 bg-white/[0.02]'
          : 'border-black/10 hover:border-black/30 bg-black/[0.01]'
      )}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/9]">
        <img
          src={event.image}
          alt={event.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className={cn(
          'absolute inset-0',
          isDark
            ? 'bg-gradient-to-t from-black/60 via-transparent to-transparent'
            : 'bg-gradient-to-t from-black/30 via-transparent to-transparent'
        )} />

        {/* Type badge */}
        <div className={cn(
          'absolute top-3 left-3 px-2 py-0.5 text-[10px] font-bold tracking-widest border',
          isDark
            ? 'bg-black/70 text-white border-white/20 backdrop-blur-sm'
            : 'bg-white/80 text-black border-black/20 backdrop-blur-sm'
        )}>
          {TYPE_LABELS[event.type]}
        </div>

        {/* Price */}
        {event.price && (
          <div className={cn(
            'absolute top-3 right-3 px-2 py-0.5 text-[10px] font-semibold tracking-wide border',
            isDark
              ? 'bg-black/70 text-white border-white/20 backdrop-blur-sm'
              : 'bg-white/80 text-black border-black/20 backdrop-blur-sm'
          )}>
            {event.price}
          </div>
        )}

        {/* Date overlay */}
        <div className="absolute bottom-3 left-3">
          <div className={cn(
            'px-2 py-1 border backdrop-blur-sm',
            isDark
              ? 'bg-black/70 border-white/20'
              : 'bg-white/80 border-black/20'
          )}>
            <div className={cn(
              'text-[10px] font-bold tracking-widest uppercase',
              isDark ? 'text-white/60' : 'text-black/60'
            )}>
              {format(date, 'MMM')}
            </div>
            <div className={cn(
              'text-lg font-bold leading-none -mt-0.5',
              isDark ? 'text-white' : 'text-black'
            )}>
              {format(date, 'dd')}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className={cn(
            'text-sm font-bold tracking-tight leading-tight line-clamp-2',
            isDark ? 'text-white' : 'text-black'
          )}>
            {event.name}
          </h3>
          <button
            onClick={onBookmark}
            className={cn(
              'flex-shrink-0 mt-0.5 transition-colors',
              isBookmarked
                ? isDark ? 'text-white' : 'text-black'
                : isDark ? 'text-white/20 hover:text-white/60' : 'text-black/20 hover:text-black/60'
            )}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark event'}
          >
            {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          </button>
        </div>

        <div className="space-y-1.5">
          <div className={cn(
            'flex items-center gap-1.5 text-[11px] font-medium',
            isDark ? 'text-white/40' : 'text-black/40'
          )}>
            <MapPin size={11} className="flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
          <div className={cn(
            'flex items-center gap-1.5 text-[11px] font-medium',
            isDark ? 'text-white/40' : 'text-black/40'
          )}>
            <Calendar size={11} className="flex-shrink-0" />
            <span>
              {format(date, 'MMM d, yyyy')}
              {event.endDate && ` — ${format(parseISO(event.endDate), 'MMM d')}`}
            </span>
          </div>
          {event.attendees && (
            <div className={cn(
              'flex items-center gap-1.5 text-[11px] font-medium',
              isDark ? 'text-white/40' : 'text-black/40'
            )}>
              <Users size={11} className="flex-shrink-0" />
              <span>{event.attendees.toLocaleString()} attendees</span>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {event.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={cn(
                'px-1.5 py-0.5 text-[9px] font-semibold tracking-wider uppercase border',
                isDark
                  ? 'border-white/10 text-white/30'
                  : 'border-black/10 text-black/30'
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
