import { useState } from 'react';
import { X, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';
import { EventType, Continent } from '../types';

interface SubmitEventModalProps {
  onClose: () => void;
}

export default function SubmitEventModal({ onClose }: SubmitEventModalProps) {
  const { isDark } = useTheme();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    type: 'conference' as EventType,
    date: '',
    endDate: '',
    city: '',
    country: '',
    continent: 'North America' as Continent,
    venue: '',
    description: '',
    url: '',
    contactEmail: '',
    submitterName: '',
  });

  const update = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Database-ready: would POST to API endpoint
    console.log('Event submission:', form);
    setSubmitted(true);
  };

  const inputClass = cn(
    'w-full px-3 py-2 text-sm font-light border outline-none transition-colors',
    isDark
      ? 'bg-white/5 border-white/15 text-white placeholder:text-white/20 focus:border-white/40'
      : 'bg-black/[0.03] border-black/15 text-black placeholder:text-black/20 focus:border-black/40'
  );

  const labelClass = cn(
    'block text-[10px] font-bold tracking-widest uppercase mb-1.5',
    isDark ? 'text-white/40' : 'text-black/40'
  );

  const selectClass = cn(
    'w-full px-3 py-2 text-sm font-light border outline-none transition-colors appearance-none cursor-pointer',
    isDark
      ? 'bg-white/5 border-white/15 text-white focus:border-white/40'
      : 'bg-black/[0.03] border-black/15 text-black focus:border-black/40'
  );

  if (submitted) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center" onClick={onClose}>
        <div className={cn('fixed inset-0 animate-fade-in', isDark ? 'bg-black/80' : 'bg-black/50')} />
        <div
          onClick={(e) => e.stopPropagation()}
          className={cn(
            'relative w-full max-w-md mx-4 p-8 border animate-scale-in text-center',
            isDark ? 'bg-[#0a0a0a] border-white/15' : 'bg-white border-black/15'
          )}
        >
          <div className={cn(
            'w-12 h-12 mx-auto mb-4 flex items-center justify-center border',
            isDark ? 'border-white/20' : 'border-black/20'
          )}>
            <Check size={20} className={isDark ? 'text-white' : 'text-black'} />
          </div>
          <h3 className={cn(
            'text-lg font-bold tracking-tight mb-2',
            isDark ? 'text-white' : 'text-black'
          )}>
            Event Submitted
          </h3>
          <p className={cn(
            'text-xs font-light mb-6',
            isDark ? 'text-white/40' : 'text-black/40'
          )}>
            Your event has been submitted for review. We'll be in touch within 48 hours.
          </p>
          <button
            onClick={onClose}
            className={cn(
              'px-6 py-2 text-xs font-semibold tracking-wide uppercase border transition-colors',
              isDark
                ? 'bg-white text-black border-white'
                : 'bg-black text-white border-black'
            )}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto" onClick={onClose}>
      <div className={cn('fixed inset-0 animate-fade-in', isDark ? 'bg-black/80' : 'bg-black/50')} />
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'relative w-full max-w-2xl my-8 mx-4 border animate-slide-up',
          isDark ? 'bg-[#0a0a0a] border-white/15' : 'bg-white border-black/15'
        )}
      >
        {/* Header */}
        <div className={cn(
          'flex items-center justify-between px-6 py-4 border-b',
          isDark ? 'border-white/10' : 'border-black/10'
        )}>
          <div>
            <h2 className={cn('text-base font-bold tracking-tight', isDark ? 'text-white' : 'text-black')}>
              Submit Event
            </h2>
            <p className={cn('text-[10px] font-medium mt-0.5', isDark ? 'text-white/30' : 'text-black/30')}>
              Events are reviewed before publishing
            </p>
          </div>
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className={labelClass}>Event Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="e.g., React Summit"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Event Type *</label>
              <select
                value={form.type}
                onChange={(e) => update('type', e.target.value)}
                className={selectClass}
              >
                <option value="conference">Conference</option>
                <option value="workshop">Workshop</option>
                <option value="hackathon">Hackathon</option>
                <option value="expo">Expo</option>
                <option value="meetup">Meetup</option>
                <option value="festival">Festival</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Continent *</label>
              <select
                value={form.continent}
                onChange={(e) => update('continent', e.target.value)}
                className={selectClass}
              >
                <option value="North America">North America</option>
                <option value="Europe">Europe</option>
                <option value="Asia">Asia</option>
                <option value="South America">South America</option>
                <option value="Africa">Africa</option>
                <option value="Oceania">Oceania</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Start Date *</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => update('date', e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>End Date</label>
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => update('endDate', e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>City *</label>
              <input
                required
                value={form.city}
                onChange={(e) => update('city', e.target.value)}
                placeholder="e.g., Amsterdam"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Country *</label>
              <input
                required
                value={form.country}
                onChange={(e) => update('country', e.target.value)}
                placeholder="e.g., Netherlands"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Venue *</label>
              <input
                required
                value={form.venue}
                onChange={(e) => update('venue', e.target.value)}
                placeholder="e.g., RAI Amsterdam"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Description *</label>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                placeholder="Tell us about the event..."
                className={cn(inputClass, 'resize-none')}
              />
            </div>

            <div>
              <label className={labelClass}>Website URL</label>
              <input
                type="url"
                value={form.url}
                onChange={(e) => update('url', e.target.value)}
                placeholder="https://..."
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Contact Email *</label>
              <input
                type="email"
                required
                value={form.contactEmail}
                onChange={(e) => update('contactEmail', e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Your Name *</label>
              <input
                required
                value={form.submitterName}
                onChange={(e) => update('submitterName', e.target.value)}
                placeholder="Full name"
                className={inputClass}
              />
            </div>
          </div>

          <div className={cn(
            'flex justify-end gap-2 pt-4 border-t',
            isDark ? 'border-white/10' : 'border-black/10'
          )}>
            <button
              type="button"
              onClick={onClose}
              className={cn(
                'px-4 py-2 text-xs font-semibold tracking-wide uppercase border transition-colors',
                isDark
                  ? 'border-white/20 text-white/60 hover:border-white/40'
                  : 'border-black/20 text-black/60 hover:border-black/40'
              )}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={cn(
                'px-6 py-2 text-xs font-semibold tracking-wide uppercase border transition-colors',
                isDark
                  ? 'bg-white text-black border-white hover:bg-white/90'
                  : 'bg-black text-white border-black hover:bg-black/90'
              )}
            >
              Submit for Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
