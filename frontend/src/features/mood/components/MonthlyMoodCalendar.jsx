import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { MOOD_DEFINITIONS } from '../services/moodService';

/**
 * MonthlyMoodCalendar Component
 * 30-day calendar matrix displaying daily emotional rhythm and balance.
 */
export const MonthlyMoodCalendar = ({ data = [] }) => {
  const [selectedDay, setSelectedDay] = useState(data[data.length - 1] || null);

  return (
    <div className="bg-white rounded-calm-xl border border-canvas-border shadow-calm p-5 sm:p-6 text-left space-y-5">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-ink-primary tracking-tight">
            Monthly Emotional Balance
          </h3>
          <p className="text-xs text-ink-muted mt-0.5">
            A bird's-eye view of your daily rhythms across October
          </p>
        </div>

        <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
          October 2026
        </span>
      </div>

      {/* Calendar Matrix: 7 columns (Mon - Sun) */}
      <div className="space-y-2">
        <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-ink-muted uppercase tracking-wider">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {data.map((item) => {
            const isSelected = selectedDay?.dayNumber === item.dayNumber;

            return (
              <button
                key={item.dayNumber}
                type="button"
                onClick={() => setSelectedDay(item)}
                className={`p-2 rounded-calm text-center transition-all cursor-pointer flex flex-col items-center justify-between h-14 sm:h-16 border ${
                  isSelected
                    ? 'border-teal-500 bg-teal-50/80 shadow-calm-xs ring-1 ring-teal-400'
                    : 'border-canvas-border/80 bg-canvas-subtle hover:bg-canvas-muted'
                }`}
              >
                <span className="text-xs font-semibold text-ink-primary">
                  {item.dayNumber}
                </span>

                {/* Mood Color Indicator Dot */}
                <div className="flex items-center gap-1">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.dotBg} shadow-xs`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Details Card */}
      {selectedDay && (
        <div className="p-3.5 rounded-calm bg-teal-50/60 border border-teal-200/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${selectedDay.dotBg}`} />
            <div>
              <span className="font-bold text-ink-primary">{selectedDay.date}: </span>
              <span className="font-semibold text-teal-900">{selectedDay.mood}</span>
            </div>
          </div>
          <span className="text-ink-muted text-[11px]">Recorded privately</span>
        </div>
      )}

      {/* Mood Legend */}
      <div className="pt-2 border-t border-canvas-border flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
        <span className="font-semibold text-ink-secondary">Legend:</span>
        {MOOD_DEFINITIONS.map((m) => (
          <div key={m.level} className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${m.dotBg}`} />
            <span>{m.label}</span>
          </div>
        ))}
      </div>

    </div>
  );
};
