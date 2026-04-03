"use client";

import { useEffect, useRef, useCallback } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  stateData,
  StateData,
  DemographicKey,
  FILTER_CONFIG,
} from "@/data/demographics";
import { getColor } from "@/lib/colorUtils";

const GEOJSON_URL =
  "https://raw.githubusercontent.com/codeforamerica/click_that_hood/master/public/data/brazil-states.geojson";

interface MapProps {
  activeFilter: DemographicKey;
  onStateClick: (state: StateData | null) => void;
}

const stateByAbbr = Object.fromEntries(stateData.map((s) => [s.abbr, s]));
const stateByName = Object.fromEntries(
  stateData.map((s) => [s.name.toLowerCase(), s]),
);

function resolveState(props: Record<string, any>): StateData | null {
  const candidates = [
    props?.sigla,
    props?.SIGLA,
    props?.abbr,
    props?.UF,
    props?.uf,
  ]
    .filter(Boolean)
    .map((v) => String(v).toUpperCase().trim());

  for (const abbr of candidates) {
    if (stateByAbbr[abbr]) return stateByAbbr[abbr];
  }

  const nameCandidates = [props?.name, props?.NAME, props?.nome, props?.NOME]
    .filter(Boolean)
    .map((v) => String(v).toLowerCase().trim());

  for (const name of nameCandidates) {
    if (stateByName[name]) return stateByName[name];
    const found = stateData.find(
      (s) =>
        s.name.toLowerCase().includes(name) ||
        name.includes(s.name.toLowerCase()),
    );
    if (found) return found;
  }

  return null;
}

export default function Map({ activeFilter, onStateClick }: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const hoveredIdRef = useRef<string | null>(null);
  const onStateClickRef = useRef(onStateClick);
  onStateClickRef.current = onStateClick;

  const getStateColor = useCallback(
    (abbr: string): string => {
      const state = stateByAbbr[abbr];
      if (!state) return "#cccccc";
      const values = stateData.map((s) => s[activeFilter] as number);
      const min = Math.min(...values);
      const max = Math.max(...values);
      const cfg = FILTER_CONFIG[activeFilter];
      return getColor(
        state[activeFilter] as number,
        min,
        max,
        cfg.colorLow,
        cfg.colorMid,
        cfg.colorHigh,
      );
    },
    [activeFilter],
  );

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [-52, -14],
      zoom: 3.8,
      minZoom: 3,
      maxZoom: 8,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    map.on("load", async () => {
      const res = await fetch(GEOJSON_URL);
      const geojson = await res.json();

      map.addSource("states", {
        type: "geojson",
        data: geojson,
        generateId: true,
      });

      map.addLayer({
        id: "states-fill",
        type: "fill",
        source: "states",
        paint: {
          "fill-color": "#555555",
          "fill-opacity": [
            "case",
            ["boolean", ["feature-state", "hover"], false],
            0.92,
            0.75,
          ],
        },
      });

      map.addLayer({
        id: "states-border",
        type: "line",
        source: "states",
        paint: {
          "line-color": "#1a1a2e",
          "line-width": 1.2,
        },
      });

      map.on("mousemove", "states-fill", (e) => {
        if (!e.features?.length) return;
        map.getCanvas().style.cursor = "pointer";
        const featureId = e.features[0].id as string;
        if (
          hoveredIdRef.current !== null &&
          hoveredIdRef.current !== featureId
        ) {
          map.setFeatureState(
            { source: "states", id: hoveredIdRef.current },
            { hover: false },
          );
        }
        hoveredIdRef.current = featureId;
        map.setFeatureState(
          { source: "states", id: featureId },
          { hover: true },
        );
      });

      map.on("mouseleave", "states-fill", () => {
        map.getCanvas().style.cursor = "";
        if (hoveredIdRef.current !== null) {
          map.setFeatureState(
            { source: "states", id: hoveredIdRef.current },
            { hover: false },
          );
          hoveredIdRef.current = null;
        }
      });

      map.on("click", "states-fill", (e) => {
        if (!e.features?.length) return;
        const props = e.features[0].properties as Record<string, any>;
        const found = resolveState(props);
        onStateClickRef.current(found);
      });

      mapRef.current = map;
      paintColors(map, getStateColor);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded() || !map.getSource("states")) return;
    paintColors(map, getStateColor);
  }, [activeFilter, getStateColor]);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%", minHeight: "100vh" }}
    />
  );
}

function paintColors(map: mapboxgl.Map, getColor: (abbr: string) => string) {
  if (!map.getSource("states")) return;

  const nameToAbbr: Record<string, string> = {
    Acre: "AC",
    Alagoas: "AL",
    Amapá: "AP",
    Amazonas: "AM",
    Bahia: "BA",
    Ceará: "CE",
    "Distrito Federal": "DF",
    "Espírito Santo": "ES",
    Goiás: "GO",
    Maranhão: "MA",
    "Mato Grosso": "MT",
    "Mato Grosso do Sul": "MS",
    "Minas Gerais": "MG",
    Pará: "PA",
    Paraíba: "PB",
    Paraná: "PR",
    Pernambuco: "PE",
    Piauí: "PI",
    "Rio de Janeiro": "RJ",
    "Rio Grande do Norte": "RN",
    "Rio Grande do Sul": "RS",
    Rondônia: "RO",
    Roraima: "RR",
    "Santa Catarina": "SC",
    "São Paulo": "SP",
    Sergipe: "SE",
    Tocantins: "TO",
  };

  const byName: mapboxgl.Expression = [
    "match",
    ["get", "name"],
    ...Object.entries(nameToAbbr).flatMap(([name, abbr]) => [
      name,
      getColor(abbr),
    ]),
    "#888888",
  ];

  const bySigla: mapboxgl.Expression = [
    "match",
    ["get", "sigla"],
    ...stateData.flatMap((s) => [s.abbr, getColor(s.abbr)]),
    byName,
  ];

  map.setPaintProperty("states-fill", "fill-color", bySigla);
}
