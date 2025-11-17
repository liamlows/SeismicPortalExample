"use client";

import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

interface MapProps {
  lat: number;
  lng: number;
  zoom?: number;
}

const DefaultIcon = L.icon({
  iconUrl: "/leaflet/marker-icon.png",
  iconRetinaUrl: "/leaflet/marker-icon-2x.png",
  shadowUrl: "/leaflet/marker-shadow.png",
});
L.Marker.prototype.options.icon = DefaultIcon;

function MapUpdater({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    // Smooth animated transition (flyTo)
    map.flyTo([lat, lng], map.getZoom(), {
      animate: true,
      duration: 1.0,
    });
  }, [lat, lng, map]);

  return null;
}

export default function SeismicMap({ lat, lng, zoom = 4 }: MapProps) {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={zoom}
      scrollWheelZoom={true}
      className="h-full w-full rounded-lg"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />
      <Marker position={[lat, lng]}></Marker>
      <MapUpdater lat={lat} lng={lng} />
    </MapContainer>
  );
}
