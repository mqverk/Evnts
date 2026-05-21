import { format, parseISO } from 'date-fns';
import {
  X, MapPin, Calendar, Users, ExternalLink,
  Bookmark, BookmarkCheck, Share2
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';
import { CalendarEvent } from '../types';
import AddToCalendar from './AddToCalendar';

interface EventDetailModalProps {
  event: CalendarEvent;
  onClose: () => void;
  isBookmarked: boolean;
  onBookmark: () => void;
}

export default function EventDetailModal({ event, onClose, isBookmarked, onBookmark }: EventDetailModalProps) {
  const { isDark } = useTheme();
  const date = parseISO(event.date);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: event.name,
        text: `${event.name} — ${event.location}`,
        url: window.location.href,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className={cn(
        'fixed inset-0 animate-fade-in',
        isDark ? 'bg-black/80' : 'bg-black/50'
      )} />

      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'relative w-full max-w-3xl my-8 mx-4 border animate-slide-up',
          isDark
            ? 'bg-[#0a0a0a] border-white/15'
            : 'bg-white border-black/15'
        )}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className={cn(
            'absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center border transition-colors',
            isDark
              ? 'bg-black/60 border-white/20 text-white/60 hover:text-white backdrop-blur-sm'
              : 'bg-white/60 border-black/20 text-black/60 hover:text-black backdrop-blur-sm'
          )}
        >
          <X size={14} />
        </button>

        {/* Hero Image */}
        <div className="relative aspect-[21/9] overflow-hidden">
          <img
            src={event.image}
            alt={event.name}
            className="w-full h-full object-cover"
          />
          <div className={cn(
            'absolute inset-0 bg-gradient-to-t',
            isDark
              ? 'from-[#0a0a0a] via-transparent to-transparent'
              : 'from-white via-transparent to-transparent'
          )} />
        </div>

        {/* Content */}
        <div className="px-6 sm:px-8 pb-8 -mt-8 relative">
          {/* Type & Date */}
          <div className="flex items-center gap-2 mb-4">
            <span className={cn(
              'px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase border',
              isDark
                ? 'border-white/20 text-white/60'
                : 'border-black/20 text-black/60'
            )}>
              {event.type}
            </span>
            <span className={cn(
              'text-[11px] font-medium',
              isDark ? 'text-white/30' : 'text-black/30'
            )}>
              {event.continent}
            </span>
          </div>

          {/* Title */}
          <h2 className={cn(
            'text-2xl sm:text-3xl font-bold tracking-tight mb-4',
            isDark ? 'text-white' : 'text-black'
          )}>
            {event.name}
          </h2>

          {/* Meta */}
          <div className={cn(
            'grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y mb-6',
            isDark ? 'border-white/10' : 'border-black/10'
          )}>
            <div className="flex items-start gap-2">
              <Calendar size={14} className={cn(
                'mt-0.5 flex-shrink-0',
                isDark ? 'text-white/30' : 'text-black/30'
              )} />
              <div>
                <div className={cn(
                  'text-xs font-semibold',
                  isDark ? 'text-white' : 'text-black'
                )}>
                  {format(date, 'MMMM d, yyyy')}
                  {event.endDate && ` — ${format(parseISO(event.endDate), 'MMMM d')}`}
                </div>
                <div className={cn(
                  'text-[10px] font-medium mt-0.5',
                  isDark ? 'text-white/30' : 'text-black/30'
                )}>
                  {event.endDate
                    ? `${Math.ceil((parseISO(event.endDate).getTime() - date.getTime()) / 86400000) + 1} days`
                    : 'Single day'}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <MapPin size={14} className={cn(
                'mt-0.5 flex-shrink-0',
                isDark ? 'text-white/30' : 'text-black/30'
              )} />
              <div>
                <div className={cn(
                  'text-xs font-semibold',
                  isDark ? 'text-white' : 'text-black'
                )}>
                  {event.venue}
                </div>
                <div className={cn(
                  'text-[10px] font-medium mt-0.5',
                  isDark ? 'text-white/30' : 'text-black/30'
                )}>
                  {event.location}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Users size={14} className={cn(
                'mt-0.5 flex-shrink-0',
                isDark ? 'text-white/30' : 'text-black/30'
              )} />
              <div>
                <div className={cn(
                  'text-xs font-semibold',
                  isDark ? 'text-white' : 'text-black'
                )}>
                  {event.attendees?.toLocaleString() || 'TBA'} attendees
                </div>
                <div className={cn(
                  'text-[10px] font-medium mt-0.5',
                  isDark ? 'text-white/30' : 'text-black/30'
                )}>
                  {event.price || 'Free'}
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className={cn(
            'text-sm font-light leading-relaxed mb-6',
            isDark ? 'text-white/60' : 'text-black/60'
          )}>
            {event.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className={cn(
                  'px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase border',
                  isDark
                    ? 'border-white/10 text-white/35'
                    : 'border-black/10 text-black/35'
                )}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Speakers */}
          {event.speakers.length > 0 && (
            <div className="mb-6">
              <h3 className={cn(
                'text-[10px] font-bold tracking-widest uppercase mb-4',
                isDark ? 'text-white/30' : 'text-black/30'
              )}>
                Speakers
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {event.speakers.map((speaker) => (
                  <div
                    key={speaker.name}
                    className={cn(
                      'flex items-center gap-3 p-3 border',
                      isDark ? 'border-white/10' : 'border-black/10'
                    )}
                  >
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="w-10 h-10 object-cover"
                      style={{ filter: isDark ? 'grayscale(30%)' : 'grayscale(20%)' }}
                    />
                    <div>
                      <div className={cn(
                        'text-xs font-semibold',
                        isDark ? 'text-white' : 'text-black'
                      )}>
                        {speaker.name}
                      </div>
                      <div className={cn(
                        'text-[10px] font-medium',
                        isDark ? 'text-white/35' : 'text-black/35'
                      )}>
                        {speaker.role} · {speaker.company}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className={cn(
            'flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-5 border-t',
            isDark ? 'border-white/10' : 'border-black/10'
          )}>
            <AddToCalendar event={event} />
            <button
              onClick={onBookmark}
              className={cn(
                'flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide uppercase border transition-colors',
                isBookmarked
                  ? isDark
                    ? 'bg-white text-black border-white'
                    : 'bg-black text-white border-black'
                  : isDark
                    ? 'border-white/20 text-white/60 hover:border-white/40'
                    : 'border-black/20 text-black/60 hover:border-black/40'
              )}
            >
              {isBookmarked ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
              {isBookmarked ? 'Saved' : 'Save'}
            </button>
            <button
              onClick={handleShare}
              className={cn(
                'flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide uppercase border transition-colors',
                isDark
                  ? 'border-white/20 text-white/60 hover:border-white/40'
                  : 'border-black/20 text-black/60 hover:border-black/40'
              )}
            >
              <Share2 size={13} />
              Share
            </button>
            {event.url && (
              <a
                href={event.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide uppercase border transition-colors',
                  isDark
                    ? 'border-white/20 text-white/60 hover:border-white/40'
                    : 'border-black/20 text-black/60 hover:border-black/40'
                )}
              >
                <ExternalLink size={13} />
                Website
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
