"use client";

import { StateData, FILTER_CONFIG } from "@/data/demographics";

interface InfoCardProps {
  state: StateData;
  onClose: () => void;
}

const metrics = [
  { key: "age" as const, emoji: "🎂" },
  { key: "gender" as const, emoji: "⚧" },
  { key: "race" as const, emoji: "🌍" },
];

export default function InfoCard({ state, onClose }: InfoCardProps) {
  return (
    <div className="info-card">
      <button className="info-close" onClick={onClose} aria-label="Fechar">
        ✕
      </button>

      <div className="info-header">
        <span className="info-abbr">{state.abbr}</span>
        <div>
          <h2 className="info-name">{state.name}</h2>
          <p className="info-pop">
            {state.population.toLocaleString("pt-BR")} inhabitants
          </p>
        </div>
      </div>

      <div className="info-metrics">
        {metrics.map(({ key, emoji }) => {
          const cfg = FILTER_CONFIG[key];
          const value = state[key] as number;
          const pct = value; // already 0–100
          return (
            <div key={key} className="metric">
              <div className="metric-top">
                <span className="metric-emoji">{emoji}</span>
                <span className="metric-label">{cfg.label}</span>
                <span className="metric-value">
                  {value}
                  {cfg.unit.includes("%") ? "%" : ""}
                </span>
              </div>
              <div className="metric-bar-bg">
                <div
                  className="metric-bar-fill"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(to right, ${cfg.colorLow}, ${cfg.colorHigh})`,
                  }}
                />
              </div>
              <p className="metric-unit">{cfg.unit}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
