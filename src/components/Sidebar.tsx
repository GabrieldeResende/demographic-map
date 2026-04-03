"use client";

import { DemographicKey, FILTER_CONFIG } from "@/data/demographics";

interface SidebarProps {
  activeFilter: DemographicKey;
  onFilterChange: (f: DemographicKey) => void;
}

const FILTERS: DemographicKey[] = ["age", "gender", "race"];

export default function Sidebar({
  activeFilter,
  onFilterChange,
}: SidebarProps) {
  const cfg = FILTER_CONFIG[activeFilter];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">
          Demographic Map of Brazil
        </h1>
        <p className="sidebar-subtitle">Brazil · 2026</p>
      </div>

      
      <div className="filter-section">
        <p className="section-label">Indicator</p>
        <div className="filter-list">
          {FILTERS.map((key) => {
            const c = FILTER_CONFIG[key];
            return (
              <button
                key={key}
                onClick={() => onFilterChange(key)}
                className={`filter-btn ${activeFilter === key ? "active" : ""}`}
                style={
                  activeFilter === key
                    ? ({ "--accent": c.colorMid } as React.CSSProperties)
                    : {}
                }
              >
                <span
                  className="filter-dot"
                  style={{ background: c.colorMid }}
                />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="legend-section">
        <p className="section-label">caption</p>
        <p className="legend-description">{cfg.description}</p>
        <div
          className="legend-gradient"
          style={{
            background: `linear-gradient(to right, ${cfg.colorLow}, ${cfg.colorMid}, ${cfg.colorHigh})`,
          }}
        />
        <div className="legend-labels">
          <span>{cfg.low}</span>
          <span>{cfg.high}</span>
        </div>
      </div>

      <div className="sidebar-footer">
        <p>Fictitious data generated for demonstration purposes.</p>
        <p>Source: IBGE (geographic structure)</p>
      </div>
    </aside>
  );
}
