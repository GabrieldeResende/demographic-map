"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Sidebar from "@/components/Sidebar";
import InfoCard from "@/components/InfoCard";
import { DemographicKey, StateData } from "@/data/demographics";

const Map = dynamic(() => import("@/components/Map"), { ssr: false });

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<DemographicKey>("age");
  const [selectedState, setSelectedState] = useState<StateData | null>(null);

  return (
    <main className="app-layout">
      <Sidebar activeFilter={activeFilter} onFilterChange={setActiveFilter} />

      <div className="map-container">
        <Map activeFilter={activeFilter} onStateClick={setSelectedState} />

        {selectedState && (
          <div className="info-card-wrapper">
            <InfoCard
              state={selectedState}
              onClose={() => setSelectedState(null)}
            />
          </div>
        )}

        <div className="map-hint">Click on a state to see demographic data</div>
      </div>
    </main>
  );
}
