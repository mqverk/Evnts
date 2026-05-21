import { useState } from 'react';
import { X, User, Mail, Lock, LogIn, UserPlus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';

interface AccountModalProps {
  onClose: () => void;
  isLoggedIn: boolean;
  onLogin: (email: string) => void;
  onLogout: () => void;
  userEmail: string;
  bookmarkCount: number;
}

export default function AccountModal({
  onClose,
  isLoggedIn,
  onLogin,
  onLogout,
  userEmail,
  bookmarkCount,
}: AccountModalProps) {
  const { isDark } = useTheme();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Database-ready: would POST to authentication API
    console.log(`${mode}:`, { email, password, name });
    onLogin(email);
  };

  const inputClass = cn(
    'w-full pl-9 pr-3 py-2.5 text-sm font-light border outline-none transition-colors',
    isDark
      ? 'bg-white/5 border-white/15 text-white placeholder:text-white/20 focus:border-white/40'
      : 'bg-black/[0.03] border-black/15 text-black placeholder:text-black/20 focus:border-black/40'
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center" onClick={onClose}>
      <div className={cn('fixed inset-0 animate-fade-in', isDark ? 'bg-black/80' : 'bg-black/50')} />
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'relative w-full max-w-sm mx-4 border animate-scale-in',
          isDark ? 'bg-[#0a0a0a] border-white/15' : 'bg-white border-black/15'
        )}
      >
        {/* Header */}
        <div className={cn(
          'flex items-center justify-between px-6 py-4 border-b',
          isDark ? 'border-white/10' : 'border-black/10'
        )}>
          <h2 className={cn('text-base font-bold tracking-tight', isDark ? 'text-white' : 'text-black')}>
            {isLoggedIn ? 'Account' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </h2>
          <button
            onClick={onClose}
            className={cn(
              'w-8 h-8 flex items-center justify-center border transition-colors',
              isDark
                ? 'border-white/20 text-white/60 hover:text-white'
                : 'border-black/20 text-black/60 hover:text-black'
            )}
          >
            <X size={14} />
          </button>
        </div>

        {isLoggedIn ? (
          <div className="p-6 space-y-5">
            {/* Profile */}
            <div className="flex items-center gap-3">
              <div className={cn(
                'w-12 h-12 flex items-center justify-center border',
                isDark ? 'border-white/20' : 'border-black/20'
              )}>
                <User size={20} className={isDark ? 'text-white/60' : 'text-black/60'} />
              </div>
              <div>
                <div className={cn('text-sm font-semibold', isDark ? 'text-white' : 'text-black')}>
                  {userEmail}
                </div>
                <div className={cn('text-[10px] font-medium', isDark ? 'text-white/30' : 'text-black/30')}>
                  {bookmarkCount} saved event{bookmarkCount !== 1 ? 's' : ''}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className={cn(
              'grid grid-cols-2 gap-3 py-4 border-y',
              isDark ? 'border-white/10' : 'border-black/10'
            )}>
              <div className={cn(
                'p-3 border text-center',
                isDark ? 'border-white/10' : 'border-black/10'
              )}>
                <div className={cn('text-xl font-bold', isDark ? 'text-white' : 'text-black')}>
                  {bookmarkCount}
                </div>
                <div className={cn('text-[9px] font-semibold tracking-widest uppercase', isDark ? 'text-white/30' : 'text-black/30')}>
                  Saved
                </div>
              </div>
              <div className={cn(
                'p-3 border text-center',
                isDark ? 'border-white/10' : 'border-black/10'
              )}>
                <div className={cn('text-xl font-bold', isDark ? 'text-white' : 'text-black')}>
                  0
                </div>
                <div className={cn('text-[9px] font-semibold tracking-widest uppercase', isDark ? 'text-white/30' : 'text-black/30')}>
                  Submitted
                </div>
              </div>
            </div>

            <button
              onClick={() => { onLogout(); onClose(); }}
              className={cn(
                'w-full px-4 py-2.5 text-xs font-semibold tracking-wide uppercase border transition-colors',
                isDark
                  ? 'border-white/20 text-white/60 hover:bg-white hover:text-black'
                  : 'border-black/20 text-black/60 hover:bg-black hover:text-white'
              )}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {mode === 'signup' && (
              <div className="relative">
                <User size={14} className={cn(
                  'absolute left-3 top-1/2 -translate-y-1/2',
                  isDark ? 'text-white/25' : 'text-black/25'
                )} />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className={inputClass}
                  required
                />
              </div>
            )}

            <div className="relative">
              <Mail size={14} className={cn(
                'absolute left-3 top-1/2 -translate-y-1/2',
                isDark ? 'text-white/25' : 'text-black/25'
              )} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className={inputClass}
                required
              />
            </div>

            <div className="relative">
              <Lock size={14} className={cn(
                'absolute left-3 top-1/2 -translate-y-1/2',
                isDark ? 'text-white/25' : 'text-black/25'
              )} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={inputClass}
                required
              />
            </div>

            <button
              type="submit"
              className={cn(
                'w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide uppercase border transition-colors',
                isDark
                  ? 'bg-white text-black border-white hover:bg-white/90'
                  : 'bg-black text-white border-black hover:bg-black/90'
              )}
            >
              {mode === 'login' ? <LogIn size={13} /> : <UserPlus size={13} />}
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className={cn(
                  'text-[11px] font-medium transition-colors',
                  isDark ? 'text-white/30 hover:text-white/60' : 'text-black/30 hover:text-black/60'
                )}
              >
                {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
