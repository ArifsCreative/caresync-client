"use client";

import { useState } from "react";
import { clinicPlaces } from "@/config/clinic-places";
import type { Clinic } from "@/lib/doctors";
import { cn } from "@/lib/utils";

/** How much of the map to show around a clinic, in degrees. */
const REACH = { latitude: 0.008, longitude: 0.014 };

// https://wiki.openstreetmap.org/wiki/Export
function mapUrl([latitude, longitude]: [number, number]) {
  const box = [
    longitude - REACH.longitude,
    latitude - REACH.latitude,
    longitude + REACH.longitude,
    latitude + REACH.latitude,
  ];
  const query = new URLSearchParams({
    bbox: box.map((side) => side.toFixed(5)).join(","),
    layer: "mapnik",
    marker: `${latitude},${longitude}`,
  });
  return `https://www.openstreetmap.org/export/embed.html?${query}`;
}

/** A list of clinics next to a map that can be moved and zoomed. */
export function ClinicMap({ clinics }: { clinics: Clinic[] }) {
  const onMap = clinics.filter(({ slug }) => clinicPlaces[slug]);
  const [chosen, setChosen] = useState(onMap[0]?.slug ?? "");
  const clinic = onMap.find(({ slug }) => slug === chosen);
  const place = clinicPlaces[chosen];
  if (!clinic || !place) return null;

  return (
    <div className="mt-5 grid overflow-hidden rounded-lg border bg-card lg:grid-cols-[20rem_minmax(0,1fr)]">
      <ul className="max-h-56 divide-y overflow-y-auto border-b lg:max-h-112 lg:border-r lg:border-b-0">
        {onMap.map(({ slug, name, address }) => (
          <li key={slug}>
            <button
              type="button"
              aria-pressed={slug === chosen}
              onClick={() => setChosen(slug)}
              className={cn(
                "block w-full border-l-4 border-transparent px-4 py-3 text-left -outline-offset-2 hover:bg-accent",
                slug === chosen && "border-primary bg-accent",
              )}
            >
              <span className="block font-semibold">{name}</span>
              <span className="block text-sm text-muted-foreground">{address}</span>
            </button>
          </li>
        ))}
      </ul>
      <iframe
        src={mapUrl(place)}
        title={`Map of the area around ${clinic.name}`}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-popups"
        className="h-96 w-full bg-muted lg:h-112"
      />
    </div>
  );
}
