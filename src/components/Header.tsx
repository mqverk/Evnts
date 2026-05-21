import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useState } from 'react';
import { cn } from '../utils/cn';

interface HeaderProps {
  onSubmitEvent: () => void;
  onAccount: () => void;
}

export default function Header({ onSubmitEvent, onAccount }: HeaderProps) {
  const { isDark, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl',
      isDark
        ? 'bg-black/90 border-white/10'
        : 'bg-white/90 border-black/10'
    )}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn(
            'w-7 h-7 flex items-center justify-center border',
            isDark ? 'border-white/30' : 'border-black/30'
          )}>
            <span className="text-[10px] font-bold tracking-tighter">
              {isDark ? '◻' : '◼'}
            </span>
          </div>
          <span className={cn(
            'text-base font-bold tracking-tight',
            isDark ? 'text-white' : 'text-black'
          )}>
            Evnts<span className={cn(isDark ? 'text-white/40' : 'text-black/40')}>.</span>
          </span>
          <div className="hidden sm:flex items-center gap-2 ml-2">
            <span className={cn(
              'text-[10px] font-medium tracking-widest uppercase',
              isDark ? 'text-white/40' : 'text-black/40'
            )}>
              {currentYear}
            </span>
            <div className="flex items-center gap-1">
              <span className={cn(
                'w-1.5 h-1.5 rounded-full animate-pulse',
                isDark ? 'bg-white/30' : 'bg-black/30'
              )} />
              <span className={cn(
                'text-[9px] font-semibold tracking-widest uppercase',
                isDark ? 'text-white/25' : 'text-black/25'
              )}>
                Live
              </span>
            </div>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          <button
            onClick={onSubmitEvent}
            className={cn(
              'px-3 py-1.5 text-xs font-medium tracking-wide uppercase border transition-colors',
              isDark
                ? 'border-white/20 text-white/70 hover:bg-white hover:text-black'
                : 'border-black/20 text-black/70 hover:bg-black hover:text-white'
            )}
          >
            Submit Event
          </button>
          <button
            onClick={onAccount}
            className={cn(
              'px-3 py-1.5 text-xs font-medium tracking-wide uppercase border transition-colors',
              isDark
                ? 'border-white/20 text-white/70 hover:bg-white hover:text-black'
                : 'border-black/20 text-black/70 hover:bg-black hover:text-white'
            )}
          >
            Account
          </button>
          <button
            onClick={toggle}
            className={cn(
              'ml-1 w-8 h-8 flex items-center justify-center border transition-colors',
              isDark
                ? 'border-white/20 text-white/70 hover:bg-white hover:text-black'
                : 'border-black/20 text-black/70 hover:bg-black hover:text-white'
            )}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={cn(
            'md:hidden w-8 h-8 flex items-center justify-center border transition-colors',
            isDark
              ? 'border-white/20 text-white/70'
              : 'border-black/20 text-black/70'
          )}
        >
          {mobileOpen ? <X size={14} /> : <Menu size={14} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className={cn(
          'md:hidden border-t animate-fade-in',
          isDark ? 'border-white/10 bg-black' : 'border-black/10 bg-white'
        )}>
          <div className="px-4 py-3 space-y-2">
            <button
              onClick={() => { onSubmitEvent(); setMobileOpen(false); }}
              className={cn(
                'block w-full text-left px-3 py-2 text-xs font-medium tracking-wide uppercase border transition-colors',
                isDark
                  ? 'border-white/20 text-white/70 hover:bg-white hover:text-black'
                  : 'border-black/20 text-black/70 hover:bg-black hover:text-white'
              )}
            >
              Submit Event
            </button>
            <button
              onClick={() => { onAccount(); setMobileOpen(false); }}
              className={cn(
                'block w-full text-left px-3 py-2 text-xs font-medium tracking-wide uppercase border transition-colors',
                isDark
                  ? 'border-white/20 text-white/70 hover:bg-white hover:text-black'
                  : 'border-black/20 text-black/70 hover:bg-black hover:text-white'
              )}
            >
              Account
            </button>
            <button
              onClick={() => { toggle(); setMobileOpen(false); }}
              className={cn(
                'block w-full text-left px-3 py-2 text-xs font-medium tracking-wide uppercase border transition-colors',
                isDark
                  ? 'border-white/20 text-white/70 hover:bg-white hover:text-black'
                  : 'border-black/20 text-black/70 hover:bg-black hover:text-white'
              )}
            >
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
