import { useState, useMemo, useCallback, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { Calendar, Grid3X3, ArrowUp, RefreshCw } from 'lucide-react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { cn } from './utils/cn';
import { getEvents } from './data/events';
import { CalendarEvent, EventType, Continent } from './types';
import Header from './components/Header';
import SearchAndFilters from './components/SearchAndFilters';
import EventCard from './components/EventCard';
import EventDetailModal from './components/EventDetailModal';
import CalendarView from './components/CalendarView';
import SubmitEventModal from './components/SubmitEventModal';
import AccountModal from './components/AccountModal';

type ViewMode = 'grid' | 'calendar';

function AppContent() {
  const { isDark } = useTheme();

  // ── Dynamic, auto-updating events ──────────────────────────
  const [allEvents, setAllEvents] = useState<CalendarEvent[]>(() => getEvents());
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  // Auto-refresh events every 60 seconds (checks if month rolled over)
  // and on window re-focus (e.g. user comes back to tab after days)
  useEffect(() => {
    const refresh = () => {
      const fresh = getEvents();
      setAllEvents(fresh);
      setLastRefresh(new Date());
    };

    const interval = setInterval(refresh, 60_000);
    const handleFocus = () => refresh();
    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  // View
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<EventType | 'all'>('all');
  const [continentFilter, setContinentFilter] = useState<Continent | 'all'>('all');

  // Modals
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);

  // Auth (database-ready)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  // Bookmarks (database-ready)
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('evnts-bookmarks');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  // Scroll to top
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    localStorage.setItem('evnts-bookmarks', JSON.stringify([...bookmarks]));
  }, [bookmarks]);

  // Prevent body scroll when modal open
  useEffect(() => {
    if (selectedEvent || showSubmitModal || showAccountModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedEvent, showSubmitModal, showAccountModal]);

  const toggleBookmark = useCallback((eventId: string) => {
    setBookmarks(prev => {
      const next = new Set(prev);
      if (next.has(eventId)) next.delete(eventId);
      else next.add(eventId);
      return next;
    });
  }, []);

  // Filtered events
  const filteredEvents = useMemo(() => {
    return allEvents.filter((event: CalendarEvent) => {
      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const match =
          event.name.toLowerCase().includes(q) ||
          event.location.toLowerCase().includes(q) ||
          event.city.toLowerCase().includes(q) ||
          event.country.toLowerCase().includes(q) ||
          event.venue.toLowerCase().includes(q);
        if (!match) return false;
      }
      // Type
      if (typeFilter !== 'all' && event.type !== typeFilter) return false;
      // Continent
      if (continentFilter !== 'all' && event.continent !== continentFilter) return false;
      return true;
    }).sort((a: CalendarEvent, b: CalendarEvent) => a.date.localeCompare(b.date));
  }, [allEvents, searchQuery, typeFilter, continentFilter]);

  // Group by month
  const groupedEvents = useMemo(() => {
    const groups: Record<string, CalendarEvent[]> = {};
    filteredEvents.forEach((event: CalendarEvent) => {
      const key = format(parseISO(event.date), 'yyyy-MM');
      if (!groups[key]) groups[key] = [];
      groups[key].push(event);
    });
    return groups;
  }, [filteredEvents]);

  // Upcoming count (from today forward)
  const upcomingCount = useMemo(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return allEvents.filter(e => e.date >= today).length;
  }, [allEvents]);

  return (
    <div className={cn(
      'min-h-screen transition-colors duration-300',
      isDark ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <Header
        onSubmitEvent={() => setShowSubmitModal(true)}
        onAccount={() => setShowAccountModal(true)}
      />

      <SearchAndFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        typeFilter={typeFilter}
        onTypeChange={setTypeFilter}
        continentFilter={continentFilter}
        onContinentChange={setContinentFilter}
        resultCount={filteredEvents.length}
      />

      {/* View Toggle + Status Bar */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-6 pb-2 flex items-center justify-between">
        <div>
          <h2 className={cn(
            'text-lg font-bold tracking-tight',
            isDark ? 'text-white' : 'text-black'
          )}>
            {typeFilter === 'all' ? 'All Events' : typeFilter.charAt(0).toUpperCase() + typeFilter.slice(1) + 's'}
            {continentFilter !== 'all' && ` · ${continentFilter}`}
          </h2>
          <div className="flex items-center gap-3 mt-0.5">
            {searchQuery ? (
              <p className={cn(
                'text-[10px] font-medium',
                isDark ? 'text-white/25' : 'text-black/25'
              )}>
                Results for "{searchQuery}"
              </p>
            ) : (
              <p className={cn(
                'text-[10px] font-medium',
                isDark ? 'text-white/25' : 'text-black/25'
              )}>
                {upcomingCount} upcoming · Auto-updates as time passes
              </p>
            )}
            <div className="flex items-center gap-1">
              <RefreshCw size={8} className={cn(isDark ? 'text-white/15' : 'text-black/15')} />
              <span className={cn(
                'text-[9px] font-mono',
                isDark ? 'text-white/15' : 'text-black/15'
              )}>
                {format(lastRefresh, 'HH:mm')}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewMode('grid')}
            className={cn(
              'w-8 h-8 flex items-center justify-center border transition-colors',
              viewMode === 'grid'
                ? isDark ? 'bg-white text-black border-white' : 'bg-black text-white border-black'
                : isDark ? 'border-white/20 text-white/40 hover:text-white/70' : 'border-black/20 text-black/40 hover:text-black/70'
            )}
            aria-label="Grid view"
          >
            <Grid3X3 size={13} />
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={cn(
              'w-8 h-8 flex items-center justify-center border transition-colors',
              viewMode === 'calendar'
                ? isDark ? 'bg-white text-black border-white' : 'bg-black text-white border-black'
                : isDark ? 'border-white/20 text-white/40 hover:text-white/70' : 'border-black/20 text-black/40 hover:text-black/70'
            )}
            aria-label="Calendar view"
          >
            <Calendar size={13} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      {viewMode === 'grid' ? (
        <main className="max-w-[1400px] mx-auto px-4 sm:px-6 pb-20">
          {Object.keys(groupedEvents).length === 0 ? (
            <div className="py-20 text-center">
              <div className={cn(
                'w-16 h-16 mx-auto mb-4 flex items-center justify-center border',
                isDark ? 'border-white/10' : 'border-black/10'
              )}>
                <Calendar size={24} className={isDark ? 'text-white/15' : 'text-black/15'} />
              </div>
              <p className={cn(
                'text-sm font-light',
                isDark ? 'text-white/25' : 'text-black/25'
              )}>
                No events found
              </p>
              <p className={cn(
                'text-[10px] font-medium mt-1',
                isDark ? 'text-white/15' : 'text-black/15'
              )}>
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            Object.entries(groupedEvents).map(([monthKey, monthEvents]) => {
              const monthDate = parseISO(monthKey + '-01');
              const isPast = monthKey < format(new Date(), 'yyyy-MM');
              return (
                <section key={monthKey} className="mb-8">
                  {/* Sticky month label for grid */}
                  <div className={cn(
                    'sticky top-[7.75rem] z-20 -mx-4 sm:-mx-6 px-4 sm:px-6 py-2 border-b backdrop-blur-xl mb-4',
                    isDark
                      ? 'bg-black/95 border-white/10'
                      : 'bg-white/95 border-black/10'
                  )}>
                    <div className="flex items-baseline gap-2">
                      <span className={cn(
                        'text-sm font-bold tracking-tight',
                        isPast
                          ? isDark ? 'text-white/40' : 'text-black/40'
                          : isDark ? 'text-white' : 'text-black'
                      )}>
                        {format(monthDate, 'MMMM')}
                      </span>
                      <span className={cn(
                        'text-[10px] font-medium tracking-widest',
                        isDark ? 'text-white/20' : 'text-black/20'
                      )}>
                        {format(monthDate, 'yyyy')}
                      </span>
                      {isPast && (
                        <span className={cn(
                          'text-[8px] font-bold tracking-widest uppercase px-1.5 py-0.5 border',
                          isDark ? 'border-white/10 text-white/20' : 'border-black/10 text-black/20'
                        )}>
                          Past
                        </span>
                      )}
                      <span className={cn(
                        'text-[9px] font-bold tracking-widest uppercase ml-auto',
                        isDark ? 'text-white/20' : 'text-black/20'
                      )}>
                        {monthEvents.length} event{monthEvents.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>

                  {/* Event cards grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {monthEvents.map((event, idx) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        onClick={() => setSelectedEvent(event)}
                        isBookmarked={bookmarks.has(event.id)}
                        onBookmark={(e) => {
                          e.stopPropagation();
                          toggleBookmark(event.id);
                        }}
                        index={idx}
                      />
                    ))}
                  </div>
                </section>
              );
            })
          )}
        </main>
      ) : (
        <CalendarView
          events={filteredEvents}
          onEventClick={(event) => setSelectedEvent(event)}
        />
      )}

      {/* Footer */}
      <footer className={cn(
        'border-t py-8',
        isDark ? 'border-white/5' : 'border-black/5'
      )}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className={cn(
              'w-5 h-5 flex items-center justify-center border',
              isDark ? 'border-white/20' : 'border-black/20'
            )}>
              <span className="text-[7px] font-bold">
                {isDark ? '◻' : '◼'}
              </span>
            </div>
            <span className={cn(
              'text-xs font-bold tracking-tight',
              isDark ? 'text-white/40' : 'text-black/40'
            )}>
              Evnts<span className={isDark ? 'text-white/20' : 'text-black/20'}>.</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className={cn(
                'w-1.5 h-1.5 rounded-full animate-pulse',
                isDark ? 'bg-white/20' : 'bg-black/20'
              )} />
              <p className={cn(
                'text-[10px] font-medium tracking-wider',
                isDark ? 'text-white/15' : 'text-black/15'
              )}>
                Auto-updating · {allEvents.length} events loaded
              </p>
            </div>
            <p className={cn(
              'text-[10px] font-medium tracking-wider',
              isDark ? 'text-white/15' : 'text-black/15'
            )}>
              © {new Date().getFullYear()} Evnts. Events for the discerning.
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={cn(
            'fixed bottom-6 right-6 w-10 h-10 flex items-center justify-center border transition-all animate-fade-in z-50',
            isDark
              ? 'bg-black border-white/20 text-white/60 hover:bg-white hover:text-black'
              : 'bg-white border-black/20 text-black/60 hover:bg-black hover:text-white'
          )}
        >
          <ArrowUp size={16} />
        </button>
      )}

      {/* Modals */}
      {selectedEvent && (
        <EventDetailModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          isBookmarked={bookmarks.has(selectedEvent.id)}
          onBookmark={() => toggleBookmark(selectedEvent.id)}
        />
      )}

      {showSubmitModal && (
        <SubmitEventModal onClose={() => setShowSubmitModal(false)} />
      )}

      {showAccountModal && (
        <AccountModal
          onClose={() => setShowAccountModal(false)}
          isLoggedIn={isLoggedIn}
          onLogin={(email) => { setIsLoggedIn(true); setUserEmail(email); }}
          onLogout={() => { setIsLoggedIn(false); setUserEmail(''); }}
          userEmail={userEmail}
          bookmarkCount={bookmarks.size}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
