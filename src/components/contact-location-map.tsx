"use client";

import { ExternalLink, MapPin } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { locations } from "@/content/site";

const CityMap = dynamic(() => import("./city-map").then((m) => m.CityMap), {
  ssr: false,
  loading: () => <div className="city-map" />,
});

export function ContactLocationMap() {
  const [selectedLocation, setSelectedLocation] = useState<(typeof locations)[number]>(locations[0]);
  const { city, state } = selectedLocation;
  const query = encodeURIComponent(`${city}, ${state}, India`);

  function selectCity(name: string) {
    const next = locations.find((location) => location.city === name);
    if (next) setSelectedLocation(next);
  }

  return (
    <div className="contact-map">
      <div className="contact-map-cities" role="group" aria-label="Choose a service area">
        {locations.map((location) => (
          <button
            key={location.city}
            type="button"
            aria-pressed={location.city === city}
            aria-controls="service-area-map"
            onClick={() => setSelectedLocation(location)}
          >
            <MapPin size={18} aria-hidden />
            {location.city}
          </button>
        ))}
      </div>
      <div className="contact-map-body">
        <CityMap selected={city} onSelect={selectCity} />
        <iframe
          id="service-area-map"
          title={`Google Maps of ${city}, ${state}`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <div className="contact-map-footer">
        <p aria-live="polite">{city}, {state}</p>
        <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer">
          Open {city} in Google Maps <ExternalLink size={15} aria-hidden />
        </a>
      </div>
    </div>
  );
}
