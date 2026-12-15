import React, { useState } from 'react';
import { LineChart, BarChart2, Info } from 'lucide-react';
import { MOOD_DEFINITIONS } from '../services/moodService';

/**
 * MoodChart Component
 * 
 * API READINESS:
 * Accepts dynamic time-series data from an external API or state.
 * Renders an SVG curved line chart (matching the design mockups) or a bar chart.
 * 
 * @param {Object} props
 * @param {Array} props.data - Array of { day, value, mood, date, note }
 * @param {string} props.chartType - 'line' | 'bar'
 * @param {Function} props.onToggleChartType - toggle between line and bar
 */
export const MoodChart = ({
  data = [],
  chartType = 'line',
  onToggleChartType = () => {},
}) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-xs text-ink-muted">
        No mood logs recorded for this period yet.
      </div>
    );
  }

  // Dimensions for SVG
  const width = 600;
  const height = 220;
  const paddingX = 45;
  const paddingY = 30;

  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  // Calculate coordinates for points (values 1 to 5)
  const points = data.map((d, index) => {
    const x = paddingX + (index / (data.length - 1 || 1)) * chartWidth;
    // value ranges from 1 to 5. Map 5 to top, 1 to bottom.
    const normalizedY = (d.value - 1) / 4;
    const y = height - paddingY - normalizedY * chartHeight;
    return { ...d, x, y };
  });

  // Generate smooth cubic bezier curve SVG path
  const generateSmoothPath = (pts) => {
    if (pts.length < 2) return '';
    let d = `M ${pts[0].x} ${pts[0].y}`;

    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const linePath = generateSmoothPath(points);
  // Closed area path for soft gradient fill under the curve
  const areaPath = points.length > 1
    ? `${linePath} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`
    : '';

  // Y-axis levels
  const yLevels = [
    { value: 5, label: 'Great' },
    { value: 4, label: 'Good' },
    { value: 3, label: 'Okay' },
    { value: 2, label: 'Low' },
    { value: 1, label: 'Difficult' },
  ];

  return (
    <div className="bg-white rounded-calm-xl border border-canvas-border shadow-calm p-5 sm:p-6 text-left space-y-4">
      
      {/* Chart Header & Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-ink-primary tracking-tight">
            Mood History
          </h3>
          <p className="text-xs text-ink-muted mt-0.5">
            Your emotional rhythm and gentle weekly progression
          </p>
        </div>

        {/* Line / Bar Switcher */}
        <div className="flex items-center gap-1 bg-canvas-muted p-1 rounded-calm-pill border border-canvas-border">
          <button
            type="button"
            onClick={() => onToggleChartType('line')}
            className={`p-1.5 rounded-full transition-all cursor-pointer ${
              chartType === 'line'
                ? 'bg-white text-teal-800 shadow-calm-xs'
                : 'text-ink-muted hover:text-ink-primary'
            }`}
            title="View as Line Chart"
          >
            <LineChart className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onToggleChartType('bar')}
            className={`p-1.5 rounded-full transition-all cursor-pointer ${
              chartType === 'bar'
                ? 'bg-white text-teal-800 shadow-calm-xs'
                : 'text-ink-muted hover:text-ink-primary'
            }`}
            title="View as Bar Chart"
          >
            <BarChart2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SVG Canvas Container */}
      <div className="relative w-full overflow-hidden select-none">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible font-sans"
        >
          <defs>
            {/* Ambient teal-emerald gradient fill */}
            <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0D9488" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Level Guidelines */}
          {yLevels.map((lvl) => {
            const normalizedY = (lvl.value - 1) / 4;
            const y = height - paddingY - normalizedY * chartHeight;

            return (
              <g key={lvl.value}>
                <line
                  x1={paddingX}
                  y1={y}
                  x2={width - paddingX}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text
                  x={paddingX - 10}
                  y={y + 3}
                  textAnchor="end"
                  fontSize="9"
                  fill="#94A3B8"
                  fontWeight="500"
                >
                  {lvl.label}
                </text>
              </g>
            );
          })}

          {chartType === 'line' ? (
            <>
              {/* Gradient Area Fill */}
              {areaPath && (
                <path d={areaPath} fill="url(#moodGradient)" />
              )}

              {/* Main Smooth Curve Line */}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Interactive Data Points */}
              {points.map((pt, idx) => {
                const isHovered = hoveredPoint?.day === pt.day;

                return (
                  <g
                    key={idx}
                    onMouseEnter={() => setHoveredPoint(pt)}
                    onMouseLeave={() => setHoveredPoint(null)}
                    onClick={() => setHoveredPoint(pt)}
                    className="cursor-pointer"
                  >
                    {/* Invisible larger hit target */}
                    <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />

                    {/* Outer highlight circle */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 7 : 4.5}
                      fill="#FFFFFF"
                      stroke="#0F766E"
                      strokeWidth={isHovered ? 3 : 2.5}
                      className="transition-all duration-150"
                    />

                    {/* X-axis Day Label */}
                    <text
                      x={pt.x}
                      y={height - 8}
                      textAnchor="middle"
                      fontSize="10"
                      fill={isHovered ? '#0F766E' : '#64748B'}
                      fontWeight={isHovered ? '700' : '500'}
                    >
                      {pt.day || pt.date}
                    </text>
                  </g>
                );
              })}
            </>
          ) : (
            /* Bar Chart Rendering */
            <>
              {points.map((pt, idx) => {
                const isHovered = hoveredPoint?.day === pt.day;
                const barWidth = Math.min(28, (chartWidth / points.length) * 0.55);
                const barHeight = height - paddingY - pt.y;

                return (
                  <g
                    key={idx}
                    onMouseEnter={() => setHoveredPoint(pt)}
                    onMouseLeave={() => setHoveredPoint(null)}
                    onClick={() => setHoveredPoint(pt)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={pt.x - barWidth / 2}
                      y={pt.y}
                      width={barWidth}
                      height={Math.max(4, barHeight)}
                      rx="6"
                      fill={isHovered ? '#0D9488' : '#14B8A6'}
                      opacity={isHovered ? 1 : 0.85}
                      className="transition-all duration-150"
                    />
                    <text
                      x={pt.x}
                      y={height - 8}
                      textAnchor="middle"
                      fontSize="10"
                      fill={isHovered ? '#0F766E' : '#64748B'}
                      fontWeight={isHovered ? '700' : '500'}
                    >
                      {pt.day || pt.date}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>

        {/* Floating Tooltip */}
        {hoveredPoint && (
          <div
            className="absolute z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full mb-3 px-3 py-1.5 bg-ink-primary text-white text-xs rounded-calm-sm shadow-calm-float animate-in fade-in duration-150"
            style={{
              left: `${(hoveredPoint.x / width) * 100}%`,
              top: `${(hoveredPoint.y / height) * 100}%`,
            }}
          >
            <div className="font-bold flex items-center gap-1.5">
              <span>{hoveredPoint.day || hoveredPoint.date}:</span>
              <span className="text-teal-300 font-extrabold">{hoveredPoint.mood}</span>
            </div>
            {hoveredPoint.note && (
              <p className="text-[10px] text-teal-100/90 italic max-w-[150px] truncate">
                "{hoveredPoint.note}"
              </p>
            )}
          </div>
        )}
      </div>

    </div>
  );
};
